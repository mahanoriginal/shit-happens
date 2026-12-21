# 💩 SHIT HAPPENS — Online Out-Misery Party Game (GitHub Pages Ready)

An uncensored, fill-in-the-blank online multiplayer party game built for **GitHub Pages** — zero backend server, zero API keys, zero setup.

Each player gets a private hand of awful life disasters (**3 cards by default**, configurable to **5, 7, or 10** in the lobby). Every round drops a universal prompt (*"You hate it when you go on holiday and end up _____."*), everyone secretly picks their worst card to fill the blank, the chosen cards are revealed anonymously, and the whole group votes on who ruined the moment hardest.

## ✨ Features
- **85 Universal Fill-in-the-Blank Prompts + 204 Uncensored Disaster Cards** across 5 toggleable packs, all grammatically aligned so every card fits every prompt cleanly.
- **Configurable Hand Size:** Choose **3, 5, 7, or 10 cards** per player in the lobby settings before starting.
- **True Private Hands & Anonymous Voting:** The host sends each player ONLY their own private hand and hides submission authors until voting finishes.
- **Zero-Backend Online Multiplayer:** PeerJS WebRTC P2P room codes + one-click Discord invite links (`?room=XXXXX`).
- **Inside-Joke Card Studio:** Anyone in the lobby can add custom prompts or custom disaster cards before the match starts.
- **1 Free Hand Dump:** Hate your hand? Dump it once per match for a fresh draw.
- **Local Pass-and-Play Mode:** Includes a privacy curtain between turns if playing on one screen.

## 🚀 Deploy to GitHub Pages
1. Unzip `shit-happens-v2-online.zip`.
2. Push `index.html`, `README.md`, `css/`, and `js/` to the root of a public GitHub repo.
3. Go to **Settings → Pages → Build and deployment → Deploy from a branch** (`main`, `/ (root)`), and click **Save**.
4. Open `https://<your-username>.github.io/<your-repo-name>/`, click **Create Online Room**, and drop the invite link in Discord!
