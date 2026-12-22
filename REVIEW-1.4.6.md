# Ribbon review · 1.4.6

Each score is a same-chat judge assessment. The threshold is 95. Evidence is in qa/Checks-1.4.6.txt, qa/Ribbon-comparison.jpg, qa/Ribbon-geometry.json and the reproducible study in tools/ribbons. No external playtest.

## Pass 0 · coverage

Inputs were “One thin slice”, “Each pass makes one thin ribbon”, the previous release, the supplied photo, the update copy and Kevin’s requests below. Coverage and breaker required a matched run to separate continued settling from contact, then added a specialist check for geometry. The second round included the replay control and the final strip’s shadow.

| Request | Risk and test | Same-chat judge |
|---|---|---:|
| “the whole pile shifts as each new ribbon lands” | B and physics. Test all earlier vertices across all five subsequent releases. Test the last contact separately against an identical initial state. | 98 |
| “see how that looks compared to this one” | A and D. Reproduce 1.4.5 positions, match grip samples and show the actual two kitchen images. | 97 |
| “plates with the veggie tart look much better here” | Food. Compare the master and compressed version byte for byte and repeat the portion test. | 99 |
| “Keep the math” | Physics. Check length, blade fit, support and sampled intersections. | 97 |
| Food reference and visual fit | D. Look at the normal phone image, desktop image, detailed crops and edges. | 95 |

## Pass A · first look

Inputs were the comparison image, phone and desktop captures and the 26-second movie. The new yellow squash has a wider bend. The lower green strip extends farther left and the carrot rests across the middle. The pile reads as six overlapping shavings at enlarged scale. Fine changes are less apparent at phone size. Same-chat judge 96.

## Pass B · breaker

Inputs were fixed.cpp, control.cpp, drop.cpp, motion.cjs and recorded trajectories. Rejected an unchanged lower stack, a low-friction run that slid toward the tool and a higher-friction run with crossings. The baseline and the new run also differ in friction. Both the matched-friction control and the last-contact experiment passed. Reran from the packaged sources and reproduced the comparison files byte for byte. Same-chat judge 98.

## Pass C · words

Inputs were changes.js, the update dialog, the prep card, the missing file message and the comparison controls. The game tells players where to find the art. The replay distinguishes the original, the matched friction test and the final landing. The control describes what is hidden. No new em dashes. Same-chat judge 97.

## Pass D · visual review

Inputs were the actual 390 and 1440 kitchen views, the 390 and 1320 replay, the finished crops and the reference pile. The supplied photograph shows broad, pale faces, narrow green edges and partially buried ends. The new texture stays inside the visible surface of each strip. The outside folds still have fairly regular radii. Replaced the fallback typeface in the replay with the game’s Nunito and checked the controls again. Same-chat judge 95 for the art and 97 for replay.

## Physics and food

Inputs were the 540 frames per run, the settled meshes, the original photos, the artwork and the duplicate rendering. For the last carrot, the mean net movement of nodes on the upper squash was 26.89 units. With contact disabled on the same drop the squash also moved. The mean separation of corresponding points between the two outcomes was 10.035 units, about 11% of the nominal 91-unit width. All five lower layers showed a difference. The sampled checks found no crossings in the coupled or matched-friction runs. The plate master and WebP match 1.4.5. Same-chat judge 98.

Searched the [Good Food Project preparation guide](https://www.mass.gov/doc/zucchini-ribbons-0/download) for shaving the outer portion of the squash. Kevin’s real photo is the pile reference. The existing [Botany Manor](https://www.botanymanor.com/) comparison still applies to room identity, plant clues and visible growth. The window, crop links and persistent greenhouse changes remain. The household objects retain their silhouettes as in the earlier A Little to the Left review. The breaker used local tests for code behavior, recorded positions and byte comparisons. No outside search could establish those results.

## Pass E · cozy play

Inputs were the five opening paths, restart, undo, draft recovery and the nine dinner resume checks. The recipe remains optional and the game adds no compulsory animation. The viewer opens paused at the most informative drop. Same-chat judge 98.

## Pass F · puzzle play

Inputs were the demo, solver, rule removal, input and reload tests. The same 297 Bloom boards and eight ordering puzzles passed. No changes to first moves or difficulty. Same-chat judge 98.

## Pass G · progression

Inputs were the campaign replays, album checks, 35 harvest links and local update from 1.4.0. Progress survived the restart and the kitchen opened offline. There is no new prerequisite or reward. Same-chat judge 98.

The review used emulated browser sizes. A physical iPhone, a live deployment and measured kitchen friction remain unverified.
