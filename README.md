# 💩 SHIT HAPPENS — Online Multiplayer Edition (GitHub Pages Ready)

An uncensored, browser-based online multiplayer version of **Shit Happens** built specifically for **GitHub Pages** — zero backend server, zero API keys, zero setup fees.

Host creates a room, gets a **5-letter room code** (and a one-click Discord invite link), and friends anywhere in the world join directly over WebRTC P2P via PeerJS.

---

## ✨ Features
- **263 Uncensored, Hand-Crafted Cards** across 5 toggleable packs (`Core Chaos`, `Body & Biohazard`, `Love, Lust & Regret`, `Social Suicide`, `Modern Hellscape`), calibrated from **1.0 to 100.0** on the Misery Index.
- **Zero-Backend Online Multiplayer:** Uses PeerJS WebRTC DataChannels with Google & Cloudflare STUN servers — works straight off GitHub Pages.
- **Authentic *Shit Happens* Rules:**
  - Start with 3 cards in your Shit Lane.
  - Guess where the Mystery Card lands on your scale.
  - **Classic Steal Pass-Around:** Miss your guess and the hidden card passes clockwise so your friends can steal it!
  - **Live Hover Sync:** Everyone watches which slot the active player is hovering over in real time (elite for yelling terrible advice in Discord voice chat).
- **Inside-Joke Custom Card Builder:** Anyone in the lobby can add custom cards roasting your friends right before the match starts.
- **Solo / Pass-and-Play Mode:** Test the game solo or play on one screen anytime.
- **Built-in Procedural Sound Effects:** Web Audio API synth sounds (no external MP3s to break) + quick mute toggle.

---

## 🚀 Deploy to GitHub Pages in 2 Minutes

1. **Unzip** `shit-happens-online.zip`.
2. Create a new public repository on GitHub (for example, `shit-happens`).
3. Upload all the files inside the unzipped folder (`index.html`, `README.md`, `css/`, `js/`) to the root of your repository (via GitHub's **Add file → Upload files** or `git push`).
4. In your GitHub repo, go to **Settings → Pages**.
5. Under **Build and deployment → Source**, select **Deploy from a branch**.
6. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
7. Wait ~60 seconds, then open your live URL:
   `https://<your-username>.github.io/<your-repo-name>/`

That's it! Click **Create Online Room**, copy the invite link, and drop it in Discord.

---

## 🃏 Adding Permanent Custom Cards
Want to permanently bake your friend group's inside jokes into the deck?
Open `js/cards.js` and append objects to `MASTER_CARDS`:

```js
{
  "id": 999,
  "rating": 67.5,
  "pack": "social",
  "emoji": "💀",
  "title": "Your brutally specific scenario headline",
  "desc": "Your savage 1-sentence punchline."
}
```

Push the edit to GitHub and GitHub Pages auto-updates in ~30 seconds.
