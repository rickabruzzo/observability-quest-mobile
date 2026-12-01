# Design prompt 01: the scenario menu

For the design client, on Rick's canvas https://claude.ai/artifact/9G7AXDBhUwGY1JSxu9PcH1. Paste everything
below the line.

---

Design a new **scenario menu** for Observability Quest on this canvas. Put it on a new page called "Scenario
menu" and leave the existing artboards (Character sheet FACE and KIT, Hero sprite) exactly as they are. They are an
old exploration, and their hero and Body options are out of date.

## The game

Observability Quest is a mobile web game, played sideways on a phone at a trade-show booth. It is a 1990s
point-and-click adventure in the look of the VGA era: a 320×200 pixel picture scaled up with crisp, blocky pixels,
with plain bordered windows and buttons over it. The player makes a hero, wakes up at 3 a.m. to a pager, and then
picks one of five night shifts. Each is a real kind of production problem, solved by talking to a person and using
an observability tool. Solve one and you can claim a prize at the booth.

## What this screen does

It is the screen between waking up and playing. The player picks one of five scenarios, comes back here after
each one, and sees which they have solved. Today it is a plain white window with five text rows on black (see the
capture below). Rick: "Looks like placeholder graphic." It works; it has no art and no sense of place.

Each row must keep:

- the scenario's **name** (the role you play tonight) and its **hook** (the trouble in a sentence), word for word;
- whether it is **solved** (today a red tick and DONE), and still replayable when it is;
- a **coming soon** state, greyed out and not tappable, for a scenario that is not built yet;
- one tap to start it. Each row, or each card, is a real button at least 44 CSS px high.

Around the rows:

- **Title** "PICK YOUR NIGHT SHIFT" and the hint line under it.
- The top strip "Observability Quest" left and "Solved: 2 of 5" right: the game draws it, keep the space.
- **Side columns** left and right of the scene, black: the game puts its own buttons there. Sound is top left.
  Claim (or "My prize", after claiming) is bottom right and appears once something is solved. Draw them as they
  are; they are not part of the design.

## The words (do not rewrite)

- PICK YOUR NIGHT SHIFT
- Five people paged you tonight. Every one of their problems really happened to somebody. Solve one and the prize is yours.
- THE CTO: The AI support bot keeps freezing. The logs renewal is due Friday.
- THE CLOUD ENGINEER: A bank, mid-migration. Two credit unions can't move money. Every dashboard is green.
- THE FRONTEND DEVELOPER: Checkout is slow, but only for some people. Nobody knows which.
- THE SRE ON CALL: Battle night. Pilots can't get in. One engineer understands the code.
- THE RELEASE ENGINEER: Three people, one Friday deploy, and eleven customers who can't sign up.
- DONE, and "coming soon"

## Art you can use (already uploaded to this canvas)

The game's own pictures. Use them as they are: crisp pixels (`image-rendering: pixelated`), whole-number scaling,
never smoothed, never redrawn or restyled.

| What | url |
|---|---|
| Today's menu at 844×390, for reference only | `/_blob/e9ae5dd74da730c68e3cedc496287cb7` |
| Room 1, the executive floor (THE CTO), 640×400 | `/_blob/d651a65781021429218b4f93321581ce` |
| Room 2, the war room (THE CLOUD ENGINEER) | `/_blob/b6c856d22acce2e461f7e509f34a1306` |
| Room 3, the bullpen (THE FRONTEND DEVELOPER) | `/_blob/67566bd0fe01e3d5ca68c9002932e885` |
| Room 4, the ops room (THE SRE ON CALL) | `/_blob/3700a56882e380249aff00081c04744d` |
| Room 5, the loft (THE RELEASE ENGINEER) | `/_blob/65c9f6134f0ff644f637a20838569a29` |
| The person in scenario 1 to 5, close-up portraits, 640×428 | `/_blob/931cf87c81367b040ba65aa475a48957`, `/_blob/dcb0b82981575acaf3998c9498bcf940`, `/_blob/927f85f85b377876bb586e65dbda6c72`, `/_blob/d03d8d7b89eee1b0a6057fb42afe05a9`, `/_blob/7f1ee65b0f556117cb2c7730b2df0817` |

The portraits are the person who paged you, not the player's hero. Crops of the rooms or the portraits are fine.

## The look

Stay inside the game's own style:

- **Windows and buttons**: white `#FFFFFF`, a 2 px near-black `#111` border and a hard 3 px grey `#555` drop
  shadow down-right; windows with a 6 px black band top and bottom.
- **Colours**: blue `#3C3CB4` for names and titles, red `#E04040` for marks and the selected or done state, black
  behind everything. Honeycomb honey `#FFB000` is the game's highlight on the title screen; use it sparingly if at all.
- **Type**: GloryQuest (already on this canvas, `/_blob/a518db9b9a57c12504520c446ef58f04`) for titles and names;
  VT323 (Google Fonts) for body text. Nothing under 16 px; the hooks at 18 px or more.
- No gradients, glows, rounded cards, soft shadows or emoji. It should look like it shipped on floppy disks.

## Sizes

Two phone sizes, landscape. Draw the whole screen at each:

- **844×390**: top strip 20 px; the scene between the side columns is 592×370.
- **667×375**: the scene is 555×346. This one is the hard one: all five scenarios must fit without scrolling and
  every hook must stay readable.

Show three states at 844×390: nothing solved; two solved (1 and 3), with Claim in the right column; and scenario 5
as "coming soon". Then the two-solved state at 667×375.

## Rules

- No other company's art, logos or characters. That includes Sierra or any other game studio: the look is a nod
  to the era, never a copy.
- No real product or competitor names. The game uses parodies only, and this screen needs none.
- No real customer names. The hooks are written to name nobody; keep it that way.
- No Honeycomb logo or mark drawn or generated. If one is wanted it comes from the official file later; leave a
  labelled box.
- Accessible as drawn: real buttons, a disabled state that reads as disabled without relying on grey alone, and
  4.5:1 contrast on all text.

## What to give back

Two or three directions, side by side, each with its idea named in a few words: for example the rooms as each
row's picture, the five people's faces, or a single scene picture with the list beside it. Then the full set of
states for the direction you think is strongest, with a short note on why. Say anything you would change in the
words as a note; do not change them on the artboards.
