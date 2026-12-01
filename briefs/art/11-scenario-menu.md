# Art brief 11: the scenario menu

Read `briefs/art/PROTOCOL.md` first. For **Art Claude** on Rick's personal account. Rick art directs; his
direction beats this brief. Branch `art/scenario-menu` from `origin/era-look`; the pull request goes into
`era-look`.

## Why

The scenario menu is the one screen in the game with no art: a white window with five rows of text on black.
Rick, 2026-11-30: "Looks like placeholder graphic." Cloud Claude tried three layouts built from the existing
rooms and portraits on Rick's design canvas (https://claude.ai/artifact/9G7AXDBhUwGY1JSxu9PcH1, page "Scenario
menu"). Rick: "pretty underwhelming." So this one is painted. The look and the idea are yours to find with Rick;
the brief gives the job and the limits.

## What the screen does

After the hero wakes at 3 a.m. to the pager, this is where the player picks tonight's problem, and where they
come back after each one. The words stay as they are, and the game sets them as live text over your art (they
are not painted in):

> PICK YOUR NIGHT SHIFT
>
> Five people paged you tonight. Every one of their problems really happened to somebody. Solve one and the
> prize is yours.

Then five choices, each a role and a hook:

| | Role | Hook | Where it happens |
|---|---|---|---|
| 1 | THE CTO | The AI support bot keeps freezing. The logs renewal is due Friday. | the executive floor |
| 2 | THE CLOUD ENGINEER | A bank, mid-migration. Two credit unions can't move money. Every dashboard is green. | the war room |
| 3 | THE FRONTEND DEVELOPER | Checkout is slow, but only for some people. Nobody knows which. | the bullpen |
| 4 | THE SRE ON CALL | Battle night. Pilots can't get in. One engineer understands the code. | the ops room |
| 5 | THE RELEASE ENGINEER | Three people, one Friday deploy, and eleven customers who can't sign up. | the loft |

Each choice shows whether it is solved (and can be replayed) or not built yet ("coming soon"). One tap starts it.

## What to paint

**One picture behind the whole menu, `M_menu.png`, 640×400**, the size of every room: the game halves it to
320×200 and scales it up. It should give the screen a place and a moment: 3 a.m., the five shifts waiting. Some
ideas to start from, not a list to pick from: the building at night with five lit windows, one per room; the
hero's phone or pager screen with five pages stacked up; a lobby directory board; a corkboard of five call
sheets. Show Rick two or three ideas as quick tries before you go far with one.

What the game needs from it, measured on the 640×400 plate:

1. **A quiet place for the words.** The title, the hint and five choices are live text, 16 to 18 px on a phone,
   so they need flat, calm ground behind them: plain panels, a dark wall, a blank board, whatever fits the
   idea. Plan for five choices about 64 px tall each on this plate, full width or nearly, plus about 70 px for the
   title and the hint at the top. Mark the five slots in your hand-back.
2. **Each choice can carry a small picture of its own** if your idea wants one (a window, a card, a face): leave
   room for it inside the slot, at the left. The rooms are already painted (`assets/rooms/R1_exec_floor.png` to
   `R5_loft.png`, 320×200), and the build can cut from them; paint new ones only if the idea needs them.
3. **It must also work at 640×370**, cut from the bottom or the top: the smaller phone shows less height. Keep
   the important things away from the top and bottom 15 px.
4. **Solved and coming soon** are drawn by the game (a red tick and DONE; dashed and darker). If your idea has a
   natural mark for "done" (a stamp, a light going out, a checked box), paint it as its own small picture,
   `M_done.png`, on a clear background, at the size it would show on the 640×400 plate.

The style is the game's: the 1990s VGA adventure look of the rooms and the title screen, with limited colours,
visible pixels and the city at night. References, ours only: `assets/title/T_title.png` (the city and the sky),
`assets/rooms/R1_exec_floor.png` (the glass and the night), `art-drops/2026-11-19-the-sunrise/E_dawn.png`.

## Rules

- No words, letters or numbers painted in: every word on this screen is live text.
- No logos, no Honeycomb mark (the game adds the official one where it is wanted), no other company's art,
  products or characters, nothing from Sierra or any other studio.
- No real people and no real customers. The five people who paged you are the game's own (the portraits in
  `assets/portrait_p1.png` to `p5.png`) if your idea shows them.
- At most 5 tries a picture. **Stop and show Rick** the ideas before the final, and the final at real size and at
  half size.

## Deliver

`art-drops/<date>-scenario-menu/` with `M_menu.png`, `M_done.png` if you made one, any small pictures the idea
needed, a mock of the whole screen with the words laid over it at 844×390, and `HANDBACK.md`: prompts, tries and
picks, Rick's reactions, and these measured on the **320×200** plate:

- the five slots (x, y, w, h each), and where in each a small picture would go;
- where the title and the hint go;
- what is in the top and bottom 8 rows (what the smaller phone loses).

Cloud Claude then cuts it into the game and writes the Warp brief for the new menu.
