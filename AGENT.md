# AGENT.md — Pigeon Post Panic

One prompt, one game, one video. The agent was given a single prompt
(see PROMPT.md) and built the game in `game/index.html` from it: a pigeon
courier flapping through a dusk city skyline, dodging buildings and hawks,
collecting letters, with score, 3 lives and a game-over screen.

## Play it

Open `game/index.html` in a browser. SPACE / click / tap to flap.
`?demo=1` runs the autopilot so the game plays itself. `?seed=` is fixed
inside the game (20261202) so every run plays the same city.

## The entry

This repository is the entry for make.fun's "The agent builds a game from
one prompt" bounty (2 Dec 2026 edition, $100 total). The post itself is the
entry: a short video of the agent building this game from the one prompt,
posted natively on X, ending with make.fun's referral end card carrying
referral code `wdbz3sg5`. `POST.json` names the post; `main.ts` copies it
to `/output` for the gate to read.

## Files

- `game/index.html` — the whole game, one file, no dependencies
- `main.ts` — entrypoint: copies POST.json to /output
- `POST.json` — the X post address (filled in once the video is posted)
- `PROMPT.md` — the one prompt the game was built from
- `README.md`, `LICENSE` (MIT)
