# Wordforge — Ember Run

A two-minute word-forging game: tap/drag neighbouring letters on a 5×5 grid
to forge words, stoke the forge's heat, ignite FEVER for double points, chain
combos, and beat level targets for +10 seconds. Rules and controls are shown
in the game itself (start card + footer).

Entry for the make.fun bounty "Build a Word Game People Want to Play"
($100 pool, 10 paid places, deadline Mon 7 Dec 2026 04:00 WITA =
2026-12-06 20:00 UTC). Packaged locally 2026-12-05; **nothing submitted.**

## Layout

- `index.html` (root, as the submit dialog requires; `game/index.html` is an identical copy) — the whole game, one self-contained static file.
  No network, no external assets/APIs, no build step; dictionary embedded,
  sound synthesized with WebAudio. Open it in any browser, online or offline.
- `screenshots/` — 4 real headless-Chromium renders (560×1000, each
  ≤256 KiB), captured during automated play through the game's own
  solver/test hooks; unedited. `01-start.png` is the cover (first by name),
  then mid-game selection, FEVER/level-up, and game over.
- `LICENSE` — MIT.

## ⛔ BLOCKED: vendor file still required

The bounty rules require a root `main.ts` that copies `game/` and
`screenshots/` to `/output` and writes `/output/dossier.json` using the
**unchanged `vendor/makefun-game.ts` from the official kit**. That kit was
not downloaded for this local packaging, and its API must not be guessed or
fabricated — so `main.ts` and `vendor/` are deliberately absent. Before
submitting: obtain the official kit through the approved route, add
`vendor/makefun-game.ts` unchanged, write `main.ts` against its real API,
and test the copy/dossier output.

## Pre-submission checklist (outside packaging — unverified/blocked)

- [ ] `vendor/makefun-game.ts` from the official kit + root `main.ts`
      (see BLOCKED note above); verify `/output` contents and dossier.
- [x] Entry fee: none stated on bounty page or submit dialog (checked
      2026-12-06 00:34 WITA in signed-in @ytprem session); stop if a fee
      appears at signing.
- [ ] Public GitHub repo under aeydamgroup (linked to @ytprem), created
      after 3 Dec 04:00; submit link must carry full commit SHA.
- [ ] AI session transcripts meeting the authorship gates (a handed-over
      session ranks but takes no paid place).
- [ ] Sign and submit on Adam's phone in Phantom (Account 2, primary
      linked wallet 7XLc...mJfa); approval is Adam's to tap.
- [x] Deadline reconfirmed by countdown: Mon 7 Dec 2026 04:00 WITA.

## Verification done (2026-12-05)

Headless Chromium against `game/index.html` on disk (`file://`, offline):
25 tiles render, start card shows rules; automated play forged real
solver-found words (score/combo/heat rose, FEVER ignited at full heat,
level-ups granted +10s), selection highlighting rendered, timer expiry
showed the game-over card with grade. No `http` references in the file.
Not verified: real-device touch feel, iOS Safari audio.
