// ============================================================================
// SHIT HAPPENS ONLINE — PEERJS WEBRTC P2P MULTIPLAYER LAYER
// Works 100% statically on GitHub Pages with zero custom backend server.
// ============================================================================

const PEER_PREFIX = "shithappens-ghp-v1-";
const CODE_CHARS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateRoomCode(len = 5) {
  let code = "";
  for (let i = 0; i < len; i++) {
    code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  }
  return code;
}

export function getOrCreatePlayerId() {
  let id = sessionStorage.getItem("sh_player_id");
  if (!id) {
    id = "p_" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
    sessionStorage.setItem("sh_player_id", id);
  }
  return id;
}

const PEER_CONFIG = {
  debug: 1,
  config: {
    iceServers: [
      { urls: "stun:stun.l.google.com:19302" },
      { urls: "stun:stun1.l.google.com:19302" },
      { urls: "stun:stun2.l.google.com:19302" },
      { urls: "stun:stun.cloudflare.com:3478" }
    ]
  }
};

export class NetworkManager {
  constructor(handlers = {}) {
    this.handlers = handlers; // { onStatus, onMessage, onPeerConnect, onPeerDisconnect, onError }
    this.peer = null;
    this.role = null; // "host" | "guest" | "local"
    this.roomCode = null;
    this.hostConn = null;
    this.guestConns = new Map(); // peerId -> DataConnection
    this.playerPeerMap = new Map(); // playerId -> peerId
    this.heartbeatTimer = null;
  }

  _emit(name, ...args) {
    if (typeof this.handlers[name] === "function") {
      this.handlers[name](...args);
    }
  }

  destroy() {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = null;
    }
    this.guestConns.forEach((c) => {
      try { c.close(); } catch {}
    });
    this.guestConns.clear();
    this.playerPeerMap.clear();
    if (this.hostConn) {
      try { this.hostConn.close(); } catch {}
      this.hostConn = null;
    }
    if (this.peer) {
      try { this.peer.destroy(); } catch {}
      this.peer = null;
    }
    this.role = null;
    this.roomCode = null;
  }

  createRoom(customCode = null) {
    return new Promise((resolve, reject) => {
      if (typeof window.Peer === "undefined") {
        reject(new Error("PeerJS library failed to load. Check your internet connection."));
        return;
      }
      this.destroy();
      this.role = "host";
      this.roomCode = (customCode || generateRoomCode()).toUpperCase();
      const peerId = PEER_PREFIX + this.roomCode;

      this._emit("onStatus", "connecting", "Creating room on PeerJS signaling network...");
      const peer = new window.Peer(peerId, PEER_CONFIG);
      this.peer = peer;

      let settled = false;
      const timeout = setTimeout(() => {
        if (!settled) {
          settled = true;
          this.destroy();
          reject(new Error("Timed out creating room. Please try again."));
        }
      }, 15000);

      peer.on("open", () => {
        if (!settled) {
          settled = true;
          clearTimeout(timeout);
          this._emit("onStatus", "connected", `Room ${this.roomCode} is live`);
          resolve(this.roomCode);
        }
      });

      peer.on("connection", (conn) => {
        this._setupHostConnection(conn);
      });

      peer.on("error", (err) => {
        if (!settled) {
          settled = true;
          clearTimeout(timeout);
          if (err.type === "unavailable-id") {
            // Collision — automatically retry with a fresh code
            this.createRoom(generateRoomCode()).then(resolve).catch(reject);
            return;
          }
          reject(new Error(err.message || "Connection error while creating room."));
        } else {
          this._emit("onError", err.message || "Network warning");
        }
      });

      peer.on("disconnected", () => {
        this._emit("onStatus", "reconnecting", "Signaling server disconnected, reconnecting...");
        try { peer.reconnect(); } catch {}
      });
    });
  }

  _setupHostConnection(conn) {
    conn.on("open", () => {
      this.guestConns.set(conn.peer, conn);
      this._emit("onPeerConnect", conn.peer);
    });

    conn.on("data", (data) => {
      if (!data || typeof data !== "object") return;
      if (data.type === "PING") {
        try { conn.send({ type: "PONG", ts: data.ts }); } catch {}
        return;
      }
      if (data.playerId) {
        this.playerPeerMap.set(data.playerId, conn.peer);
      }
      this._emit("onMessage", data, conn.peer);
    });

    conn.on("close", () => {
      this.guestConns.delete(conn.peer);
      let leftPlayerId = null;
      for (const [pid, peerId] of this.playerPeerMap.entries()) {
        if (peerId === conn.peer) {
          leftPlayerId = pid;
          break;
        }
      }
      this._emit("onPeerDisconnect", conn.peer, leftPlayerId);
    });

    conn.on("error", () => {
      this.guestConns.delete(conn.peer);
    });
  }

  joinRoom(roomCode) {
    return new Promise((resolve, reject) => {
      if (typeof window.Peer === "undefined") {
        reject(new Error("PeerJS library failed to load. Check your internet connection."));
        return;
      }
      const cleanCode = roomCode.trim().toUpperCase().replace(/[^A-Z0-9]/g, "");
      if (cleanCode.length < 4) {
        reject(new Error("Enter a valid 5-character room code."));
        return;
      }

      this.destroy();
      this.role = "guest";
      this.roomCode = cleanCode;
      const targetPeerId = PEER_PREFIX + cleanCode;

      this._emit("onStatus", "connecting", `Connecting to room ${cleanCode}...`);
      const peer = new window.Peer(undefined, PEER_CONFIG);
      this.peer = peer;

      let settled = false;
      const timeout = setTimeout(() => {
        if (!settled) {
          settled = true;
          this.destroy();
          reject(new Error(`Could not find room "${cleanCode}". Double-check the code or ask the host if the room is still open.`));
        }
      }, 16000);

      peer.on("open", () => {
        const conn = peer.connect(targetPeerId, { reliable: true });
        this.hostConn = conn;

        conn.on("open", () => {
          if (!settled) {
            settled = true;
            clearTimeout(timeout);
            this._emit("onStatus", "connected", `Connected to room ${cleanCode}`);
            this._startGuestHeartbeat();
            resolve(cleanCode);
          }
        });

        conn.on("data", (data) => {
          if (!data || typeof data !== "object") return;
          if (data.type === "PONG") return;
          this._emit("onMessage", data, targetPeerId);
        });

        conn.on("close", () => {
          this._emit("onStatus", "disconnected", "Disconnected from host.");
          this._emit("onPeerDisconnect", targetPeerId, null);
        });

        conn.on("error", (err) => {
          if (!settled) {
            settled = true;
            clearTimeout(timeout);
            reject(new Error(err.message || "Failed to connect to host."));
          } else {
            this._emit("onError", "Lost connection to host.");
          }
        });
      });

      peer.on("error", (err) => {
        if (!settled) {
          settled = true;
          clearTimeout(timeout);
          if (err.type === "peer-unavailable") {
            reject(new Error(`Room "${cleanCode}" was not found. Make sure the host has the room open.`));
          } else {
            reject(new Error(err.message || "Connection failed."));
          }
        }
      });
    });
  }

  _startGuestHeartbeat() {
    if (this.heartbeatTimer) clearInterval(this.heartbeatTimer);
    this.heartbeatTimer = setInterval(() => {
      if (this.hostConn && this.hostConn.open) {
        try { this.hostConn.send({ type: "PING", ts: Date.now() }); } catch {}
      }
    }, 8000);
  }

  sendToHost(payload) {
    if (this.role === "guest" && this.hostConn && this.hostConn.open) {
      this.hostConn.send(payload);
    }
  }

  broadcast(payload, excludePeerId = null) {
    if (this.role !== "host") return;
    this.guestConns.forEach((conn, peerId) => {
      if (peerId !== excludePeerId && conn.open) {
        try { conn.send(payload); } catch {}
      }
    });
  }

  sendToPeer(peerId, payload) {
    const conn = this.guestConns.get(peerId);
    if (conn && conn.open) {
      try { conn.send(payload); } catch {}
    }
  }

  kickPlayer(playerId) {
    const peerId = this.playerPeerMap.get(playerId);
    if (peerId) {
      const conn = this.guestConns.get(peerId);
      if (conn) {
        try {
          conn.send({ type: "KICKED", reason: "You were removed by the host." });
          setTimeout(() => conn.close(), 150);
        } catch {}
      }
      this.guestConns.delete(peerId);
      this.playerPeerMap.delete(playerId);
    }
  }
}
