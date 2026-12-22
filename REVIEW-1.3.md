# Steve & Shari’s Winter of Blooms · v1.3.0

The interactive review in qa/Components-1.3.html has 92 art entries. They cover shared treatments and individual crops, projects, discoveries, rooms and meals. Its 1,028 screen rows include the 275 starting boards, solved states and reveals. Each row lists control sizes at four viewports. Art scores are judgments of the compositions and reusable elements. Only the measured data covers every screen independently.

## Pass 0 · same-chat judge · coverage

Inputs were the original feedback, the old phone captures, the shipped source and the standing review instructions. See COVERAGE-1.3.md. The breaker required an actual choice before a lesson, a visible return from a board, steady soil through a move and an independent music switch. The second review added silhouette edges, numerals during scrollbar appearance and a missing puzzle file to the risks.

## Pass A · same-chat judge · first visit

Inputs were the title, fresh interior and five starter views. Step inside gives the whole interior and a choice of four room scenes or Classic Bloom. A room opens its bed map. Try a demo and Grow tray lead to separate states. Each route survived a first solve and offered a second tray on return.

## Pass B · same-chat judge · attempts to break the release

Inputs were the browser logs, missing board test, update tests and image comparisons. The initial dirt fix left a second soil square baked into each sprite. The first edge trace cut a flower. A fresh 320 px tray changed 392 numeral pixels on selection after the scrollbar appeared. The revised trace, later sizing and repeat captures cleared these findings. Blocking boards.js produced a retry screen. The music visibility handler initially threw on leaving that page. The new guard let the same test recover cleanly.

## Pass C · same-chat judge · words

Inputs were the first-room instruction, bench unlock line, lesson messages, journal, update notice and Kevin’s letter. The first play now explains the number in a room as well as at the bench. Any bench win unlocks the other projects. The menu and reward reflect this change. The personal message remains as supplied. The empty and returning title have different actions. No outside reference was needed for the personal note or saved-game wording.

## Pass D · same-chat judge · appearance

Inputs were actual 390 and 1440 captures and the atlas sheets. At phone scale the old repeating high-contrast earth competed with the numerals. The Iowa State sowing photograph shows fine soil behind the hand, with the tray edges providing structure. The new cocoa soil fills the whole tray. Each of the eight pieces has an individual silhouette, allowing the background to remain still. The stem endpoints now lie under the cutouts. On desktop an open path sits beside the greenhouse. The plant order remains shared with the room renderer. Further composition notes appear in Artwork.

## Pass E · same-chat judge · quiet play

Inputs were touch, keyboard, mouse, audio and before/after captures. The music switch starts off on a new profile. It follows the current save. The title, greenhouse, room, workshop, journal, board, demos, kitchen and dinner use the same control. Light and foliage carry the progression while the board stays steady. Motion off preserves the result screen. Audio uses local synthesis. The preview plays 16 seconds of Snowfall followed by 16 seconds of the later waltz, amplified for listening. The in-game mix is quieter.

## Pass F · same-chat judge · puzzles

Inputs were the solver log, practice driver, broken start, hint and recovery runs. The board data is unchanged. All 275 puzzles have unique answers. All 300 individual rule removals yielded multiple answers. Solver scores never decrease inside a pack. The controller exercised Undo, Redo and Restart across 3,731 placements. The demos and shared copies remain outside campaign progress.

## Pass G · same-chat judge · progress

Inputs were fresh, partial, final and restored gardens. A first win reveals one addition. Repeating a win does not grant another. The ledger reconstructs the changes. All 175 crop changes and 100 project or discovery changes were detected. The fifth tray in each bed adds to the shelf alone. Starting with a special rule is allowed. Pair rooms and the finale keep their gates. The bench is still part of the 250 ordinary puzzles. The additional 25 do not count toward dinner. Workshop rewards, the gramophone, all 35 ingredient routes, optional finds and interrupted courses were exercised.

## Specialist evidence

- Static tray. In order of 320, 390, 844 and 1440 CSS pixels, selection and growth left 35,532, 52,838, 36,979 and 137,280 unaffected interior pixels unchanged. Undo restored all nine interiors in the sampled Classic tray. These comparisons used browser captures at device scale one.
- Audio. Web Audio played on a browser input gesture. Both tunes rendered at 22,050 Hz in an offline context. Peak magnitudes were 0.085 and 0.091 with full scale 1. The sound check covers software output and cannot predict phone speaker response.
- Controls. Four viewport runs each found 23,299 visible enabled targets in 1,028 states with a 44 px minimum and zero layout flags. Seven sampled textures had estimated minima of 4.69 to 9.14 against their assigned text. This does not constitute a full accessibility certification.
- Installation. A local site upgrade from 1.1.0 kept an active draft. Stopping the server and browser still allowed a cold start and first win. The game read all 70 files offline. A corrupt update was rejected. Two clients received the update gate. Escape and backdrop clicks could not dismiss it. A simulated later version restarted offline with the draft intact. Touch emulation also exercised the music key and room selection. No production upload or physical device test occurred.

## Reference notes

- [Iowa State University Extension, starting seed indoors](https://yardandgarden.extension.iastate.edu/how-to/guide-starting-seed-indoors) informed the texture comparison. See PLANTS.md for the earlier references for the unchanged crops.
- [Botany Manor](https://store.steampowered.com/app/1425350/Botany_Manor) informed the order of discovery. Show the space first, put the clues near the activity and reward a solve with a recognizable plant change.
- [A Little to the Left](https://store.steampowered.com/app/1629520/A_Little_to_the_Left/) informed the optional hints and familiar objects. All art and rules here come from this project.
- The pass and fail evidence for code, input, scores, size, playback, saves and local delivery comes from this build. The breaker used direct trials for these observations. Web references cannot verify this site's deployment.
