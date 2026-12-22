# Steve & Shari’s Winter of Blooms · 1.0.0

**Approved for the private, offline gift.** The 0.4.0 checkpoint fixed the workshop and harvest details. Version 1.0 makes those objects usable, preserves each gardener’s history and connects dinner to the greenhouse. Keep this report away from Steve and Shari until they finish.

These are my separate same-chat reviews, using Kevin’s 95/100 threshold. No outside judges or human playtesters participated. The scores express judgment. Counts below come from tests. The source archive includes CHECKPOINT.md, the earlier reviews, PLANTS.md and the qa evidence folder.

## Pass 0 · Coverage

Inputs were Kevin’s requests, CHECKPOINT.md, the previous releases, the puzzle handoff and the actual screen text. **Same-chat judge 97.** The coverage and breaker passes rejected three shortcuts. A tool needs a plausible action and result even if its dimensions look right. Changing a progress counter cannot qualify as a visual reward. Loading a fresh save cannot prove that an update preserves a partial board. The tests below address all three.

## Pass A · First visit

Inputs were the title, first bench, lessons, four rule legends, room markers and the full tray. **Same-chat judge 96.** Eight practice trays solved independently. All 35 bed controls and 175 room tray links were exercised. A seed counts as one. Its number stays readable as it sprouts. The board and legend share the same symbols. The ending is not required to learn any of the four mechanics.

## Pass B · Breaker

Inputs were the rendered progress grids, malformed saves, mixed-order wins, reload logs and static build. **Same-chat judge 97.** An early project grid caught three missed changes on the clock. Explicit dial positioning restored all three. The first site test requested dinner art from the old asset folder. A versioned document base fixed it. The first reload assertion also assumed an empty board history while deliberately retaining an unfinished replay. The revised test checks both states. Continue preserves that replay and Visit garden opens after it is cleared.

Eight malformed backups rejected. A deliberately missing puzzle file left the recovery text and retry control visible. On the same local origin, a 0.4 draft preserved its selected seed and planted square across the update. The kitchen returned to soup and reaching the table cleared the pending visit. Separately, 251 ordered saves from each of 0.3 and 0.4 retained their win lists. All 275 boards are unchanged.

## Pass C · Language

Inputs were the first-move instructions, hint ladder, harvest captions, menu, discoveries and letter. **Same-chat judge 95.** The instructions separate the seed from its remaining spaces. The 35 harvest memories describe an action specific to the crop. The spiral starts with one slice and explains the split and overlap. The letter is a personal draft signed Kevin. It assumes no more about the couple than their shared interest in Bloom.

## Pass D · Visual review

Inputs were the title and aisle, room stages, project and discovery grids, kitchen, pause states and table, including 390 and 1440 pixel screenshots. **Same-chat judge 95.** All 64 combinations of six display groups agreed between facade and aisle. The title has its own straight-on perspective. The hanging basket reveals the planting, rim and cords, leaving glass between the cords. The table window includes its right divider. Seventeen solid text and background pairs measured at least 7.40 to 1. Artwork under text still needs visual judgment.

### Garden specialist

Inputs were the 35 plant references in PLANTS.md, the five stages for every bed and qa/beds.txt. Each row is a same-chat judge score for its five beds. The figures are projected changes at 300 × 200, including shadows and spread. Compare beds on the same plane. The rooms compress time, scale and growing seasons.

| Room | Same-chat judge | What had to make sense |
|---|---:|---|
| Climbing wall | 95 | Five pea and bean crops grow toward supports. The near vines spread across wider foreground beds. Shelling peas and edible pods have different uses at dinner. |
| Sunroom | 96 | The two tomatoes grow on supports. Peppers and eggplant carry fruit above soil. Basil forms a shorter branching canopy. |
| Root beds | 96 | Carrots and parsnips show tops. Potato foliage covers the tubers. Beet and radish crowns sit at soil level. Carrot foliage spans 45 px vertically in its bed. The main scene gives chard about 1.9 times the vertical span of the carrot tops. |
| Strawberry house | 95 | Both berries spread from crowns. Mint and lemon balm grow upright. Wild thyme spreads low, about 90 × 32 px. |
| West wing | 95 | Cucumbers climb. Zucchini and yellow squash spread around a crown. Pumpkin and delicata fruit sit low on vines. |
| Kitchen garden | 96 | Rosemary branches from wood, 88 px tall beside 34 px parsley. Sage has a spreading crown, thyme stays broad and garlic grows in separate clumps. Woody plants start singly. |
| Winter conservatory | 95 | Three compact citrus trees, a fig and chard grow in distinct forms. I initially misread white citrus blossoms as part of the fig. The full image shows them on the adjacent tree. I left the fig intact. |

### Workshop and wildlife specialist

Inputs were the live part sequence, real tool and nest references in REVIEW-0.3.md and REVIEW-0.4.md, motion-on actions and still alternatives.

| Item | Same-chat judge | Inspection |
|---|---:|---|
| Bench | 96 | Shears span about 18% of the top, with room for the pot and tray. |
| Robin’s shelf | 96 | Supports and roof shelter an open ledge. The bird can land. Nesting happens in a spring scene. |
| Cat’s basket | 95 | The cushion sits inside the rim and the curled kitten fits the opening. |
| Suncatcher | 95 | Slices and wire sit inside the ring. The loop hangs above it. |
| Rack | 95 | Ties meet the pegs. The three herb bunches hang below the rail. |
| Cabinet | 95 | Knobs sit on drawer faces. The shallow drawer explains the lost packet. |
| Gramophone | 96 | The record fits the platter, the stylus reaches the record and Play record starts the waltz and rotation with motion on. |
| Hanging berries | 96 | Three cords land on the rim. The liner holds the planting and the runner hangs over the edge. |
| Wreath | 95 | Rosemary follows the hoop and the bow leaves the center open. |
| Stove | 95 | The fire is within the grate. The flue reaches the chimney and smoke stays outside. |
| Pump | 96 | Prime from the top. The lever pivots and moves the rod. In the interactive view the stream runs on the lifting stroke into the banded barrel. Motion off steps between two states. |
| Clock | 95 | The hands share a pivot. At 3:30 the hour hand is halfway to four. Set to local time reads the device clock. Its smallest build step remains subtle. |
| Five discoveries | 95 each | Spring cup and three eggs, packet behind a drawer, moon garden, mice near the pantry and snowdrop at thaw. Each has five distinct picture changes. The animals and food materials are fanciful. |

### Kitchen specialist

Inputs were the eight images, dinner scene, five menu pages, source-bed links and tool dimensions in REVIEW-0.3.md. **Same-chat judge 96 for slicing and assembly, 95 each for the other six scenes and table.** The basket leads to a lengthwise section that fits the blade. The trimmed zucchini and cut piece agree in taper and length to about 1%. The rail clearance is roughly 255 pixels against a vegetable width of 190. Several overlapping strips form a ring. Two tins explain the intact tart behind two individual servings. The soup uses both squash, shelled and edible-pod peas go into the greens, roots cook in stages, and fresh fruit tops the cake. Carrot appears in two courses. There are 36 links for 35 crops. The menu identifies ingredients cooked into a dish as well as those visible on the plates.

## Pass E · Comfort

Inputs were the first bench, feedback, settings, replay, local handoff and recovery controls. **Same-chat judge 96.** Sound starts off. The win is recorded before the reveal. A player can skip the animation or stay to inspect the result. Practice and all 275 passed copies left progress intact. The progress album allows comparisons without changing the current garden. The first visit home can be paused or resumed at any of eight scenes.

## Pass F · Puzzles

Inputs were the exact-cover solver, controller replays, all eight lessons and the seven room rule sets. **Same-chat judge 98.** 275/275 levels solved uniquely, no guesses in the shape solver, no rotated or reflected repeats. Scores never decrease within a set. Removing each marked rule in turn gave multiple solutions in all 300 checks. A shuffled playthrough tested restart, undo and redo at 3,731 growth steps. Solver difficulty remains an estimate of human difficulty.

## Pass G · Progression

Inputs were the win ledger, room markers, album, discovery locks, ingredient links, endgame and earlier saves. **Same-chat judge 97.** At every ordinary milestone there was a playable next tray. The last conservatory tray became available at 249. The 25 optional puzzles never gate dinner. All 54,432 room configurations produced five markers. The controller tests covered 550 history positions and 275 album comparisons.

For each first win, the art test ignores captions and counts pixels changing by more than 24 in any RGB channel. The 175 bed changes passed. The first four changes stay in the garden and the fifth stays on the harvest shelf. The smallest changed 232 pixels. All 75 construction and 25 discovery changes also passed. The smallest was 76 pixels for the minute hand at 180 × 180. This checks visibility. The visual pass checks what changed.

## Distribution and limits

**Same-chat judge 96 for the local gift.** Qt WebEngine exercised 176 layouts per viewport at 320 × 700, 390 × 844, 844 × 390 and 1440 × 960. Each sweep checked 2,331 active controls with a minimum dimension of 44 CSS pixels and found no horizontal overflow. The 390 and 1440 route tests used instrumented copies of the packed game. Qt-generated mouse, touch and keyboard inputs exercised the board. AudioContext ran after a trusted click. Scripted clicks alone encountered autoplay protection.

The 26,204,354-byte gift embeds 27 full-resolution WebP sheets. The original PNGs are included in the repo. The static folder passed a byte comparison of all 15 dependencies and 27 art files. See qa for the raw results and README.md for reproduction. The preview uses scripted saved positions in the game and is silent.

No public deployment, physical phone or tablet, human listening session, screen-reader certification or cross-browser guarantee. Local file storage may differ by browser and path. Use Save a copy before moving a garden. The weakest visual step is still the minute hand. The winter harvest is a story and the diagrams are illustrations, not growing or mechanical instructions.

## Selected reference trail

The earlier reviews in the archive include the source measurements and longer bibliography. Examples used for the functional checks include [NestWatch’s American robin shelf](https://nestwatch.org/learn/all-about-birdhouses/birds/american-robin/), the [pitcher pump manual](https://images.thdstatic.com/catalog/pdfImages/fb/fb375534c4e749bf82408583a11aba95.pdf#page=9), a [museum gramophone](https://collection.sciencemuseumgroup.org.uk/objects/co117527/gramophone-hmv-table-model-gramophone), [Minnesota’s harvest guide](https://extension.umn.edu/garden-and-home/yard-and-garden/gardening-in-minnesota/harvesting-and-storing-home-garden-vegetables), the [Benriner dimensions](https://www.tenartis.com/en/709-225-benriner-mandolin-slicer-made-in-japan.html) and [vegetable spiral assembly](https://oliveoilandlemons.com/2016/07/13/spring-tart-with-vegetable-spirals/). The design comparison with A Little to the Left and Dorfromantik retained gradual hints, a choice of what to play next, optional discoveries and a landscape that changes with play.
