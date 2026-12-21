// ============================================================================
// SHIT HAPPENS ONLINE — MAIN UI & APPLICATION CONTROLLER
// Connects NetworkManager + GameEngine + SoundEngine to the DOM.
// ============================================================================

import { PACK_META, getMiseryTier, MASTER_CARDS } from "./cards.js";
import { NetworkManager, getOrCreatePlayerId } from "./network.js";
import { GameEngine } from "./game.js";
import { sound } from "./sound.js";

const AVATARS = ["💩", "🤡", "💀", "🔥", "🤮", "😈", "🦝", "🍺", "🧻", "🚨", "🧠", "⚡"];
const EMOTES = ["💀", "😂", "🤮", "🔥", "🤡", "🚨", "🙏", "💩"];

class AppController {
  constructor() {
    this.myId = getOrCreatePlayerId();
    this.myName = localStorage.getItem("sh_name") || "";
    this.myAvatar = localStorage.getItem("sh_avatar") || AVATARS[Math.floor(Math.random() * AVATARS.length)];
    this.role = null; // "host" | "guest" | "local"
    this.publicState = null;
    this.prevResultKey = null;
    this.inspectedPlayerId = null; // If user clicks another player's tab to view their lane
    this.timerRAF = null;

    this.engine = new GameEngine((state) => this._onHostStateUpdate(state));
    this.net = new NetworkManager({
      onStatus: (status, msg) => this._onNetStatus(status, msg),
      onMessage: (data, peerId) => this._onNetMessage(data, peerId),
      onPeerDisconnect: (peerId, playerId) => this._onPeerDisconnect(peerId, playerId),
      onError: (msg) => this.showToast(msg, "error")
    });

    this._cacheDOM();
    this._bindEvents();
    this._initLanding();
  }

  _cacheDOM() {
    this.$ = (id) => document.getElementById(id);
    this.screens = {
      landing: this.$("screen-landing"),
      lobby: this.$("screen-lobby"),
      game: this.$("screen-game"),
      gameover: this.$("screen-gameover")
    };
  }

  _initLanding() {
    this.$("input-name").value = this.myName;
    this._renderAvatarPicker();
    this._updateMuteBtn();
    this.$("total-cards-badge").textContent = `${MASTER_CARDS.length} UNCENSORED CARDS`;

    // Auto-fill room code if opened via ?room=XXXXX invite link
    const params = new URLSearchParams(window.location.search);
    const urlRoom = params.get("room");
    if (urlRoom) {
      this.$("input-room-code").value = urlRoom.toUpperCase().slice(0, 6);
      this.showToast(`Room code ${urlRoom.toUpperCase()} pre-filled! Enter your name & click Join.`, "info");
    }
  }

  _renderAvatarPicker() {
    const container = this.$("avatar-picker");
    container.innerHTML = "";
    AVATARS.forEach((em) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "avatar-btn" + (em === this.myAvatar ? " active" : "");
      btn.textContent = em;
      btn.addEventListener("click", () => {
        sound.playClick();
        this.myAvatar = em;
        localStorage.setItem("sh_avatar", em);
        this._renderAvatarPicker();
      });
      container.appendChild(btn);
    });
  }

  _bindEvents() {
    // Top bar controls
    this.$("btn-mute").addEventListener("click", () => {
      sound.toggleMute();
      this._updateMuteBtn();
    });
    this.$("btn-rules").addEventListener("click", () => {
      sound.playClick();
      this.$("modal-rules").classList.remove("hidden");
    });
    this.$("btn-close-rules").addEventListener("click", () => {
      sound.playClick();
      this.$("modal-rules").classList.add("hidden");
    });
    this.$("modal-rules").addEventListener("click", (e) => {
      if (e.target === this.$("modal-rules")) this.$("modal-rules").classList.add("hidden");
    });

    // Landing actions
    this.$("btn-create-room").addEventListener("click", () => this.handleCreateOnlineRoom());
    this.$("btn-join-room").addEventListener("click", () => this.handleJoinOnlineRoom());
    this.$("btn-play-local").addEventListener("click", () => this.handleStartLocalLobby());
    this.$("input-room-code").addEventListener("keydown", (e) => {
      if (e.key === "Enter") this.handleJoinOnlineRoom();
    });

    // Lobby actions
    this.$("btn-copy-code").addEventListener("click", () => {
      if (!this.publicState?.roomCode) return;
      navigator.clipboard?.writeText(this.publicState.roomCode).catch(() => {});
      sound.playClick();
      this.showToast(`Copied room code: ${this.publicState.roomCode}`, "success");
    });
    this.$("btn-copy-link").addEventListener("click", () => {
      if (!this.publicState?.roomCode) return;
      const url = `${window.location.origin}${window.location.pathname}?room=${this.publicState.roomCode}`;
      navigator.clipboard?.writeText(url).catch(() => {});
      sound.playClick();
      this.showToast("Invite link copied! Drop it in Discord.", "success");
    });
    this.$("btn-start-game").addEventListener("click", () => this.handleStartGame());
    this.$("btn-leave-lobby").addEventListener("click", () => this.handleLeaveRoom());
    this.$("btn-add-local-player").addEventListener("click", () => this.handleAddLocalPlayer());
    this.$("input-local-player").addEventListener("keydown", (e) => {
      if (e.key === "Enter") this.handleAddLocalPlayer();
    });

    // Lobby settings
    this.$("setting-target").addEventListener("change", (e) => {
      if (this.role === "host" || this.role === "local") {
        this.engine.updateSettings({ targetCards: Number(e.target.value) });
      }
    });
    this.$("setting-steal").addEventListener("change", (e) => {
      if (this.role === "host" || this.role === "local") {
        this.engine.updateSettings({ stealEnabled: e.target.checked });
      }
    });
    this.$("setting-timer").addEventListener("change", (e) => {
      if (this.role === "host" || this.role === "local") {
        this.engine.updateSettings({ turnTimerSec: Number(e.target.value) });
      }
    });

    // Custom Card Builder
    this.$("btn-toggle-custom-card").addEventListener("click", () => {
      sound.playClick();
      this.$("custom-card-form").classList.toggle("hidden");
    });
    this.$("btn-submit-custom-card").addEventListener("click", () => this.handleAddCustomCard());

    // Game actions
    this.$("btn-next-turn").addEventListener("click", () => this.handleNextTurn());
    this.$("btn-leave-game").addEventListener("click", () => {
      if (confirm("Leave the current match and return to home?")) {
        this.handleLeaveRoom();
      }
    });
    this.$("btn-toggle-log").addEventListener("click", () => {
      sound.playClick();
      this.$("side-drawer").classList.toggle("open");
    });
    this.$("btn-close-drawer").addEventListener("click", () => {
      this.$("side-drawer").classList.remove("open");
    });
    this.$("btn-send-chat").addEventListener("click", () => this.handleSendChat());
    this.$("input-chat").addEventListener("keydown", (e) => {
      if (e.key === "Enter") this.handleSendChat();
    });

    // Emote bar
    const emoteBar = this.$("emote-bar");
    emoteBar.innerHTML = "";
    EMOTES.forEach((em) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "emote-btn";
      btn.textContent = em;
      btn.title = `Send ${em}`;
      btn.addEventListener("click", () => this.handleSendEmote(em));
      emoteBar.appendChild(btn);
    });

    // Gameover actions
    this.$("btn-play-again").addEventListener("click", () => {
      sound.playClick();
      if (this.role === "host" || this.role === "local") {
        this.engine.resetToLobby(true);
      }
    });
    this.$("btn-gameover-home").addEventListener("click", () => this.handleLeaveRoom());
  }

  _updateMuteBtn() {
    this.$("btn-mute").textContent = sound.muted ? "🔇 Muted" : "🔊 Sound";
  }

  _getValidatedName() {
    const raw = this.$("input-name").value.trim();
    const name = raw.slice(0, 18) || `Player${Math.floor(10 + Math.random() * 89)}`;
    this.myName = name;
    localStorage.setItem("sh_name", name);
    this.$("input-name").value = name;
    return name;
  }

  showScreen(key) {
    Object.entries(this.screens).forEach(([k, el]) => {
      el.classList.toggle("hidden", k !== key);
    });
  }

  showToast(message, type = "info") {
    const container = this.$("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add("fade-out");
      setTimeout(() => toast.remove(), 300);
    }, 3400);
  }

  _setLoading(isLoading, label = "") {
    this.$("btn-create-room").disabled = isLoading;
    this.$("btn-join-room").disabled = isLoading;
    const status = this.$("landing-status");
    status.textContent = label;
    status.classList.toggle("hidden", !label);
  }

  // ==================== ROOM CREATION / JOINING ====================

  async handleCreateOnlineRoom() {
    sound.playClick();
    const name = this._getValidatedName();
    this._setLoading(true, "Spinning up room on PeerJS network...");
    try {
      const code = await this.net.createRoom();
      this.role = "host";
      this.engine.initRoom({
        mode: "online",
        roomCode: code,
        hostPlayer: { id: this.myId, name, avatar: this.myAvatar }
      });
      this._setLoading(false, "");
      this.showToast(`Room ${code} created! Share the code with your friends.`, "success");
    } catch (err) {
      this._setLoading(false, "");
      this.showToast(err.message || "Failed to create room.", "error");
    }
  }

  async handleJoinOnlineRoom() {
    sound.playClick();
    const name = this._getValidatedName();
    const code = this.$("input-room-code").value.trim().toUpperCase();
    if (!code) {
      this.showToast("Enter a room code first!", "error");
      return;
    }
    this._setLoading(true, `Joining room ${code}...`);
    try {
      await this.net.joinRoom(code);
      this.role = "guest";
      this.net.sendToHost({
        type: "JOIN",
        playerId: this.myId,
        name,
        avatar: this.myAvatar
      });
      this._setLoading(false, "");
    } catch (err) {
      this._setLoading(false, "");
      this.showToast(err.message || "Failed to join room.", "error");
    }
  }

  handleStartLocalLobby() {
    sound.playClick();
    const name = this._getValidatedName();
    this.net.destroy();
    this.role = "local";
    this.engine.initRoom({
      mode: "local",
      roomCode: "LOCAL",
      hostPlayer: { id: this.myId, name, avatar: this.myAvatar }
    });
    this.showToast("Local Solo / Pass-and-Play ready! Add friends or start solo.", "info");
  }

  handleAddLocalPlayer() {
    if (this.role !== "local") return;
    const input = this.$("input-local-player");
    const name = input.value.trim();
    if (!name) return;
    sound.playClick();
    const res = this.engine.addPlayer({
      id: "local_" + Date.now() + "_" + Math.random().toString(36).slice(2, 5),
      name,
      avatar: AVATARS[Math.floor(Math.random() * AVATARS.length)],
      isHost: false
    });
    if (!res.ok) this.showToast(res.error, "error");
    input.value = "";
  }

  handleLeaveRoom() {
    sound.playClick();
    this.net.destroy();
    this.engine._stopTimer();
    this.role = null;
    this.publicState = null;
    this.inspectedPlayerId = null;
    this.$("net-pill").classList.add("hidden");
    this.showScreen("landing");
  }

  // ==================== NETWORK EVENTS ====================

  _onNetStatus(status, msg) {
    const pill = this.$("net-pill");
    pill.classList.remove("hidden", "status-connected", "status-connecting", "status-disconnected");
    pill.classList.add(`status-${status === "connected" ? "connected" : status === "disconnected" ? "disconnected" : "connecting"}`);
    pill.textContent = status === "connected" ? `● ${this.net.roomCode}` : `○ ${msg}`;
  }

  _onPeerDisconnect(peerId, playerId) {
    if (this.role === "host" && playerId) {
      this.engine.markDisconnected(playerId);
    } else if (this.role === "guest") {
      this.showToast("Disconnected from host. Room may have closed.", "error");
    }
  }

  _onNetMessage(data, peerId) {
    if (this.role === "host") {
      switch (data.type) {
        case "JOIN": {
          const res = this.engine.addPlayer({
            id: data.playerId,
            name: data.name,
            avatar: data.avatar,
            isHost: false
          });
          if (!res.ok) {
            this.net.sendToPeer(peerId, { type: "JOIN_ERROR", error: res.error });
          } else {
            this.net.sendToPeer(peerId, { type: "STATE", state: this.engine.getPublicState() });
          }
          break;
        }
        case "HOVER_SLOT":
          this.engine.setHoveredSlot(data.playerId, data.slotIndex);
          break;
        case "GUESS":
          this.engine.submitGuess(data.playerId, data.slotIndex);
          break;
        case "NEXT_TURN":
          if (this.engine.state.phase === "reveal") {
            this.engine.advanceTurn();
          }
          break;
        case "ADD_CUSTOM_CARD":
          this.engine.addCustomCard(data.card);
          break;
        case "EMOTE":
          this._spawnFloatingEmote(data.emoji, data.senderName);
          this.net.broadcast(data, peerId);
          break;
        case "CHAT":
          this.engine._pushLog(`💬 ${data.senderName}: ${String(data.text || "").slice(0, 140)}`);
          this.engine._notify();
          break;
      }
      return;
    }

    // Guest message handlers
    if (this.role === "guest") {
      switch (data.type) {
        case "STATE":
          this._applyState(data.state);
          break;
        case "JOIN_ERROR":
          this.showToast(data.error || "Could not join room.", "error");
          this.handleLeaveRoom();
          break;
        case "KICKED":
          this.showToast(data.reason || "You were kicked by the host.", "error");
          this.handleLeaveRoom();
          break;
        case "EMOTE":
          this._spawnFloatingEmote(data.emoji, data.senderName);
          break;
      }
    }
  }

  _onHostStateUpdate(publicState) {
    if (this.role === "host") {
      this.net.broadcast({ type: "STATE", state: publicState });
    }
    this._applyState(publicState);
  }

  // ==================== ACTIONS ====================

  handleStartGame() {
    sound.playClick();
    if (this.role !== "host" && this.role !== "local") return;
    const res = this.engine.startGame();
    if (!res.ok) {
      this.showToast(res.error, "error");
    } else {
      sound.playCardFlip();
    }
  }

  handleAddCustomCard() {
    const title = this.$("cc-title").value.trim();
    const desc = this.$("cc-desc").value.trim();
    const rating = Number(this.$("cc-rating").value);
    const emoji = this.$("cc-emoji").value.trim() || "🃏";
    if (!title || Number.isNaN(rating) || rating < 1 || rating > 100) {
      this.showToast("Enter a title and a Misery Index between 1 and 100.", "error");
      return;
    }
    sound.playClick();
    const card = { title, desc, rating, emoji };
    if (this.role === "host" || this.role === "local") {
      this.engine.addCustomCard(card);
    } else if (this.role === "guest") {
      this.net.sendToHost({ type: "ADD_CUSTOM_CARD", playerId: this.myId, card });
    }
    this.$("cc-title").value = "";
    this.$("cc-desc").value = "";
    this.$("cc-rating").value = "";
    this.showToast("Custom card added to the deck!", "success");
  }

  handleHoverSlot(slotIndex) {
    if (!this.publicState || this.publicState.phase !== "playing") return;
    if (this.role === "local") {
      const active = this.publicState.players[this.publicState.activeGuesserIndex];
      if (active) this.engine.setHoveredSlot(active.id, slotIndex);
    } else if (this.role === "host") {
      this.engine.setHoveredSlot(this.myId, slotIndex);
    } else if (this.role === "guest") {
      this.net.sendToHost({ type: "HOVER_SLOT", playerId: this.myId, slotIndex });
    }
  }

  handleSubmitGuess(slotIndex) {
    if (!this.publicState || this.publicState.phase !== "playing") return;
    sound.playClick();
    if (this.role === "local") {
      const active = this.publicState.players[this.publicState.activeGuesserIndex];
      if (active) this.engine.submitGuess(active.id, slotIndex);
    } else if (this.role === "host") {
      this.engine.submitGuess(this.myId, slotIndex);
    } else if (this.role === "guest") {
      this.net.sendToHost({ type: "GUESS", playerId: this.myId, slotIndex });
    }
  }

  handleNextTurn() {
    sound.playCardFlip();
    if (this.role === "host" || this.role === "local") {
      this.engine.advanceTurn();
    } else if (this.role === "guest") {
      this.net.sendToHost({ type: "NEXT_TURN", playerId: this.myId });
    }
  }

  handleSendEmote(emoji) {
    sound.playEmote();
    const senderName = this.myName || "Someone";
    this._spawnFloatingEmote(emoji, senderName);
    const payload = { type: "EMOTE", emoji, senderName, playerId: this.myId };
    if (this.role === "host") this.net.broadcast(payload);
    else if (this.role === "guest") this.net.sendToHost(payload);
  }

  handleSendChat() {
    const input = this.$("input-chat");
    const text = input.value.trim();
    if (!text) return;
    input.value = "";
    sound.playClick();
    if (this.role === "host" || this.role === "local") {
      this.engine._pushLog(`💬 ${this.myName}: ${text.slice(0, 140)}`);
      this.engine._notify();
    } else if (this.role === "guest") {
      this.net.sendToHost({ type: "CHAT", senderName: this.myName, text });
    }
  }

  _spawnFloatingEmote(emoji, senderName) {
    const layer = this.$("emote-layer");
    const el = document.createElement("div");
    el.className = "floating-emote";
    el.style.left = `${14 + Math.random() * 72}%`;
    el.innerHTML = `<span class="fe-icon">${emoji}</span><span class="fe-name">${this._esc(senderName)}</span>`;
    layer.appendChild(el);
    setTimeout(() => el.remove(), 2200);
  }

  // ==================== STATE RENDERING ====================

  _applyState(state) {
    this.publicState = state;

    // Trigger sound effects on new turn results
    if (state.lastResult) {
      const key = `${state.roundNumber}-${state.lastResult.type}-${state.lastResult.playerId}-${state.lastResult.card?.id || state.lastResult.nextGuesserId}`;
      if (key !== this.prevResultKey) {
        this.prevResultKey = key;
        if (state.lastResult.won) sound.playVictory();
        else if (state.lastResult.type === "correct" || state.lastResult.type === "steal") sound.playSuccess();
        else if (state.lastResult.type === "miss_pass") sound.playStealAlert();
        else if (state.lastResult.type === "miss_discard") sound.playFail();
      }
    } else {
      this.prevResultKey = null;
    }

    if (state.phase === "lobby") {
      this.showScreen("lobby");
      this._renderLobby(state);
    } else if (state.phase === "playing" || state.phase === "reveal") {
      this.showScreen("game");
      this._renderGame(state);
    } else if (state.phase === "gameover") {
      this.showScreen("gameover");
      this._renderGameOver(state);
    }
  }

  _renderLobby(state) {
    const isHostOrLocal = this.role === "host" || this.role === "local";
    this.$("lobby-room-code").textContent = state.roomCode;
    this.$("lobby-online-share").classList.toggle("hidden", state.mode === "local");
    this.$("local-add-player-box").classList.toggle("hidden", state.mode !== "local");

    // Players list
    const list = this.$("lobby-players");
    list.innerHTML = "";
    state.players.forEach((p) => {
      const row = document.createElement("div");
      row.className = "lobby-player-item";
      row.innerHTML = `
        <div class="lp-left">
          <span class="lp-avatar">${p.avatar}</span>
          <span class="lp-name">${this._esc(p.name)}</span>
          ${p.isHost ? '<span class="badge badge-yellow">HOST</span>' : ""}
          ${p.id === this.myId ? '<span class="badge badge-dim">YOU</span>' : ""}
        </div>
      `;
      if (isHostOrLocal && !p.isHost) {
        const kick = document.createElement("button");
        kick.className = "btn-icon-danger";
        kick.textContent = "✕";
        kick.title = "Remove player";
        kick.addEventListener("click", () => {
          if (this.role === "host") this.net.kickPlayer(p.id);
          this.engine.removePlayer(p.id);
        });
        row.appendChild(kick);
      }
      list.appendChild(row);
    });
    this.$("lobby-player-count").textContent = `${state.players.length}/10`;

    // Settings controls
    this.$("setting-target").value = String(state.settings.targetCards);
    this.$("setting-steal").checked = Boolean(state.settings.stealEnabled);
    this.$("setting-timer").value = String(state.settings.turnTimerSec);
    this.$("setting-target").disabled = !isHostOrLocal;
    this.$("setting-steal").disabled = !isHostOrLocal;
    this.$("setting-timer").disabled = !isHostOrLocal;

    // Pack toggles
    const packsBox = this.$("lobby-packs");
    packsBox.innerHTML = "";
    let totalEnabledCards = state.customCardsCount || 0;
    Object.values(PACK_META).forEach((pack) => {
      const enabled = state.settings.enabledPacks.includes(pack.id);
      const count = MASTER_CARDS.filter((c) => c.pack === pack.id).length;
      if (enabled) totalEnabledCards += count;

      const label = document.createElement("label");
      label.className = `pack-chip ${enabled ? "active" : ""} ${!isHostOrLocal ? "readonly" : ""}`;
      label.innerHTML = `
        <input type="checkbox" ${enabled ? "checked" : ""} ${!isHostOrLocal ? "disabled" : ""} />
        <span class="pack-emoji">${pack.emoji}</span>
        <div class="pack-info">
          <div class="pack-name">${pack.name} <span class="pack-count">(${count})</span></div>
          <div class="pack-desc">${pack.desc}</div>
        </div>
      `;
      if (isHostOrLocal) {
        label.querySelector("input").addEventListener("change", (e) => {
          sound.playClick();
          const cur = new Set(state.settings.enabledPacks);
          if (e.target.checked) cur.add(pack.id);
          else if (cur.size > 1) cur.delete(pack.id);
          else {
            e.target.checked = true;
            this.showToast("Keep at least one pack enabled!", "error");
            return;
          }
          this.engine.updateSettings({ enabledPacks: Array.from(cur) });
        });
      }
      packsBox.appendChild(label);
    });
    this.$("lobby-deck-count").textContent = `${totalEnabledCards} cards in deck`;

    // Custom cards list
    const ccList = this.$("custom-cards-list");
    ccList.innerHTML = "";
    (state.customCards || []).forEach((c) => {
      const pill = document.createElement("div");
      pill.className = "custom-card-pill";
      pill.innerHTML = `<span>${c.emoji} <b>${c.rating}</b> — ${this._esc(c.title)}</span>`;
      if (isHostOrLocal) {
        const rm = document.createElement("button");
        rm.textContent = "✕";
        rm.className = "btn-icon-danger";
        rm.addEventListener("click", () => this.engine.removeCustomCard(c.id));
        pill.appendChild(rm);
      }
      ccList.appendChild(pill);
    });

    // Start button visibility
    const startBtn = this.$("btn-start-game");
    const waitMsg = this.$("guest-wait-msg");
    if (isHostOrLocal) {
      startBtn.classList.remove("hidden");
      waitMsg.classList.add("hidden");
      startBtn.textContent =
        state.mode === "local" && state.players.length === 1
          ? "START SOLO RUN 🔥"
          : `START GAME (${state.players.length} PLAYERS) 🔥`;
    } else {
      startBtn.classList.add("hidden");
      waitMsg.classList.remove("hidden");
    }
  }

  _renderGame(state) {
    const activeGuesser = state.players[state.activeGuesserIndex];
    const isMyTurn =
      state.phase === "playing" &&
      activeGuesser &&
      (this.role === "local" || activeGuesser.id === this.myId);
    const isStealPhase = state.triedPlayerIds.length > 0 && state.phase === "playing";

    // Header stats
    this.$("game-round").textContent = `ROUND ${state.roundNumber}`;
    this.$("game-deck-left").textContent = `DECK: ${state.deckRemaining}`;
    this.$("game-target-info").textContent = `FIRST TO ${state.settings.targetCards}`;

    // Turn Banner
    const banner = this.$("turn-banner");
    banner.className = "turn-banner";
    if (state.phase === "reveal" && state.lastResult) {
      const r = state.lastResult;
      if (r.type === "steal") {
        banner.classList.add("banner-steal");
        banner.innerHTML = `🚨 <b>STEAL!</b> ${r.playerAvatar} ${this._esc(r.playerName)} nailed it! Misery Index: <b>${r.card.rating}</b>`;
      } else if (r.type === "correct") {
        banner.classList.add("banner-success");
        banner.innerHTML = `✅ <b>NAILED IT!</b> ${r.playerAvatar} ${this._esc(r.playerName)} scored the card! Misery Index: <b>${r.card.rating}</b>`;
      } else {
        banner.classList.add("banner-fail");
        banner.innerHTML = `💀 <b>NOBODY GOT IT!</b> Rated <b>${r.card.rating}</b> — card discarded.`;
      }
    } else if (isStealPhase) {
      banner.classList.add("banner-steal");
      banner.innerHTML = isMyTurn
        ? `🚨 <b>STEAL CHANCE!</b> ${state.lastResult?.playerName || "Previous player"} missed — place it in YOUR lane!`
        : `🚨 <b>STEAL PHASE!</b> ${activeGuesser.avatar} ${this._esc(activeGuesser.name)} gets a shot to steal this card!`;
    } else if (activeGuesser) {
      banner.classList.add(isMyTurn ? "banner-your-turn" : "banner-watch");
      banner.innerHTML = isMyTurn
        ? `⚡ <b>YOUR TURN${this.role === "local" ? ` (${this._esc(activeGuesser.name)})` : ""}!</b> Click a glowing slot in the Shit Lane below.`
        : `👀 Watching <b>${activeGuesser.avatar} ${this._esc(activeGuesser.name)}</b> sweat over their placement...`;
    }

    // Turn Timer
    this._updateTimerDisplay(state.turnEndsAt, state.phase === "playing");

    // Mystery Card Stage
    this._renderMysteryCard(state);

    // Next Turn button (visible during reveal)
    const nextBtn = this.$("btn-next-turn");
    if (state.phase === "reveal") {
      nextBtn.classList.remove("hidden");
      nextBtn.textContent = "DRAW NEXT CARD →";
    } else {
      nextBtn.classList.add("hidden");
    }

    // Player Roster Strip (clickable to inspect anyone's lane)
    const strip = this.$("players-strip");
    strip.innerHTML = "";
    // Default inspected lane to active guesser when turn changes, unless user explicitly clicked someone else
    const viewedId =
      this.inspectedPlayerId && state.players.some((p) => p.id === this.inspectedPlayerId)
        ? this.inspectedPlayerId
        : activeGuesser?.id;
    // Always snap back to active guesser if it's YOUR turn!
    const effectiveViewedId = isMyTurn ? activeGuesser.id : viewedId;
    if (isMyTurn) this.inspectedPlayerId = null;

    state.players.forEach((p, idx) => {
      const chip = document.createElement("button");
      chip.type = "button";
      const isActive = idx === state.activeGuesserIndex && state.phase === "playing";
      const isViewing = p.id === effectiveViewedId;
      const tried = state.triedPlayerIds.includes(p.id);
      chip.className = `player-chip ${isActive ? "is-active" : ""} ${isViewing ? "is-viewing" : ""} ${!p.connected ? "is-offline" : ""}`;
      chip.innerHTML = `
        <span class="pc-avatar">${p.avatar}</span>
        <div class="pc-meta">
          <div class="pc-name">${this._esc(p.name)}${p.id === this.myId && state.mode === "online" ? " (You)" : ""}</div>
          <div class="pc-score">${p.lane.length} / ${state.settings.targetCards} cards ${tried ? "❌" : ""}</div>
        </div>
      `;
      chip.addEventListener("click", () => {
        sound.playClick();
        this.inspectedPlayerId = p.id === activeGuesser?.id ? null : p.id;
        this._renderGame(this.publicState);
      });
      strip.appendChild(chip);
    });

    // Shit Lane Display
    const viewedPlayer = state.players.find((p) => p.id === effectiveViewedId) || activeGuesser;
    this._renderShitLane(state, viewedPlayer, isMyTurn && viewedPlayer.id === activeGuesser.id);

    // Event Log
    const logEl = this.$("game-log-list");
    logEl.innerHTML = "";
    state.log.forEach((entry) => {
      const div = document.createElement("div");
      div.className = "log-item";
      div.innerHTML = `<span class="log-time">${entry.time}</span> ${this._esc(entry.text)}`;
      logEl.appendChild(div);
    });
  }

  _renderMysteryCard(state) {
    const card = state.currentCard;
    const cardEl = this.$("mystery-card");
    if (!card) {
      cardEl.innerHTML = "";
      return;
    }
    const isRevealed = state.phase === "reveal" && card.rating !== null;
    const packInfo = PACK_META[card.pack] || { name: "Custom Card", emoji: "🃏" };
    const tier = isRevealed ? getMiseryTier(card.rating) : null;

    cardEl.className = `mystery-card ${isRevealed ? "is-revealed " + tier.className : "is-hidden-rating"}`;
    cardEl.innerHTML = `
      <div class="mc-top">
        <span class="mc-pack">${packInfo.emoji} ${packInfo.name.toUpperCase()}</span>
        <span class="mc-rating-badge ${isRevealed ? "revealed" : ""}">
          ${isRevealed ? card.rating : "??"}
        </span>
      </div>
      <div class="mc-emoji">${card.emoji || "💩"}</div>
      <h2 class="mc-title">${this._esc(card.title)}</h2>
      <p class="mc-desc">${this._esc(card.desc)}</p>
      <div class="mc-meter-wrap">
        <div class="mc-meter-bar">
          <div class="mc-meter-fill" style="width: ${isRevealed ? card.rating : 0}%; background: ${isRevealed ? tier.color : "#FFD60A"}"></div>
        </div>
        <div class="mc-meter-label">
          ${isRevealed ? `MISERY INDEX: ${card.rating} / 100 — ${tier.label}` : "MISERY INDEX HIDDEN — WHERE DOES THIS LAND?"}
        </div>
      </div>
    `;
  }

  _renderShitLane(state, player, canInteract) {
    if (!player) return;
    const activeGuesser = state.players[state.activeGuesserIndex];
    const isViewingActive = activeGuesser && player.id === activeGuesser.id;

    this.$("lane-owner-label").innerHTML = `
      <span>${player.avatar} <b>${this._esc(player.name)}'s Shit Lane</b> (${player.lane.length}/${state.settings.targetCards})</span>
      ${!isViewingActive ? '<span class="badge badge-dim">SPECTATING LANE</span>' : ""}
    `;

    const container = this.$("shit-lane");
    container.innerHTML = "";

    const showSlots = state.phase === "playing" && isViewingActive;
    const justWonCardId =
      state.phase === "reveal" &&
      (state.lastResult?.type === "correct" || state.lastResult?.type === "steal") &&
      state.lastResult.playerId === player.id
        ? state.lastResult.card?.id
        : null;

    for (let i = 0; i <= player.lane.length; i++) {
      if (showSlots) {
        const lowLabel = i === 0 ? "1" : String(player.lane[i - 1].rating);
        const highLabel = i === player.lane.length ? "100" : String(player.lane[i].rating);
        const rangeText =
          i === 0
            ? `< ${highLabel}`
            : i === player.lane.length
            ? `> ${lowLabel}`
            : `${lowLabel} – ${highLabel}`;

        const slot = document.createElement("button");
        slot.type = "button";
        const isRemoteHover = state.hoveredSlot === i;
        slot.className = `drop-slot ${canInteract ? "interactive" : "spectator"} ${isRemoteHover ? "remote-hovered" : ""}`;
        slot.disabled = !canInteract;
        slot.innerHTML = `
          <span class="slot-plus">${canInteract ? "+" : "▼"}</span>
          <span class="slot-range">${rangeText}</span>
          <span class="slot-cta">${canInteract ? "PLACE HERE" : isRemoteHover ? "EYEBALLING..." : ""}</span>
        `;
        if (canInteract) {
          slot.addEventListener("mouseenter", () => {
            sound.playHover();
            this.handleHoverSlot(i);
          });
          slot.addEventListener("click", () => this.handleSubmitGuess(i));
        }
        container.appendChild(slot);
      }

      if (i < player.lane.length) {
        const card = player.lane[i];
        const tier = getMiseryTier(card.rating);
        const cardEl = document.createElement("div");
        cardEl.className = `lane-card ${tier.className} ${card.id === justWonCardId ? "just-added" : ""}`;
        cardEl.innerHTML = `
          <div class="lc-header" style="border-color: ${tier.color}">
            <span class="lc-rating" style="color: ${tier.color}">${card.rating}</span>
            <span class="lc-emoji">${card.emoji || "💩"}</span>
          </div>
          <div class="lc-title">${this._esc(card.title)}</div>
          <div class="lc-desc">${this._esc(card.desc)}</div>
          <div class="lc-tier" style="color: ${tier.color}">${tier.label}</div>
        `;
        container.appendChild(cardEl);
      }
    }
  }

  _updateTimerDisplay(turnEndsAt, active) {
    const el = this.$("game-timer");
    if (this.timerRAF) cancelAnimationFrame(this.timerRAF);
    if (!active || !turnEndsAt) {
      el.classList.add("hidden");
      return;
    }
    el.classList.remove("hidden");
    const tick = () => {
      const rem = Math.max(0, Math.ceil((turnEndsAt - Date.now()) / 1000));
      el.textContent = `⏱ ${rem}s`;
      el.classList.toggle("urgent", rem <= 10);
      if (rem > 0 && this.publicState?.phase === "playing") {
        this.timerRAF = requestAnimationFrame(tick);
      }
    };
    tick();
  }

  _renderGameOver(state) {
    const winner = state.players.find((p) => p.id === state.winnerId) || state.players[0];
    this.$("winner-avatar").textContent = winner?.avatar || "🏆";
    this.$("winner-name").textContent = `${winner?.name || "Someone"} Survived the Shitstorm!`;
    this.$("winner-sub").textContent = `Reached ${winner?.lane.length || state.settings.targetCards} cards in ${state.roundNumber} rounds.`;

    const board = this.$("gameover-leaderboard");
    board.innerHTML = "";
    const sorted = [...state.players].sort((a, b) => b.lane.length - a.lane.length);
    sorted.forEach((p, idx) => {
      const row = document.createElement("div");
      row.className = `lb-row ${idx === 0 ? "lb-first" : ""}`;
      row.innerHTML = `
        <div class="lb-rank">#${idx + 1}</div>
        <div class="lb-player">${p.avatar} <b>${this._esc(p.name)}</b></div>
        <div class="lb-stats">
          <span>🃏 ${p.lane.length} cards</span>
          <span>✅ ${p.stats.correct}</span>
          <span>🚨 ${p.stats.steals} steals</span>
          <span>❌ ${p.stats.misses}</span>
        </div>
      `;
      board.appendChild(row);
    });

    const isHostOrLocal = this.role === "host" || this.role === "local";
    this.$("btn-play-again").classList.toggle("hidden", !isHostOrLocal);
  }

  _esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
}

window.addEventListener("DOMContentLoaded", () => {
  window.app = new AppController();
});
