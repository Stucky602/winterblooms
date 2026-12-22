# Steve & Shari’s Winter of Blooms · 1.4.1

Private art notes with ending spoilers. The review uses separate same-chat passes. No outside playtesters participated. Every score below is a same-chat judge opinion out of 100. Counts come from the files or the test runs.

## Pass 0 · coverage and revisions

Inputs were Kevin’s notes, the rejected harvest image, 1.4.0, the site drawing, player-facing kitchen lines and the corrected scenes. The coverage pass assigned spatial checks to a building and camera pass, plant and food checks to a horticulture and cooking pass, and adjacent shots to a lighting pass. The breaker required checks on repeats in small illustrations and partial reveals as well as the big reward.

| Kevin’s brief | Proof | Same-chat judge |
|---|---|---|
| “every single image in the game that shows any of these buildings” | Inventory the 46 original WebP sheets and four PNGs. Look through the opening, kitchen, endings, projects, icons, guide, maps and reused views. Compare the rendered layers. | 96 |
| “compare them against the map” | Check the visible faces, doors, left and right, supported fixtures, junction and sightlines against qa/Garden-plan.svg. See qa/Building-reference.jpg. | 95 |
| “show me the before and afters” | Compare the same state in each build. Filter the 105 paired captures by change. | 98 |
| “if it IS real food it should look like that food” | Compare the leaf shape and root connection in the bed and basket, the serving bowl and adjacent foods. | 96 |
| “Is this all cohesive still?” | Review the eight consecutive kitchen images beside the greenhouse and gazebo at phone size. Check detail, highlights and scale. | 95 |
| “1.4 WAS uploaded to github” | Package against the saved 1.4.0 release and test the local upgrade without republishing. | 98 |

## Pass A · first impression

Inputs were the brief, the rendered pairs and the map. Each score in the table applies to each listed view in that row. An unchanged capture can still be a pass. The 105 views are representative states of shared renderers. They do not enumerate every possible save, changing animation frame or progress permutation.

| View | Paired | Changed | Observable detail | Same-chat judge |
|---|---:|---:|---|---:|
| Title at 0, 1, 2, 3, 4, 5, 76, 125, 249 and 250 | 10 | 10 | The same arch, citrus wheel, flue and crop order persist as the frost clears. Journal snapshots share the facade. | 95 |
| Greenhouse at 0 and 250 | 2 | 0 | Left trellis with four feet, potting bench under the north wall, east bed and suspended strawberries. | 96 |
| Seven room views at six stages | 42 | 3 | The back left of the root-bed close-up gets branching carrot foliage at stages 3 to 5. The other beds remain intact. | 96 |
| Five discoveries at six stages | 30 | 12 | The moon garden uses the gable. The snowdrops sit by the planted east wall. The other three views retain their silhouettes. | 95 |
| Gazebo at 0 through 8 | 9 | 1 | An open approach and a supported rail remain. The last star now has a cord. | 97 |
| Christmas morning | 1 | 1 | House to the south on the left. Chard under the hanging berries to the right. Footprints lead to the junction. | 95 |
| Basket and salad | 2 | 2 | One green kitchen door with left-hand knob seen from the room. Warm highlights on bread and glazed rim. | 96 |
| Remaining kitchen courses | 6 | 0 | The mandoline view explains the cut, then the spiral repeats in the oven. Soup, roasted vegetables and dessert keep the same lighting. | 95 |
| Table for two | 1 | 1 | All twelve openings show one exterior. The pastry frame, candles and settings remain. | 96 |
| Installation preview and icon | 2 | 2 | Miniature garden and arch. Four PNG dimensions checked separately. | 96 |
| Total | 105 | 32 | The remaining 73 source captures match byte for byte. | |

## Pass B · breaker

Inputs were the rejected basket, meal sequence, title angle, composite layers, icons, hidden scenes and interrupted upgrade. Rejected shortcuts included changing only the carrot tops in the basket, replacing the red door in just one kitchen view, drawing a second facade in the moon garden, or counting a pasted building as a camera check. The first kitchen correction still looked too dim next to the soup and roast. The rerun used a local light adjustment on only the basket and salad. The two small repeating garden views and installation icon also changed. Same-chat judge 96.

## Pass C · language

Inputs were the new update notice, “The last carrots are in”, the sliced zucchini directions, the lemon and pea line and the eight kitchen headings. The three update lines describe visible changes. No puzzle instructions or personal letter changed. The restarted edition presents the saved garden text. Same-chat judge 97.

## Pass D · visual continuity

Inputs were the paired views, the drawing and the eight-course strip. The architectural plan fixes position and visibility. The scenes compress distance. A steep side view at the title would contradict the sightline near the east corner. The dinner camera looks north through the gridded window. Morning looks west with the seven lights in reverse order. Opposite sides of the same green door put the knob on opposite sides. Same-chat judge 95.

### Food, lighting and scale

Inputs were the two basket versions, the rejected draft, root beds, all eight course stills, the [NC State carrot description](https://plants.ces.ncsu.edu/plants/daucus-carota-subsp-sativus/common-name/garden-carrot/) and [farm photography](https://bluestemorganicfarm.squarespace.com/). The carrot greens divide repeatedly into fine leaflets. The stiff single rosemary needles in the draft fail that check. The new greens spread from distinct crowns. The tops in the bed emerge at soil level. Cut radishes, cucumber and lemon belong in prepared salad. The edible craft stays in the objects, including the braided loaf and the biscuit walls.

The simple mean of weighted RGB values from 360-pixel-wide renders rose from 74 to 84 for the basket and 65 to 76 for the salad. The soup measures 75 and the roast 87 on the same 0–255 scale. This is a check on the direction of the change, not a perceptual score. The salad remains greener and less ornamental than the surrounding courses. Same-chat judge 96 for the produce and 95 for the light.

### Construction and sightlines

Inputs were the five camera positions, annotated sheet and the earlier [League Park gazebo reference](https://texashistory.unt.edu/ark%3A/67531/metapth279569/). The beam holds the ornaments, the post carries trim and the path stays open. The code checks bearings, approaches and visible faces. The illustrations are hand-composed views with no calibrated lens. Same-chat judge 95.

## Pass E · cozy play

Inputs were the intro, five opening choices, guide, partial reveals, paused meal, return to the table and local restart. A player can keep the familiar opening route, stop during the dinner sequence and return to the saved course. The extra light is stationary. Same-chat judge 97.

## Pass F · puzzle play

Inputs were the playable examples, controller route, undo and restart, solver outputs and the seventh shelf. The new art leaves all clues, legal moves and ordering constraints intact. The opening example and numbered plant positions stay legible. The final ornaments still read in the order learned on the way to the gazebo. Same-chat judge 98.

## Pass G · progression

Inputs were snapshots from the blank to the complete garden, the five-step scenes, bonus route, dinner, star, forced restart and draft restore. Each of the seven earned objects still appears before the final star. All 250 main checkpoints had a next route through completion. The dinner still requires no side puzzles. Same-chat judge 98.

The existing comparison games were [Botany Manor](https://www.botanymanor.com/) and [A Little to the Left](https://store.steampowered.com/app/1629520/A_Little_to_the_Left/). The specific checks drawn from the former were recognizable locations across views, plant-specific information in the image and visible growth as the payoff. The latter informed legible silhouettes and arrangement of household objects. Keeping the same greenhouse in the miniature and the reward helps the player recognize a place already visited.

## Evidence and limits

See qa/Checks-1.4.1.txt. npm test includes the solver, controller, camera checks, site build and offline verification. The browser sweep used a local Chromium engine at four sizes. Mouse, touch and keyboard events were simulated. A deliberately missing puzzle file offered Try again. The gallery controls were checked at 390 and 1440 pixels. The contrast samples cover the named surfaces and palette. They do not measure every snowflake or transient overlay. No real phone, deployed site or live GitHub tree was tested. Existing versioned QA pages describe their historical builds.
