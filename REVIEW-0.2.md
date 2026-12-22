# Winter of Blooms v0.2.0 review

These are my own same-chat reviews. Scores describe the checks listed here. They cannot predict how two people will feel after 250 trays.

## Handoff audit

| Earlier file | Concern for this game | What to try |
|---|---|---|
| Bloom | Two people should each get a clean attempt. Preserve the original seed arithmetic and boards. | Pass a tray in progress, solve its copy and return. The original moves are there. The first five campaign boards still belong to the bench. |
| Bit by Bit | A solve needs a beat to land. The reward must survive a sudden stop. | Watch the last flowers open, then see the earned piece. Close during the reveal and reopen. Try a replay. |
| New Game Handoff, The Last Line | Learning by playing, clear stopping points and a useful return after a break | Play each practice tray. Leave one midway. Continue names a real destination. The win panel waits for input. |
| Stitch by Stitch | Revisit earned progress and protect the shared save | In Look back, rewind past a bed completed out of order. Then return to the present. Check the progress total. Export before moving a garden. |
| Game Design Player Profile | The room should remember what the players did without giving them chores. | Compare the street, the main aisle and an individual bed. Listen for changes after the nesting box, pump and gramophone. No streak, clock penalty or upkeep. |
| Plain Writing Rules | Give a specific next action in words a new player knows. | Check the first outlined seed, a wrong move, the remaining count, a replay and the return label. |
| Judges | Catch a correct count attached to the wrong picture or a skipped end state. | Compare identical totals earned in different beds. Exercise a full main save with zero discoveries, then the optional route. |

The reference games for pacing were [A Little to the Left](https://store.steampowered.com/app/1629520/A_Little_to_the_Left/) and [Dorfromantik](https://store.steampowered.com/app/1455840/Dorfromantik/). The choices here were graduated help, a different tray to try when stuck and small finds attached to completed objects. The gift has a fixed dinner ending. Daily obligations and a separate decorating economy would change that scope.

## Pass 0. Coverage

Inputs were the seven handoffs, the request for real maps and playable demos, the greenhouse perspective and herb corrections, and the in-game lines “Tap the outlined 3” and “Tray complete”. Counting puzzles alone missed the identity of the bed. Matching identity alone missed the perspective. A and D check both views. B and G cover interrupted reveals, out-of-order completions, replay and the final gate. C and F check guidance against legal moves. E checks stopping and returning. Additional specialists cover plant habit and browser persistence. See ARCHITECTURE.md for the earlier coverage table.

## Pass A. First play

Inputs were the title, first practice board and browser click route. Same-chat judge 96/100. Begin reaches the classic lesson. The one is in bloom already and the highlighted three needs two more squares. A returning player can skip directly to an earned destination after the title. The eight guided boards use the normal input rules. A new player has yet to try them unaided.

## Pass B. Breaker

Inputs were the local test suite, the packaged browser trace and the two board files. Same-chat judge 97/100. All eight malformed imports were rejected. The v0.1.0 and v0.2.0 puzzle banks compare byte for byte. A solve survives interrupting its presentation. A second completion gives no additional credit. A test of shared local storage cannot guarantee how another browser scopes a downloaded file.

## Pass C. Writing

Inputs were the demo, hint, harvest, return, replay, settings, dinner and letter text. Same-chat judge 95/100. The seed count includes its own cell. The demo gives a concrete next move. The win names the crop or part and shows the earned count. A packet tells the second player what travels. Kevin’s signature and holiday note are draft copy. The code field can still look technical to someone playing on one device.

## Pass D. Visuals

Inputs were the three title comparisons, 21 room stages, mixed planting renders, 12 project strips, play screens and dinner. Same-chat judge 95/100. The early title hid a perspective error behind the correct order. The revised front view has its own panes. The right window upright continues through the dinner scene. The seed number stays legible through flowering. Bed markers sit below most foliage and the room can be viewed without them. Overlapping leaves can still show slight transitions between separately illustrated sections. The six display groups give the main hall less detail than the room maps.

## Specialist. Plant habit

Inputs were the botanical references in PLANTS.md and the revised room sheets. The rosemary branches from visible wood. Wild thyme and culinary thyme have different outlines. Garlic leaves and scapes rise above the soil. Fig leaves are lobed and oranges hang whole. The front beds use compact forms to preserve the existing order. Compare the finished room with a partial one for foliage crossing a neighboring bed. This is an illustration check. Plant spacing, simultaneous ripening and greenhouse capacity remain stylized.

## Pass E. Quiet play

Inputs were sound defaults, reveal timing, reduced motion, replay and draft recovery. Same-chat judge 96/100. The normal finish holds the board for 720 ms, reveals the reward and waits. Skipping movement preserves the result. There is no deadline. Audio starts off. Practice is disposable. Campaign moves persist when local storage is available. Listening quality still needs a human check.

## Pass F. Puzzle integrity

Inputs were the actual bank, engine and solver output. Same-chat judge 98/100. The solver reported “275/275 levels solved uniquely, no guesses in the shape solver, no rotated or reflected repeats.” All 300 individual rule removals allowed multiple answers. All 3,731 growing moves were added and removed. The eight demos were solved without changing the campaign draft. The bank’s difficulty measure cannot establish perceived difficulty or the right spacing between hard boards for Steve and Shari.

## Pass G. Progression

Inputs were chapter gates, project rewards, packet copies, journal states, the dinner and optional ending. Same-chat judge 96/100.

| Check | Result |
|---|---|
| First win and reward timing | A bench piece and access to other projects survive a skipped reveal. |
| World building and choice | Each room tracks five beds independently. The 12 builds are part of the requested 250. Only the five hidden groups are optional. |
| Cross-system rewards | The nesting box, pump and gramophone affect sound. The basket can change the title. |
| Discovery and depth | Four finished objects lead to discoveries. The last set depends on the first four and dinner progress. Each active rule matters to uniqueness. |
| Return and endgame | The title names a destination. All 250 ordinary wins lead to dinner without any secret. The 25 extra trays lead to a separate epilogue. |
| Continuity | All 275 fresh copies and 520 journal positions preserved campaign state. Each piece has its own name. The artwork changes at milestones. |

## Specialist. Browser and release

The controller played all 250 campaign trays with undo, redo and restart. All 64 combinations of the main planting flags matched through both views. The 1,701 combinations of room art stages produced five markers each. This count checks structure. Visual review sampled mixed states.

The local Qt WebEngine route used widths of 320, 390, 844 and 1440 pixels. It exercised the map, all 175 room buttons, 35 beds, demos, hints, keyboard focus, settings, bonuses and the end. The smallest tested bed target was 44 CSS pixels. The packaged build passed a separate check for interruption, replay, reduced motion and timed reveal. The standalone file works offline. It was not deployed.

Remaining checks require physical touch devices, a listening session and human play over multiple sittings. A full screen-reader and contrast audit, browser-specific local-file migration and a hosted update were outside the checks here. The clearest remaining art opportunity is a distinct physical change on each construction step. Three pictures per build currently cover five or ten wins.
