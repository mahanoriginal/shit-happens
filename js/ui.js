import { PACK_META, MASTER_PROMPTS, MASTER_RESPONSES } from "./cards.js";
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
    this.role = null;
    this.viewState = null;
    this.selectedCardId = null;
    this.prevPhaseKey = null;
    this.timerRAF = null;
    this.localRevealedPlayerId = null;

    this.engine = new GameEngine(() => this._onHostStateUpdate());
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
    this.$("total-cards-badge").textContent = `${MASTER_PROMPTS.length} PROMPTS • ${MASTER_RESPONSES.length} DISASTER CARDS`;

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
    this.$("btn-mute").addEventListener("click", () => { sound.toggleMute(); this._updateMuteBtn(); });
    this.$("btn-rules").addEventListener("click", () => { sound.playClick(); this.$("modal-rules").classList.remove("hidden"); });
    this.$("btn-close-rules").addEventListener("click", () => { sound.playClick(); this.$("modal-rules").classList.add("hidden"); });
    this.$("modal-rules").addEventListener("click", (e) => { if (e.target === this.$("modal-rules")) this.$("modal-rules").classList.add("hidden"); });

    this.$("btn-create-room").addEventListener("click", () => this.handleCreateOnlineRoom());
    this.$("btn-join-room").addEventListener("click", () => this.handleJoinOnlineRoom());
    this.$("btn-play-local").addEventListener("click", () => this.handleStartLocalLobby());
    this.$("input-room-code").addEventListener("keydown", (e) => { if (e.key === "Enter") this.handleJoinOnlineRoom(); });

    this.$("btn-copy-code").addEventListener("click", () => {
      if (!this.viewState?.roomCode) return;
      navigator.clipboard?.writeText(this.viewState.roomCode).catch(() => {});
      sound.playClick();
      this.showToast(`Copied room code: ${this.viewState.roomCode}`, "success");
    });
    this.$("btn-copy-link").addEventListener("click", () => {
      if (!this.viewState?.roomCode) return;
      const url = `${window.location.origin}${window.location.pathname}?room=${this.viewState.roomCode}`;
      navigator.clipboard?.writeText(url).catch(() => {});
      sound.playClick();
      this.showToast("Invite link copied! Drop it in Discord.", "success");
    });
    this.$("btn-start-game").addEventListener("click", () => this.handleStartGame());
    this.$("btn-leave-lobby").addEventListener("click", () => this.handleLeaveRoom());
    this.$("btn-add-local-player").addEventListener("click", () => this.handleAddLocalPlayer());
    this.$("input-local-player").addEventListener("keydown", (e) => { if (e.key === "Enter") this.handleAddLocalPlayer(); });

    this.$("setting-handsize").addEventListener("change", (e) => {
      if (this.role === "host" || this.role === "local") this.engine.updateSettings({ handSize: Number(e.target.value) });
    });
    this.$("setting-target").addEventListener("change", (e) => {
      if (this.role === "host" || this.role === "local") this.engine.updateSettings({ targetScore: Number(e.target.value) });
    });
    this.$("setting-timer").addEventListener("change", (e) => {
      if (this.role === "host" || this.role === "local") this.engine.updateSettings({ roundTimerSec: Number(e.target.value) });
    });

    this.$("btn-toggle-custom").addEventListener("click", () => { sound.playClick(); this.$("custom-builder-box").classList.toggle("hidden"); });
    this.$("btn-add-custom-response").addEventListener("click", () => this.handleAddCustomResponse());
    this.$("btn-add-custom-prompt").addEventListener("click", () => this.handleAddCustomPrompt());

    this.$("btn-lock-card").addEventListener("click", () => this.handleLockInCard());
    this.$("btn-reroll-hand").addEventListener("click", () => this.handleRerollHand());
    this.$("btn-host-force").addEventListener("click", () => this.handleHostForceAdvance());
    this.$("btn-next-round").addEventListener("click", () => this.handleNextRound());
    this.$("btn-local-reveal").addEventListener("click", () => this.handleLocalReveal());
    this.$("btn-leave-game").addEventListener("click", () => { if (confirm("Leave the current match and return to home?")) this.handleLeaveRoom(); });
    this.$("btn-toggle-log").addEventListener("click", () => { sound.playClick(); this.$("side-drawer").classList.toggle("open"); });
    this.$("btn-close-drawer").addEventListener("click", () => { this.$("side-drawer").classList.remove("open"); });
    this.$("btn-send-chat").addEventListener("click", () => this.handleSendChat());
    this.$("input-chat").addEventListener("keydown", (e) => { if (e.key === "Enter") this.handleSendChat(); });

    const emoteBar = this.$("emote-bar");
    emoteBar.innerHTML = "";
    EMOTES.forEach((em) => {
      const btn = document.createElement("button");
      btn.type = "button"; btn.className = "emote-btn"; btn.textContent = em; btn.title = `Send ${em}`;
      btn.addEventListener("click", () => this.handleSendEmote(em));
      emoteBar.appendChild(btn);
    });

    this.$("btn-play-again").addEventListener("click", () => {
      sound.playClick();
      if (this.role === "host" || this.role === "local") this.engine.resetToLobby(true);
    });
    this.$("btn-gameover-home").addEventListener("click", () => this.handleLeaveRoom());
  }

  _updateMuteBtn() { this.$("btn-mute").textContent = sound.muted ? "🔇 Muted" : "🔊 Sound"; }

  _getValidatedName() {
    const raw = this.$("input-name").value.trim();
    const name = raw.slice(0, 18) || `Player${Math.floor(10 + Math.random() * 89)}`;
    this.myName = name;
    localStorage.setItem("sh_name", name);
    this.$("input-name").value = name;
    return name;
  }

  showScreen(key) {
    Object.entries(this.screens).forEach(([k, el]) => el.classList.toggle("hidden", k !== key));
  }

  showToast(message, type = "info") {
    const container = this.$("toast-container");
    const toast = document.createElement("div");
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => { toast.classList.add("fade-out"); setTimeout(() => toast.remove(), 300); }, 3400);
  }

  _setLoading(isLoading, label = "") {
    this.$("btn-create-room").disabled = isLoading;
    this.$("btn-join-room").disabled = isLoading;
    const status = this.$("landing-status");
    status.textContent = label;
    status.classList.toggle("hidden", !label);
  }

  async handleCreateOnlineRoom() {
    sound.playClick();
    const name = this._getValidatedName();
    this._setLoading(true, "Spinning up room on PeerJS network...");
    try {
      const code = await this.net.createRoom();
      this.role = "host";
      this.engine.initRoom({ mode: "online", roomCode: code, hostPlayer: { id: this.myId, name, avatar: this.myAvatar } });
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
    if (!code) { this.showToast("Enter a room code first!", "error"); return; }
    this._setLoading(true, `Joining room ${code}...`);
    try {
      await this.net.joinRoom(code);
      this.role = "guest";
      this.net.sendToHost({ type: "JOIN", playerId: this.myId, name, avatar: this.myAvatar });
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
    this.engine.initRoom({ mode: "local", roomCode: "LOCAL", hostPlayer: { id: this.myId, name, avatar: this.myAvatar } });
    this.showToast("Pass-and-Play ready! Add at least 1 more player to start.", "info");
  }

  handleAddLocalPlayer() {
    if (this.role !== "local") return;
    const input = this.$("input-local-player");
    const name = input.value.trim();
    if (!name) return;
    sound.playClick();
    const res = this.engine.addPlayer({
      id: "local_" + Date.now() + "_" + Math.random().toString(36).slice(2, 5),
      name, avatar: AVATARS[Math.floor(Math.random() * AVATARS.length)], isHost: false
    });
    if (!res.ok) this.showToast(res.error, "error");
    input.value = "";
  }

  handleLeaveRoom() {
    sound.playClick();
    this.net.destroy();
    this.engine._stopTimer();
    this.role = null; this.viewState = null; this.selectedCardId = null; this.localRevealedPlayerId = null;
    this.$("net-pill").classList.add("hidden");
    this.showScreen("landing");
  }

  _onNetStatus(status, msg) {
    const pill = this.$("net-pill");
    pill.classList.remove("hidden", "status-connected", "status-connecting", "status-disconnected");
    pill.classList.add(`status-${status === "connected" ? "connected" : status === "disconnected" ? "disconnected" : "connecting"}`);
    pill.textContent = status === "connected" ? `● ${this.net.roomCode}` : `○ ${msg}`;
  }

  _onPeerDisconnect(peerId, playerId) {
    if (this.role === "host" && playerId) this.engine.markDisconnected(playerId);
    else if (this.role === "guest") this.showToast("Disconnected from host. Room may have closed.", "error");
  }

  _onNetMessage(data, peerId) {
    if (this.role === "host") {
      switch (data.type) {
        case "JOIN": {
          const res = this.engine.addPlayer({ id: data.playerId, name: data.name, avatar: data.avatar, isHost: false });
          if (!res.ok) this.net.sendToPeer(peerId, { type: "JOIN_ERROR", error: res.error });
          else this.net.sendToPeer(peerId, { type: "STATE", state: this.engine.getStateForPlayer(data.playerId) });
          break;
        }
        case "SUBMIT_CARD": this.engine.submitCard(data.playerId, data.cardId); break;
        case "REROLL_HAND": this.engine.rerollHand(data.playerId); break;
        case "VOTE": this.engine.submitVote(data.playerId, data.subId); break;
        case "NEXT_ROUND": this.engine.advanceAfterResults(); break;
        case "ADD_CUSTOM_RESPONSE": this.engine.addCustomResponse(data.card); break;
        case "ADD_CUSTOM_PROMPT": this.engine.addCustomPrompt(data.prompt); break;
        case "EMOTE": this._spawnFloatingEmote(data.emoji, data.senderName); this.net.broadcast(data, peerId); break;
        case "CHAT": this.engine._pushLog(`💬 ${data.senderName}: ${String(data.text || "").slice(0, 140)}`); this.engine._notify(); break;
      }
      return;
    }
    if (this.role === "guest") {
      switch (data.type) {
        case "STATE": this._applyState(data.state); break;
        case "JOIN_ERROR": this.showToast(data.error || "Could not join room.", "error"); this.handleLeaveRoom(); break;
        case "KICKED": this.showToast(data.reason || "You were removed by the host.", "error"); this.handleLeaveRoom(); break;
        case "EMOTE": this._spawnFloatingEmote(data.emoji, data.senderName); break;
      }
    }
  }

  _onHostStateUpdate() {
    if (this.role === "host") {
      this.engine.state.players.forEach((p) => {
        if (p.id !== this.myId && p.connected) {
          this.net.sendToPlayer(p.id, { type: "STATE", state: this.engine.getStateForPlayer(p.id) });
        }
      });
      this._applyState(this.engine.getStateForPlayer(this.myId));
      return;
    }
    if (this.role === "local") {
      const activeLocalId = this._getCurrentLocalActorId();
      this._applyState(this.engine.getStateForPlayer(activeLocalId));
    }
  }

  _getCurrentLocalActorId() {
    const s = this.engine.state;
    if (s.phase === "picking") {
      const submitted = new Set(s.submissions.map((x) => x.playerId));
      const next = s.players.find((p) => !submitted.has(p.id));
      return next ? next.id : this.myId;
    }
    if (s.phase === "voting") {
      const next = s.players.find((p) => !s.votes[p.id]);
      return next ? next.id : this.myId;
    }
    return this.myId;
  }

  handleStartGame() {
    sound.playClick();
    if (this.role !== "host" && this.role !== "local") return;
    this.localRevealedPlayerId = null;
    const res = this.engine.startGame();
    if (!res.ok) this.showToast(res.error, "error");
    else sound.playRevealPhase();
  }

  handleAddCustomResponse() {
    const text = this.$("cr-text").value.trim();
    const emoji = this.$("cr-emoji").value.trim() || "🃏";
    if (!text) { this.showToast("Type a disaster card phrase first!", "error"); return; }
    sound.playClick();
    const card = { text, emoji };
    if (this.role === "host" || this.role === "local") this.engine.addCustomResponse(card);
    else if (this.role === "guest") this.net.sendToHost({ type: "ADD_CUSTOM_RESPONSE", playerId: this.myId, card });
    this.$("cr-text").value = "";
    this.showToast("Custom disaster card added!", "success");
  }

  handleAddCustomPrompt() {
    const text = this.$("cp-text").value.trim();
    if (!text) { this.showToast("Type a prompt setup first!", "error"); return; }
    sound.playClick();
    const prompt = { text };
    if (this.role === "host" || this.role === "local") this.engine.addCustomPrompt(prompt);
    else if (this.role === "guest") this.net.sendToHost({ type: "ADD_CUSTOM_PROMPT", playerId: this.myId, prompt });
    this.$("cp-text").value = "";
    this.showToast("Custom prompt added!", "success");
  }

  handleLocalReveal() {
    sound.playClick();
    if (this.viewState) { this.localRevealedPlayerId = this.viewState.viewerId; this._renderGame(this.viewState); }
  }

  handleSelectHandCard(cardId) {
    sound.playClick();
    this.selectedCardId = this.selectedCardId === cardId ? null : cardId;
    this._renderGame(this.viewState);
  }

  handleLockInCard() {
    if (!this.selectedCardId || !this.viewState) return;
    sound.playLockIn();
    const cardId = this.selectedCardId;
    this.selectedCardId = null;
    if (this.role === "local") { this.localRevealedPlayerId = null; this.engine.submitCard(this.viewState.viewerId, cardId); }
    else if (this.role === "host") this.engine.submitCard(this.myId, cardId);
    else if (this.role === "guest") this.net.sendToHost({ type: "SUBMIT_CARD", playerId: this.myId, cardId });
  }

  handleRerollHand() {
    if (!this.viewState || this.viewState.myRerollsLeft <= 0) return;
    sound.playRevealPhase();
    this.selectedCardId = null;
    if (this.role === "local") this.engine.rerollHand(this.viewState.viewerId);
    else if (this.role === "host") this.engine.rerollHand(this.myId);
    else if (this.role === "guest") this.net.sendToHost({ type: "REROLL_HAND", playerId: this.myId });
  }

  handleVoteSubmission(subId) {
    if (!this.viewState || this.viewState.phase !== "voting") return;
    sound.playVote();
    if (this.role === "local") { this.localRevealedPlayerId = null; this.engine.submitVote(this.viewState.viewerId, subId); }
    else if (this.role === "host") this.engine.submitVote(this.myId, subId);
    else if (this.role === "guest") this.net.sendToHost({ type: "VOTE", playerId: this.myId, subId });
  }

  handleHostForceAdvance() {
    if (this.role !== "host" && this.role !== "local") return;
    sound.playClick();
    if (this.engine.state.phase === "picking") this.engine.forceFinishPicking();
    else if (this.engine.state.phase === "voting") this.engine.forceFinishVoting();
  }

  handleNextRound() {
    sound.playRevealPhase();
    this.selectedCardId = null; this.localRevealedPlayerId = null;
    if (this.role === "host" || this.role === "local") this.engine.advanceAfterResults();
    else if (this.role === "guest") this.net.sendToHost({ type: "NEXT_ROUND", playerId: this.myId });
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

  _applyState(state) {
    this.viewState = state;
    const phaseKey = `${state.roundNumber}-${state.phase}`;
    if (phaseKey !== this.prevPhaseKey) {
      this.prevPhaseKey = phaseKey;
      this.selectedCardId = null;
      if (state.phase === "voting") sound.playRevealPhase();
      else if (state.phase === "results") sound.playRoundWin();
      else if (state.phase === "gameover") sound.playVictory();
    }

    if (state.phase === "lobby") { this.showScreen("lobby"); this._renderLobby(state); }
    else if (state.phase === "picking" || state.phase === "voting" || state.phase === "results") { this.showScreen("game"); this._renderGame(state); }
    else if (state.phase === "gameover") { this.showScreen("gameover"); this._renderGameOver(state); }
  }

  _renderLobby(state) {
    const isHostOrLocal = this.role === "host" || this.role === "local";
    this.$("lobby-room-code").textContent = state.roomCode;
    this.$("lobby-online-share").classList.toggle("hidden", state.mode === "local");
    this.$("local-add-player-box").classList.toggle("hidden", state.mode !== "local");

    const list = this.$("lobby-players");
    list.innerHTML = "";
    state.players.forEach((p) => {
      const row = document.createElement("div");
      row.className = "lobby-player-item";
      row.innerHTML = `<div class="lp-left"><span class="lp-avatar">${p.avatar}</span><span class="lp-name">${this._esc(p.name)}</span>${p.isHost ? '<span class="badge badge-yellow">HOST</span>' : ""}${p.id === this.myId && state.mode === "online" ? '<span class="badge badge-dim">YOU</span>' : ""}</div>`;
      if (isHostOrLocal && !p.isHost) {
        const kick = document.createElement("button");
        kick.className = "btn-icon-danger"; kick.textContent = "✕"; kick.title = "Remove player";
        kick.addEventListener("click", () => { if (this.role === "host") this.net.kickPlayer(p.id); this.engine.removePlayer(p.id); });
        row.appendChild(kick);
      }
      list.appendChild(row);
    });
    this.$("lobby-player-count").textContent = `${state.players.length}/12`;

    this.$("setting-handsize").value = String(state.settings.handSize);
    this.$("setting-target").value = String(state.settings.targetScore);
    this.$("setting-timer").value = String(state.settings.roundTimerSec);
    this.$("setting-handsize").disabled = !isHostOrLocal;
    this.$("setting-target").disabled = !isHostOrLocal;
    this.$("setting-timer").disabled = !isHostOrLocal;

    const packsBox = this.$("lobby-packs");
    packsBox.innerHTML = "";
    let totalP = state.customPromptsCount || 0;
    let totalR = state.customResponsesCount || 0;
    Object.values(PACK_META).forEach((pack) => {
      const enabled = state.settings.enabledPacks.includes(pack.id);
      const pCount = MASTER_PROMPTS.filter((p) => p.pack === pack.id).length;
      const rCount = MASTER_RESPONSES.filter((r) => r.pack === pack.id).length;
      if (enabled) { totalP += pCount; totalR += rCount; }

      const label = document.createElement("label");
      label.className = `pack-chip ${enabled ? "active" : ""} ${!isHostOrLocal ? "readonly" : ""}`;
      label.innerHTML = `<input type="checkbox" ${enabled ? "checked" : ""} ${!isHostOrLocal ? "disabled" : ""} /><span class="pack-emoji">${pack.emoji}</span><div class="pack-info"><div class="pack-name">${pack.name} <span class="pack-count">(${pCount} prompts / ${rCount} cards)</span></div><div class="pack-desc">${pack.desc}</div></div>`;
      if (isHostOrLocal) {
        label.querySelector("input").addEventListener("change", (e) => {
          sound.playClick();
          const cur = new Set(state.settings.enabledPacks);
          if (e.target.checked) cur.add(pack.id);
          else if (cur.size > 1) cur.delete(pack.id);
          else { e.target.checked = true; this.showToast("Keep at least one pack enabled!", "error"); return; }
          this.engine.updateSettings({ enabledPacks: Array.from(cur) });
        });
      }
      packsBox.appendChild(label);
    });
    this.$("lobby-deck-count").textContent = `${totalP} prompts • ${totalR} cards`;

    const ccList = this.$("custom-items-list");
    ccList.innerHTML = "";
    (state.customPrompts || []).forEach((p) => {
      const pill = document.createElement("div");
      pill.className = "custom-card-pill";
      pill.innerHTML = `<span>📝 <b>PROMPT:</b> ${this._esc(p.text)}</span>`;
      if (isHostOrLocal) {
        const rm = document.createElement("button"); rm.textContent = "✕"; rm.className = "btn-icon-danger";
        rm.addEventListener("click", () => this.engine.removeCustomPrompt(p.id));
        pill.appendChild(rm);
      }
      ccList.appendChild(pill);
    });
    (state.customResponses || []).forEach((c) => {
      const pill = document.createElement("div");
      pill.className = "custom-card-pill";
      pill.innerHTML = `<span>${c.emoji} <b>CARD:</b> ${this._esc(c.text)}</span>`;
      if (isHostOrLocal) {
        const rm = document.createElement("button"); rm.textContent = "✕"; rm.className = "btn-icon-danger";
        rm.addEventListener("click", () => this.engine.removeCustomResponse(c.id));
        pill.appendChild(rm);
      }
      ccList.appendChild(pill);
    });

    const startBtn = this.$("btn-start-game");
    const waitMsg = this.$("guest-wait-msg");
    if (isHostOrLocal) {
      startBtn.classList.remove("hidden"); waitMsg.classList.add("hidden");
      startBtn.textContent = `START GAME (${state.players.length} PLAYERS • ${state.settings.handSize}-CARD HANDS) 🔥`;
    } else {
      startBtn.classList.add("hidden"); waitMsg.classList.remove("hidden");
    }
  }

  _renderGame(state) {
    const viewer = state.players.find((p) => p.id === state.viewerId);

    this.$("game-round").textContent = `ROUND ${state.roundNumber}`;
    this.$("game-hand-badge").textContent = `HAND SIZE: ${state.settings.handSize}`;
    this.$("game-target-info").textContent = state.settings.targetScore ? `FIRST TO ${state.settings.targetScore} PTS` : "ENDLESS MODE";
    this._updateTimerDisplay(state.phaseEndsAt, state.phase === "picking" || state.phase === "voting");

    const strip = this.$("players-strip");
    strip.innerHTML = "";
    state.players.forEach((p) => {
      let statusIcon = "";
      if (state.phase === "picking") statusIcon = p.hasSubmitted ? "✅ Locked" : "⏳ Picking";
      else if (state.phase === "voting") statusIcon = p.hasVoted ? "🗳️ Voted" : "🤔 Voting";
      else if (state.phase === "results") statusIcon = state.roundWinners.includes(p.id) ? "🏆 +1 PT!" : "";

      const chip = document.createElement("div");
      chip.className = `player-chip ${p.id === state.viewerId ? "is-me" : ""} ${state.roundWinners.includes(p.id) && state.phase === "results" ? "is-winner" : ""} ${!p.connected ? "is-offline" : ""}`;
      chip.innerHTML = `<span class="pc-avatar">${p.avatar}</span><div class="pc-meta"><div class="pc-name">${this._esc(p.name)}${p.id === this.myId && state.mode === "online" ? " (You)" : ""}</div><div class="pc-score"><b>${p.score} pts</b> ${statusIcon ? `• ${statusIcon}` : ""}</div></div>`;
      strip.appendChild(chip);
    });

    const previewCard =
      state.phase === "picking" && this.selectedCardId
        ? state.myHand.find((c) => c.id === this.selectedCardId)
        : state.phase === "picking" && state.mySubmittedCard
        ? state.mySubmittedCard
        : null;

    this._renderPromptCard(state.currentPrompt, previewCard);

    const needsLocalCurtain =
      this.role === "local" &&
      (state.phase === "picking" || state.phase === "voting") &&
      this.localRevealedPlayerId !== state.viewerId;

    this.$("local-curtain").classList.toggle("hidden", !needsLocalCurtain);
    if (needsLocalCurtain && viewer) {
      this.$("local-curtain-title").textContent = `Pass the screen to ${viewer.avatar} ${viewer.name}`;
      this.$("local-curtain-sub").textContent = state.phase === "picking"
        ? "Click below to secretly view your hand and pick your card."
        : "Click below to secretly cast your vote for the worst shit.";
    }

    const showPicking = state.phase === "picking" && !needsLocalCurtain;
    const showTable = (state.phase === "voting" || state.phase === "results") && !needsLocalCurtain;
    this.$("section-picking").classList.toggle("hidden", !showPicking);
    this.$("section-table").classList.toggle("hidden", !showTable);

    const forceBtn = this.$("btn-host-force");
    const showForce = this.role === "host" && ((state.phase === "picking" && state.submissions.length > 0) || state.phase === "voting");
    forceBtn.classList.toggle("hidden", !showForce);
    if (showForce) forceBtn.textContent = state.phase === "picking" ? "⚡ Force Reveal Cards" : "⚡ Force Tally Votes";

    const banner = this.$("phase-banner");
    banner.className = "turn-banner";
    if (state.phase === "picking") {
      if (viewer?.hasSubmitted) {
        banner.classList.add("banner-watch");
        banner.innerHTML = "✅ <b>Card locked in!</b> Waiting for the rest of the room to choose their disaster...";
      } else {
        banner.classList.add("banner-your-turn");
        banner.innerHTML = `⚡ <b>PICK YOUR WORST CARD${this.role === "local" && viewer ? ` (${this._esc(viewer.name)})` : ""}!</b> Click a card below to preview it in the prompt, then lock it in.`;
      }
    } else if (state.phase === "voting") {
      if (state.myVoteSubId) {
        banner.classList.add("banner-watch");
        banner.innerHTML = "🗳️ <b>Vote cast!</b> Waiting for everyone else to decide whose shit is worst...";
      } else {
        banner.classList.add("banner-steal");
        banner.innerHTML = `🗳️ <b>OUT-MISERY VOTE${this.role === "local" && viewer ? ` (${this._esc(viewer.name)})` : ""}!</b> Read the anonymous submissions and vote for the absolute worst one.`;
      }
    } else if (state.phase === "results") {
      banner.classList.add("banner-success");
      const winnerNames = state.roundWinners.map((id) => {
        const p = state.players.find((x) => x.id === id);
        return p ? `${p.avatar} ${this._esc(p.name)}` : "";
      }).filter(Boolean).join(" & ");
      banner.innerHTML = winnerNames ? `🏆 <b>ROUND WINNER: ${winnerNames}!</b> (+1 Misery Point)` : "🤷 <b>Round finished!</b> Nobody received votes.";
    }

    if (showPicking) this._renderPickingHand(state, viewer);
    if (showTable) this._renderTableSubmissions(state);

    const logEl = this.$("game-log-list");
    logEl.innerHTML = "";
    state.log.forEach((entry) => {
      const div = document.createElement("div");
      div.className = "log-item";
      div.innerHTML = `<span class="log-time">${entry.time}</span> ${this._esc(entry.text)}`;
      logEl.appendChild(div);
    });
  }

  _renderPromptCard(prompt, previewCard) {
    const el = this.$("prompt-card");
    if (!prompt) { el.innerHTML = ""; return; }
    const packInfo = PACK_META[prompt.pack] || { name: "Custom Prompt", emoji: "📝" };
    const safeText = this._esc(prompt.text);
    const fillHtml = previewCard
      ? `<span class="prompt-fill filled">${previewCard.emoji || ""} ${this._esc(previewCard.text)}</span>`
      : `<span class="prompt-fill empty">_____________</span>`;
    el.innerHTML = `<div class="pc-top"><span class="mc-pack">${packInfo.emoji} ${packInfo.name.toUpperCase()} PROMPT</span><span class="badge badge-yellow">FILL THE BLANK</span></div><h2 class="prompt-text">${safeText.replace("_____", fillHtml)}</h2>`;
  }

  _renderPickingHand(state, viewer) {
    const lockedBox = this.$("locked-in-box");
    const handArea = this.$("hand-area");
    const hasSubmitted = Boolean(viewer?.hasSubmitted);
    lockedBox.classList.toggle("hidden", !hasSubmitted);
    handArea.classList.toggle("hidden", hasSubmitted);

    if (hasSubmitted) {
      const card = state.mySubmittedCard;
      this.$("locked-card-preview").innerHTML = card
        ? `<div class="locked-emoji">${card.emoji || "💩"}</div><div class="locked-text">${this._esc(card.text)}</div>`
        : "";
      return;
    }

    const rerollBtn = this.$("btn-reroll-hand");
    rerollBtn.disabled = state.myRerollsLeft <= 0;
    rerollBtn.textContent = state.myRerollsLeft > 0 ? `🔄 Dump Hand (${state.myRerollsLeft} left)` : "🔄 Dump Hand (Used)";

    const lockBtn = this.$("btn-lock-card");
    lockBtn.disabled = !this.selectedCardId;
    lockBtn.textContent = this.selectedCardId ? "LOCK IN THIS CARD 🔥" : "SELECT A CARD BELOW";

    const grid = this.$("hand-grid");
    grid.innerHTML = "";
    state.myHand.forEach((card) => {
      const packInfo = PACK_META[card.pack] || { name: "Custom", emoji: "🃏" };
      const isSelected = card.id === this.selectedCardId;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `hand-card ${isSelected ? "selected" : ""}`;
      btn.innerHTML = `<div class="hc-top"><span class="hc-emoji">${card.emoji || "💩"}</span><span class="hc-pack">${packInfo.name}</span></div><div class="hc-text">${this._esc(card.text)}</div><div class="hc-foot">${isSelected ? "✅ SELECTED — CLICK LOCK IN" : "Click to preview"}</div>`;
      btn.addEventListener("click", () => this.handleSelectHandCard(card.id));
      grid.appendChild(btn);
    });
  }

  _renderTableSubmissions(state) {
    const grid = this.$("submissions-grid");
    grid.innerHTML = "";
    const canSelfVote = state.submissions.length < 3;
    const isVoting = state.phase === "voting";
    const isResults = state.phase === "results";

    this.$("table-heading").textContent = isVoting
      ? `ANONYMOUS SUBMISSIONS (${state.submissions.length}) — VOTE FOR THE WORST ONE`
      : `ROUND ${state.roundNumber} RESULTS — WHO PLAYED WHAT`;

    state.submissions.forEach((sub, idx) => {
      const isMyVote = state.myVoteSubId === sub.subId;
      const blockedSelf = isVoting && sub.isMine && !canSelfVote;

      const cardEl = document.createElement("div");
      cardEl.className = `sub-card ${isMyVote ? "voted-by-me" : ""} ${isResults && sub.isWinner ? "sub-winner" : ""} ${sub.isMine && isVoting ? "sub-mine" : ""}`;

      const topBadge = isResults
        ? `<span class="sub-author">${sub.authorAvatar} <b>${this._esc(sub.authorName)}</b></span><span class="badge ${sub.isWinner ? "badge-yellow" : "badge-dim"}">${sub.voteCount} vote${sub.voteCount === 1 ? "" : "s"}</span>`
        : `<span class="badge badge-dim">CARD #${idx + 1}</span>${sub.isMine ? '<span class="badge badge-yellow">YOUR CARD</span>' : '<span class="badge badge-dim">ANONYMOUS</span>'}`;

      let footerHtml = "";
      if (isResults) {
        const voterChips = sub.votes.length
          ? sub.votes.map((v) => `<span class="voter-chip">${v.avatar} ${this._esc(v.name)}</span>`).join("")
          : `<span class="no-votes">No votes</span>`;
        footerHtml = `${sub.isWinner ? '<div class="winner-ribbon">🏆 WORST MISERY (+1 PT)</div>' : ""}<div class="voters-row">${voterChips}</div>`;
      }

      cardEl.innerHTML = `<div class="sub-top">${topBadge}</div><div class="sub-emoji">${sub.card.emoji || "💩"}</div><div class="sub-text">${this._esc(sub.card.text)}</div>${footerHtml}`;

      if (isVoting) {
        const voteBtn = document.createElement("button");
        voteBtn.type = "button";
        voteBtn.className = isMyVote ? "btn-primary btn-full btn-sm" : "btn-secondary btn-full btn-sm";
        if (blockedSelf) { voteBtn.disabled = true; voteBtn.textContent = "🚫 Can't Vote for Yourself"; }
        else if (state.myVoteSubId) { voteBtn.disabled = true; voteBtn.textContent = isMyVote ? "✅ YOUR VOTE" : "Vote Locked"; }
        else { voteBtn.textContent = "VOTE AS WORST 💀"; voteBtn.addEventListener("click", () => this.handleVoteSubmission(sub.subId)); }
        cardEl.appendChild(voteBtn);
      }

      grid.appendChild(cardEl);
    });

    const nextBtn = this.$("btn-next-round");
    nextBtn.classList.toggle("hidden", !isResults);
    if (isResults) {
      nextBtn.textContent = state.winnerIds && state.winnerIds.length > 0 ? "VIEW FINAL PODIUM 🏆" : `START ROUND ${state.roundNumber + 1} →`;
    }
  }

  _updateTimerDisplay(endsAt, active) {
    const el = this.$("game-timer");
    if (this.timerRAF) cancelAnimationFrame(this.timerRAF);
    if (!active || !endsAt) { el.classList.add("hidden"); return; }
    el.classList.remove("hidden");
    const tick = () => {
      const rem = Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
      el.textContent = `⏱ ${rem}s`;
      el.classList.toggle("urgent", rem <= 10);
      if (rem > 0 && (this.viewState?.phase === "picking" || this.viewState?.phase === "voting")) this.timerRAF = requestAnimationFrame(tick);
    };
    tick();
  }

  _renderGameOver(state) {
    const winners = state.players.filter((p) => state.winnerIds.includes(p.id));
    const lead = winners[0] || state.players[0];
    this.$("winner-avatar").textContent = lead?.avatar || "🏆";
    this.$("winner-name").textContent = winners.length > 1
      ? `${winners.map((w) => w.name).join(" & ")} Tie for Ultimate Misery!`
      : `${lead?.name || "Someone"} Wins the Misery Crown!`;
    this.$("winner-sub").textContent = `Finished after ${state.roundNumber} chaotic rounds.`;

    const board = this.$("gameover-leaderboard");
    board.innerHTML = "";
    const sorted = [...state.players].sort((a, b) => b.score - a.score || b.totalVotes - a.totalVotes);
    sorted.forEach((p, idx) => {
      const row = document.createElement("div");
      row.className = `lb-row ${idx === 0 ? "lb-first" : ""}`;
      row.innerHTML = `<div class="lb-rank">#${idx + 1}</div><div class="lb-player">${p.avatar} <b>${this._esc(p.name)}</b></div><div class="lb-stats"><span>🏆 ${p.score} pts</span><span>🗳️ ${p.totalVotes} total votes</span></div>`;
      board.appendChild(row);
    });

    const isHostOrLocal = this.role === "host" || this.role === "local";
    this.$("btn-play-again").classList.toggle("hidden", !isHostOrLocal);
  }

  _esc(str) {
    return String(str ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
}

window.addEventListener("DOMContentLoaded", () => { window.app = new AppController(); });
