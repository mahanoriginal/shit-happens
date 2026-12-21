// ============================================================================
// SHIT HAPPENS ONLINE — HOST-AUTHORITATIVE GAME ENGINE
// Supports both Online P2P Multiplayer and Local Solo / Pass-and-Play.
// ============================================================================

import { MASTER_CARDS, PACK_META, shuffleDeck } from "./cards.js";

export const DEFAULT_SETTINGS = {
  targetCards: 10,          // First to X cards in their Shit Lane wins
  stealEnabled: true,       // Authentic Shit Happens: missed card passes clockwise!
  turnTimerSec: 0,          // 0 = Off, or 30 / 45 / 60
  enabledPacks: Object.keys(PACK_META)
};

export class GameEngine {
  constructor(onStateChange) {
    this.onStateChange = onStateChange;
    this.timerInterval = null;
    this.state = this._createInitialState();
  }

  _createInitialState() {
    return {
      mode: "online",         // "online" | "local"
      roomCode: "",
      phase: "lobby",         // "lobby" | "playing" | "reveal" | "gameover"
      hostId: null,
      settings: { ...DEFAULT_SETTINGS, enabledPacks: [...DEFAULT_SETTINGS.enabledPacks] },
      customCards: [],        // Custom cards added in lobby
      players: [],            // { id, name, avatar, isHost, connected, lane: Card[], stats: { correct, steals, misses } }
      deck: [],               // Remaining draw pile (never broadcast directly to guests!)
      discardCount: 0,
      turnOwnerIndex: 0,      // Whose base turn it is
      activeGuesserIndex: 0,  // Who is currently guessing (changes during Steal Pass!)
      triedPlayerIds: [],     // Players who already missed the current mystery card
      currentCard: null,      // Active Mystery Card (rating stripped for guests until revealed)
      hoveredSlot: null,      // Real-time slot hover index for spectators
      lastResult: null,       // { type: "correct"|"steal"|"miss_pass"|"miss_discard", playerId, playerName, slotIndex, card, nextGuesserName }
      turnEndsAt: null,       // Epoch ms if timer enabled
      roundNumber: 1,
      winnerId: null,
      log: []                 // Recent game events
    };
  }

  resetToLobby(keepPlayers = true) {
    this._stopTimer();
    const prevPlayers = keepPlayers
      ? this.state.players.map((p) => ({
          ...p,
          lane: [],
          stats: { correct: 0, steals: 0, misses: 0 }
        }))
      : [];
    const { mode, roomCode, hostId, settings, customCards } = this.state;
    this.state = this._createInitialState();
    this.state.mode = mode;
    this.state.roomCode = roomCode;
    this.state.hostId = hostId;
    this.state.settings = settings;
    this.state.customCards = customCards;
    this.state.players = prevPlayers;
    this._notify();
  }

  initRoom({ mode, roomCode, hostPlayer }) {
    this._stopTimer();
    this.state = this._createInitialState();
    this.state.mode = mode;
    this.state.roomCode = roomCode;
    this.state.hostId = hostPlayer.id;
    this.addPlayer({ ...hostPlayer, isHost: true });
  }

  addPlayer({ id, name, avatar, isHost = false }) {
    const existing = this.state.players.find((p) => p.id === id);
    if (existing) {
      existing.connected = true;
      existing.name = name || existing.name;
      existing.avatar = avatar || existing.avatar;
      this._pushLog(`${existing.avatar} ${existing.name} reconnected.`);
      this._notify();
      return { ok: true, rejoined: true };
    }
    if (this.state.phase !== "lobby") {
      return { ok: false, error: "Game is already in progress. Ask the host to return to lobby." };
    }
    if (this.state.players.length >= 10) {
      return { ok: false, error: "Room is full (max 10 players)." };
    }
    const cleanName = (name || "Player").trim().slice(0, 18) || "Player";
    this.state.players.push({
      id,
      name: cleanName,
      avatar: avatar || "💩",
      isHost,
      connected: true,
      lane: [],
      stats: { correct: 0, steals: 0, misses: 0 }
    });
    this._pushLog(`${avatar || "💩"} ${cleanName} joined the room.`);
    this._notify();
    return { ok: true, rejoined: false };
  }

  markDisconnected(playerId) {
    const p = this.state.players.find((x) => x.id === playerId);
    if (!p) return;
    if (this.state.phase === "lobby") {
      this.removePlayer(playerId);
      return;
    }
    p.connected = false;
    this._pushLog(`⚠️ ${p.name} disconnected (can rejoin anytime).`);
    this._notify();
  }

  removePlayer(playerId) {
    const idx = this.state.players.findIndex((p) => p.id === playerId);
    if (idx === -1) return;
    const removed = this.state.players[idx];
    this.state.players.splice(idx, 1);
    this._pushLog(`🚪 ${removed.name} left the room.`);
    if (this.state.phase !== "lobby" && this.state.players.length > 0) {
      this.state.turnOwnerIndex = this.state.turnOwnerIndex % this.state.players.length;
      this.state.activeGuesserIndex = this.state.activeGuesserIndex % this.state.players.length;
    }
    this._notify();
  }

  updateSettings(partial) {
    if (this.state.phase !== "lobby") return;
    this.state.settings = { ...this.state.settings, ...partial };
    this._notify();
  }

  addCustomCard({ title, desc, rating, emoji = "🃏" }) {
    const numRating = Math.min(100, Math.max(1, Math.round(Number(rating) * 2) / 2));
    if (!title || !title.trim() || Number.isNaN(numRating)) return { ok: false, error: "Invalid card data." };
    const card = {
      id: 10000 + Date.now() + Math.floor(Math.random() * 999),
      rating: numRating,
      pack: "custom",
      emoji: emoji || "🃏",
      title: title.trim().slice(0, 140),
      desc: (desc || "A custom nightmare straight from this lobby.").trim().slice(0, 200)
    };
    this.state.customCards.push(card);
    this._pushLog(`🃏 Custom card added to the deck (${this.state.customCards.length} total).`);
    this._notify();
    return { ok: true, card };
  }

  removeCustomCard(cardId) {
    this.state.customCards = this.state.customCards.filter((c) => c.id !== cardId);
    this._notify();
  }

  getActiveDeckPool() {
    const enabled = new Set(this.state.settings.enabledPacks);
    const base = MASTER_CARDS.filter((c) => enabled.has(c.pack));
    return [...base, ...this.state.customCards];
  }

  startGame() {
    if (this.state.players.length < 1) return { ok: false, error: "Need at least 1 player." };
    const pool = this.getActiveDeckPool();
    const minNeeded = this.state.players.length * 3 + 15;
    if (pool.length < minNeeded) {
      return { ok: false, error: `Enable more packs! Need at least ${minNeeded} cards for ${this.state.players.length} players.` };
    }

    const deck = shuffleDeck(pool);
    this.state.players.forEach((p) => {
      const startHand = deck.splice(0, 3).sort((a, b) => a.rating - b.rating);
      p.lane = startHand;
      p.stats = { correct: 0, steals: 0, misses: 0 };
    });

    this.state.deck = deck;
    this.state.discardCount = 0;
    this.state.phase = "playing";
    this.state.roundNumber = 1;
    this.state.turnOwnerIndex = 0;
    this.state.activeGuesserIndex = 0;
    this.state.triedPlayerIds = [];
    this.state.lastResult = null;
    this.state.winnerId = null;
    this.state.hoveredSlot = null;
    this.state.log = [];

    this._pushLog(`🔥 Game started! First to ${this.state.settings.targetCards} cards in their Shit Lane wins.`);
    this._drawNextCard();
    this._notify();
    return { ok: true };
  }

  _drawNextCard() {
    if (this.state.deck.length === 0) {
      // Reshuffle unused cards from pool if deck runs dry
      const inUse = new Set();
      this.state.players.forEach((p) => p.lane.forEach((c) => inUse.add(c.id)));
      const fresh = shuffleDeck(this.getActiveDeckPool().filter((c) => !inUse.has(c.id)));
      this.state.deck = fresh;
      this._pushLog("♻️ Deck reshuffled!");
    }
    this.state.currentCard = this.state.deck.shift() || null;
    this.state.triedPlayerIds = [];
    this.state.hoveredSlot = null;
    this._startTimer();
  }

  setHoveredSlot(playerId, slotIndex) {
    if (this.state.phase !== "playing") return;
    const active = this.state.players[this.state.activeGuesserIndex];
    if (!active || active.id !== playerId) return;
    this.state.hoveredSlot = slotIndex;
    this._notify();
  }

  submitGuess(playerId, slotIndex) {
    if (this.state.phase !== "playing" || !this.state.currentCard) return;
    const guesser = this.state.players[this.state.activeGuesserIndex];
    if (!guesser || guesser.id !== playerId) return;

    this._stopTimer();
    const lane = guesser.lane;
    const card = this.state.currentCard;
    const low = slotIndex === 0 ? -Infinity : lane[slotIndex - 1].rating;
    const high = slotIndex === lane.length ? Infinity : lane[slotIndex].rating;

    // Ties are ALWAYS generous and count as correct, just like official Shit Happens rules
    const isCorrect = card.rating >= low && card.rating <= high;
    const isStealAttempt = this.state.triedPlayerIds.length > 0;

    if (isCorrect) {
      guesser.lane.splice(slotIndex, 0, card);
      guesser.lane.sort((a, b) => a.rating - b.rating);
      guesser.stats.correct += 1;
      if (isStealAttempt) guesser.stats.steals += 1;

      const won = guesser.lane.length >= this.state.settings.targetCards;
      this.state.lastResult = {
        type: isStealAttempt ? "steal" : "correct",
        playerId: guesser.id,
        playerName: guesser.name,
        playerAvatar: guesser.avatar,
        slotIndex,
        card,
        won
      };
      this._pushLog(
        isStealAttempt
          ? `🚨 STEAL! ${guesser.avatar} ${guesser.name} nailed "${card.title}" (${card.rating})!`
          : `✅ ${guesser.avatar} ${guesser.name} placed "${card.title}" (${card.rating})!`
      );

      if (won) {
        this.state.phase = "gameover";
        this.state.winnerId = guesser.id;
        this._pushLog(`🏆 ${guesser.avatar} ${guesser.name} WINS THE GAME with ${guesser.lane.length} cards!`);
      } else {
        this.state.phase = "reveal";
      }
      this._notify();
      return;
    }

    // INCORRECT GUESS
    guesser.stats.misses += 1;
    this.state.triedPlayerIds.push(guesser.id);

    const canStealPass =
      this.state.settings.stealEnabled &&
      this.state.players.length > 1 &&
      this.state.triedPlayerIds.length < this.state.players.length;

    if (canStealPass) {
      // Find next player clockwise who hasn't tried yet
      let nextIdx = (this.state.activeGuesserIndex + 1) % this.state.players.length;
      let guard = 0;
      while (this.state.triedPlayerIds.includes(this.state.players[nextIdx].id) && guard < 12) {
        nextIdx = (nextIdx + 1) % this.state.players.length;
        guard++;
      }
      const nextPlayer = this.state.players[nextIdx];
      this.state.activeGuesserIndex = nextIdx;
      this.state.hoveredSlot = null;

      this.state.lastResult = {
        type: "miss_pass",
        playerId: guesser.id,
        playerName: guesser.name,
        playerAvatar: guesser.avatar,
        slotIndex,
        card: null, // KEEP RATING SECRET during steal pass!
        nextGuesserId: nextPlayer.id,
        nextGuesserName: nextPlayer.name,
        nextGuesserAvatar: nextPlayer.avatar
      };
      this._pushLog(`❌ ${guesser.name} missed! Card passes to ${nextPlayer.avatar} ${nextPlayer.name} for a STEAL!`);
      this._startTimer();
      this._notify();
    } else {
      // Everyone missed (or steal disabled) -> Reveal card & discard
      this.state.discardCount += 1;
      this.state.phase = "reveal";
      this.state.lastResult = {
        type: "miss_discard",
        playerId: guesser.id,
        playerName: guesser.name,
        playerAvatar: guesser.avatar,
        slotIndex,
        card
      };
      this._pushLog(`💀 Nobody got it! "${card.title}" was rated ${card.rating} — discarded.`);
      this._notify();
    }
  }

  advanceTurn() {
    if (this.state.phase !== "reveal") return;
    this.state.turnOwnerIndex = (this.state.turnOwnerIndex + 1) % this.state.players.length;
    this.state.activeGuesserIndex = this.state.turnOwnerIndex;
    if (this.state.turnOwnerIndex === 0) {
      this.state.roundNumber += 1;
    }
    this.state.phase = "playing";
    this.state.lastResult = null;
    this._drawNextCard();
    this._notify();
  }

  _startTimer() {
    this._stopTimer();
    const sec = Number(this.state.settings.turnTimerSec) || 0;
    if (sec <= 0) {
      this.state.turnEndsAt = null;
      return;
    }
    this.state.turnEndsAt = Date.now() + sec * 1000;
    this.timerInterval = setInterval(() => {
      if (this.state.phase !== "playing" || !this.state.turnEndsAt) {
        this._stopTimer();
        return;
      }
      if (Date.now() >= this.state.turnEndsAt) {
        // Auto-miss on timeout
        const active = this.state.players[this.state.activeGuesserIndex];
        if (active) {
          this._pushLog(`⏰ ${active.name} ran out of time!`);
          // Force a guaranteed-miss slot check by passing -1 handled specially
          this._forceTimeoutMiss(active);
        }
      }
    }, 500);
  }

  _forceTimeoutMiss(guesser) {
    this._stopTimer();
    guesser.stats.misses += 1;
    this.state.triedPlayerIds.push(guesser.id);
    const canStealPass =
      this.state.settings.stealEnabled &&
      this.state.players.length > 1 &&
      this.state.triedPlayerIds.length < this.state.players.length;

    if (canStealPass) {
      let nextIdx = (this.state.activeGuesserIndex + 1) % this.state.players.length;
      while (this.state.triedPlayerIds.includes(this.state.players[nextIdx].id)) {
        nextIdx = (nextIdx + 1) % this.state.players.length;
      }
      const nextPlayer = this.state.players[nextIdx];
      this.state.activeGuesserIndex = nextIdx;
      this.state.lastResult = {
        type: "miss_pass",
        playerId: guesser.id,
        playerName: guesser.name,
        playerAvatar: guesser.avatar,
        slotIndex: -1,
        card: null,
        nextGuesserId: nextPlayer.id,
        nextGuesserName: nextPlayer.name,
        nextGuesserAvatar: nextPlayer.avatar
      };
      this._startTimer();
    } else {
      this.state.discardCount += 1;
      this.state.phase = "reveal";
      this.state.lastResult = {
        type: "miss_discard",
        playerId: guesser.id,
        playerName: guesser.name,
        playerAvatar: guesser.avatar,
        slotIndex: -1,
        card: this.state.currentCard
      };
    }
    this._notify();
  }

  _stopTimer() {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  _pushLog(text) {
    this.state.log.unshift({
      id: Date.now() + Math.random(),
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      text
    });
    if (this.state.log.length > 40) this.state.log.pop();
  }

  // Returns a safe state snapshot for broadcasting to guests (never leaks hidden card rating or deck!)
  getPublicState() {
    const s = this.state;
    const safeCurrentCard = s.currentCard
      ? s.phase === "playing"
        ? {
            id: s.currentCard.id,
            pack: s.currentCard.pack,
            emoji: s.currentCard.emoji,
            title: s.currentCard.title,
            desc: s.currentCard.desc,
            rating: null // HIDDEN until reveal!
          }
        : { ...s.currentCard }
      : null;

    return {
      mode: s.mode,
      roomCode: s.roomCode,
      phase: s.phase,
      hostId: s.hostId,
      settings: s.settings,
      customCardsCount: s.customCards.length,
      customCards: s.phase === "lobby" ? s.customCards : [],
      players: s.players,
      deckRemaining: s.deck.length,
      discardCount: s.discardCount,
      turnOwnerIndex: s.turnOwnerIndex,
      activeGuesserIndex: s.activeGuesserIndex,
      triedPlayerIds: s.triedPlayerIds,
      currentCard: safeCurrentCard,
      hoveredSlot: s.hoveredSlot,
      lastResult: s.lastResult,
      turnEndsAt: s.turnEndsAt,
      roundNumber: s.roundNumber,
      winnerId: s.winnerId,
      log: s.log
    };
  }

  _notify() {
    if (typeof this.onStateChange === "function") {
      this.onStateChange(this.getPublicState());
    }
  }
}
