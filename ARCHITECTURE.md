# Steve & Shari’s Winter of Blooms

## 0. Coverage before implementation

The previous test tray said “Each number counts the seed itself.” Keep this explicit in the live lesson. The original reward prompt pointed to a picture already complete. Now each win must change an owned piece.

| Request | Failure to look for | Review and proof |
|---|---|---|
| Return to a growing intro on each load | Skip straight to an unfinished board or reveal dinner early | A, E, G. Cold launch, partial reload, finished reload |
| 250 ordinary puzzles | Duplicate boards, cosmetic rules, invalid answers | B, F. Exhaustive solver, symmetry check, remove each rule |
| Grow, undo and return | A local dead end poisons the draft, or a replay earns twice | B, E. Replay every solution through the move validator and check history |
| Restore 12 objects | All projects act like blank meters | D, G. Inspect project sheet, milestones and each reward |
| Food collage with a complete window | A rail ends in air or cuts jump between scenes | D. Inspect the generated picture at native size and check each crossing |
| Play on a small phone | Tiny grid, hidden clues, misleading advice | C, D, E, F. Plain language and target size tests, layout review |
| A surprise for two | Secret wins required or meal appears too early | A, G. Exercise main and bonus milestones separately |

## Structure

The game runs from static files without a server or package dependencies. The HTML shell loads artwork locally. A build step can inline the entire game for gifting. Board IDs belong to a frozen edition. Generation is an offline authoring operation. Keep old editions if a pack changes. The shared engine uses zero-based seed locations as owners and -1 for empty cells. Selection, drafts and permanent first wins are separate. All views derive their progress from first wins. The introduction is the entry point on every load. A saved draft can resume after one press.

A search enumerates all connected full-size candidate shapes per seed. Constraints filter shapes before exact cover. Each plantable square must occur exactly once. Count up to two results. A branch or enumeration cutoff never proves uniqueness. Every combined board must lose uniqueness when any one rule is taken away. Reflect and rotate the clue geometry before comparing boards. Rank by empty squares and dependency depth, then flag changes for manual play.

## Revised coverage after the planting feedback

A count of solved trays cannot determine which plants are visible. Two people can finish exactly five growing trays and have entirely different beds. A and D compare the same save from both sides of the door. B and G check every subset of the six display groups, then reverse the order of the wins. The previous approach cropped the interior into a diagonal exterior. Even with matching plant identities, the aisle met the glass at the wrong angle. The current test checks the identity of the plants and the visual review checks perspective separately.

The front view now has its own straight-on artwork. Greenhouse.map in scene.js identifies peas, tomatoes, greens, berries, carrots and chard from actual first wins. Greenhouse.render and facade consume that one record. The outside uses panels that meet at the frame of the glazing. Each room in maps.js has five independent positions. Bed counts select bare soil, first shoots, young, filling out and mature plants. A fifth win keeps the plant in place and adds a basket below. The map marker tracks every tray. Most rooms have a common boundary grid. The kitchen and conservatory have special contours to accommodate overhanging branches.

## Save and distribution

The storage key is steve-shari-winter-1. Edition 1 holds chronological first wins, selection, per-board history, optional finds, sound choices and the pending visit. Check the whole copy before replacing a save. Reject malformed positions, impossible unlocks and unknown IDs. New artwork and text leave existing board IDs intact. Preserve this pack for future migrations. The offline release has no tracking, external calls, build-time packages or account. The single file embeds the image bytes and makes temporary browser URLs for display. Use a stable origin if hosting privately.

## v0.2 coverage before implementation

The title says “The climbing wall”. A single crop thumbnail and numbered rows do not give a player a map. Each of seven rooms needs a distinct scene with five reachable crop locations. A and D compare 0, 12 and 25 wins in the same room. B verifies a nonsequential harvest changes the correct bed. F checks every link against the existing puzzle bank and the final gate. C reviews crop and location labels on narrow screens. E checks the route from a bed to the tray and back. G follows each of the existing five hidden sets and checks their optional status after a save is moved forward. The evidence must come from the running game. A gallery of illustrations disconnected from the player's progress would fail.

## Runtime in v1.4.0

- boards.js holds edition 1. logic.js implements growth and exact cover. data.js determines access, counts, crop names, menu, projects and validated import. game.js owns screen changes, normal drafts, input, audio and persistence.
- lessons.js provides eight small trays. Demos and passed copies take the practice branch of the controller with a return address. Winning one cannot issue a campaign reward. Practice is always opt-in. The old noLessons field remains readable for save compatibility. Existing saves keep edition 1.
- celebrate.js takes the ordered list of earned IDs and reconstructs the state on either side of the winning move. The controller records the win first. The timer only controls the presentation. It can be cancelled. Motion preferences skip the animation.
- journal.js renders a prefix of earned IDs without changing the active save. A packet code indexes a known edition 1 ID. No solution, save or player data travels. Settings keeps a recovery copy when replacing a garden and checks for a conflicting local write.
- style.css places the image sheets. tools/build.js embeds all 46 WebP images and three fonts into the HTML. tools/atlas.js and tools/compare.js use the live renderers for review. Generated test pages are local scratch files.

## From a win to its picture

- For room rewards, count wins in the corresponding set of five, in any order. The first shoots use separate seedling sprites. Subsequent stages use 105 SVG contours in outlines.js at the source aspect ratio. The fifth win draws the harvest below the greenhouse, leaving the soil and foliage intact. The collection shelf is a UI element.
- For projects and hidden sets, craft.js draws a succession of parts from local sheets in 362-unit coordinates. The bench uses the same hand tool dimensions for its preview and finished state. The nesting shelf and robin have separate layers. When motion is disabled, the bird remains on its perch.
- In the main house scene.js places the strawberry basket and cords separately on the existing glass. A dry gap between ropes stays clear. Front and interior maps share crop flags. A single win need not alter the title. The detailed rewards live in the corresponding rooms, projects and finds.
- journal.js stores two optional local favorite IDs. Imports keep only recognized, already earned trays. Opening a gift uses guest play. Existing saves lacking gifts receive two empty slots.
- supper.js contains the eight kitchen scenes and their crop indices. The table clears pending. The controls can cancel the timer. Changing tabs pauses the sequence and an interrupted first visit resumes on its saved course. The packed HTML includes full-resolution WebP sheets. Unused regions in the sheets are not game frames.

workshop.js draws the open shelf, pump linkage and clock. harvest.js supplies 35 crop notes. Each crops up in the fifth win and on the completed bed.

## Version 1.0

Our winter uses chronological first wins. Its Previous, Next and Before controls reconstruct the state of the relevant room, discovery or project. Still to grow checks each main set for its first eligible unfinished tray, including the lock on w6-25. Neither view mutates the garden.

Menu pages point into the ordered crop list using five beds per room. sourceBed uses the saved counts for that room and the same harvest note as the original reward. During the first visit, course and dinnerPaused survive reload. The table clears pending. A later replay is optional.

The portable build embeds 46 WebP files. The website uses the process described below.

## Interface and launch in 1.1

The visual language lives in style.css. Navigation labels use sliced endcaps, a greenhouse destination has 25 leaf positions and a project has one position per tray. The selected marker and numbered biscuits have distinct outlines. The frame is a tiled border so long panels can scroll without moving a decoration over the writing. Text, native buttons and keyboard focus remain in the document.

install.js renders four user-paced illustrations. The device check controls only the title shortcut. The guide always remains available from Settings. It reads no garden data and calls no installation API. Motion preferences turn off its CSS animations. The app manifest uses a relative start path and scope, independent of the numbered asset directory. The Apple touch PNG is 180 pixels square. The other sizes are 32, 192 and 512. The portable file embeds its icon and drops the website manifest. The 1.1 build had no service worker. Version 1.2 adds local offline support. Keep the site at the same origin and use manual backups between storage contexts.

## Offline editions in 1.2

The release builder generates sw.js in the source root and in dist. The two inventories reflect their different file paths. Production uses unchanged assets and scripts from v1.1.0 with new code in the numbered release folder. The numbered stylesheet must stay beside the entry document. Relative URLs in custom properties used by inline artwork have to work against either base.

tools/worker.js precaches the game in batches of four. A new cache has a name derived from the scope, release, files, change history and worker template. Reusable responses are verified by SHA-256, just like fresh downloads. Missing, redirected, partial or modified responses fail installation. An update becomes active only after all game files have been cached. Activation claims existing clients and announces the new notes. It keeps one previous cache and removes only older caches owned by this game and scope. Saves live outside these caches.

updates.js handles launch, resume, connection changes, visible-minute checks, history and the restart dialog. Changes in changes.js are cumulative. A newer controller’s message stops the game timers and blocks keyboard and pointer input to the old game. Restart opens the directory launch path. If the app already reopened on the new edition, an acknowledgement replaces the extra restart. Local file mode has no worker.

checkpoint.js mirrors successful saves in IndexedDB. A newer validated checkpoint can repair a primary save lost on sudden exit. A failed primary save is not allowed to overwrite the recovery store. Checkpoint startup has a bounded wait, and a blocked optional database leaves the primary local save usable. There is no remote backup.


## First visit, drawing and music in 1.3

Step inside opens hub(0). Continue still resolves a saved tray or pending dinner. Room previews use the same renderer and win counts as the room itself. The first four worlds and the bench are available on a blank save. Pair and finale rules remain in data.js.

The tray owns one soil photograph. The eight masks in style.css cut the photographed seeds and sprouts away from their former backgrounds. A stable art string prevents unchanged nodes from being rebuilt. Only the newly placed tile gets the growth animation. Stem segments meet behind the pieces. Recalculate after the tool row renders so scrollbars cannot change the numeral size on the first tap.

## Music, journal and optional ending in 1.4

music.js runs a pair of synchronized audio loops per arrangement. recordings.js stores four MP3 parts as base64 for both local files and the cached site. The current pair decodes on demand. The extra part rises at 30 and 140 main wins. The Gramophone unlocks Winter Waltz. Fades, a request token and a separate music bus preserve playback across scenes and keep stale decodes from starting after a mute. Effects and garden sounds are independent.

lights.js owns seven optional room paths and the final ordering puzzle. glass.js holds 22 boards. The normal Bloom controller and solver handle their growth rules. Save validation checks prerequisites and completed orders. Version 1.3 saves receive an empty lights state and existing harvests count. The Journal groups unlocked entries and masks the rest.

gazebo.js clips furniture by outline. Seven solved shelves determine the objects present and their individual ornaments. The morning camera reverses the final order on the same beam. A four-column kitchen window is assembled at runtime. Raw master sheets include unused pixels. Compare the composite against qa/Building-reference.jpg. tools/site-plan.js checks the route and bearings, and writes qa/Garden-plan.svg. It does not project the artwork mathematically.
