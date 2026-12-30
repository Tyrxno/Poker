# Poker & Chess

- **Poker**: heads-up Texas Hold'em against a bot, with a coach that explains expected value (EV).
- **Learn EV**: small exercises on outs, pot odds and EV.
- **Chess**: against a simple bot.
- **Multiplayer**: "Invite a friend" creates a link. One friend can open it and play both games. No account.

Everything is in `index.html`, with no build step. Multiplayer connects the two browsers directly with PeerJS (its free public server introduces them). The inviting player's browser deals the poker cards, so play only with people you trust. Some company networks block these connections.

Includes chess.js (BSD) and PeerJS (MIT).
