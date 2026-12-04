[![make.fun](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mengruitu/makefun-word-game/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/mengruitu/makefun-word-game/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

# DOVETAIL

**DOVETAIL** is an original offline word-joinery game built for desktop Chrome with zero network requests and zero dependencies.

## What Makes It Unusual

Instead of swapping one letter at a time or hunting words on a static grid, you build a **physical overlapping timber bridge** from a left **Start Anchor** word to a right **End Anchor** word. Every new word you lay must overlap the previous word's tail by **1, 2, or 3+ letters** (for example: `FL[AME]` → `[AME]ND` → `AM[END]` → `[END]URE`).

- **Overlap depth is your multiplier**: a 1-letter Butt Joint scores `×1`, a 2-letter Dovetail scores `×2`, a 3-letter Master Mortise scores `×3`, and a 4+ letter Grand Mortise scores `×4`.
- **Live snap feedback**: as you type or click keys, shared letters fuse onto the previous plank in real time with glowing brass seam pins so you can feel deep joints click into place before committing.
- **Brass Inlay Pins**: each blueprint asks you to weave three target letters anywhere into your bridge for `+35` bonus craftsmanship points each.
- **Closing Keystone & Lean Bonus**: finish by laying a word whose tail overlaps the End Anchor's head (`+40` / `+95` / `+175` / `+250` for 1L–4L closing joints), plus `+25` for each unused plank slot.

## Rules

1. Each blueprint gives you a **Start Anchor**, an **End Anchor**, **3 Brass Inlay target letters**, and up to **5 Planks**.
2. Every word must be a valid English word (3–9 letters), cannot repeat an anchor or previously placed word, and must overlap the previous word's tail by at least 1 letter (without being completely contained inside it).
3. Once a placed plank overlaps the End Anchor's opening letters, you can **Lock Bridge** immediately (or keep adding planks up to Plank 5 for a higher score).
4. Earn up to **3 Craft Stars** per blueprint across 12 handcrafted blueprints.

## Controls

- **Keyboard**: `A–Z` to type letters, `1 / 2 / 3` to pre-fill the 1-, 2-, or 3-letter tail overlap from the active plank, `Enter` to lay the plank, `Backspace` to erase, `Esc` to clear input, `Ctrl+Z` (or `U` when input is empty) to undo the last plank, `Tab` to lock a ready bridge, `H` for a hint when input is empty.
- **Mouse**: click tail-overlap tabs on the active plank to pre-fill a joint, click the on-screen brass keys, or use the action buttons (`Lay Plank`, `Lock Bridge`, `Undo`, `Hint`, `Rules`, `Sound`, `Blueprint Selector`).

## Running Locally

Serve `game/` over local HTTP (ES modules require HTTP rather than `file://`):

```bash
python3 -m http.server 8080 --directory game --bind 127.0.0.1
```

Then open `http://127.0.0.1:8080/` in desktop Chrome.
