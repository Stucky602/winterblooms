# Steve & Shari’s Winter of Blooms

Private build, v1.4.8. This is a private holiday game for two people who liked Bloom.

## iPhone and iPad

For the Home Screen version, host the contents of dist together on HTTPS. Merge the combined 1.4.6 to 1.4.8 patch into a complete 1.4.6 installation. It includes the ribbon artwork and offline fixes. Keep the earlier asset directories in place. See UPDATING.md before publishing.

Send the website link and the 28-second video in qa. Open the link in Safari. The title offers Add to Home Screen on iPhone and iPad. The button opens a four-step demonstration. Use Safari’s Share menu to do the actual installation. Choose Add to Home Screen, enable Open as Web App if offered, then tap Add. Look for the red greenhouse door. The suggested name is Winter Blooms.

Play from the Home Screen from the beginning if possible. If Safari already has a garden, use Settings → Save a copy in Safari, launch from the icon and choose Settings → Load a copy. Moving a backup replaces the destination garden after confirmation. Open the guide again from Settings. Motion off shows still illustrations. When first opening the installed icon, stay online until the title says “Ready offline”. The entire game can then launch without a connection while the device retains its data. Use Settings → Game updates for status and recent changes. The separate portable file is intended for offline desktop play.

## Play

Open index.html with its files in place, or open the single HTML gift file in a desktop browser. Allow local scripts. A file preview may show only the opening message. Keep the file in one place. Use Settings → Save a copy before moving it or switching browsers. Settings → Load a copy asks before replacing a garden. There is no cloud sync. Each browser has a single garden.

Select a numbered seed, then grow into squares next to any part of that plant. Include the seed in the total. Two plants can touch without joining. A flower opens when it reaches its size. The tray is finished only when every square and every rule is satisfied.

Tap a sprout to remove it. Undo can take back a restart. Use Hint twice for a more specific move. Arrow keys move the focus. Enter or Space presses the focused button. Escape closes a panel or clears a selection. Audio starts off. Music has a second tune after the gramophone is complete. Motion can be turned off.

Every launch starts outside the greenhouse. Step inside shows four live rooms and Classic Bloom. From any ordinary tray or demo, Garden takes you straight back there. The music note switches the soundtrack on or off independently of effects. Continue resumes a tray or offers the next one. Garden opens the growing rooms, projects and journal. The garden is shared on that device. Two people can take turns without a timer.

## Practice and two-player play

Choose Try a demo under the map or next to a project. The lesson is optional. Practice lets you replay all eight lessons. The numbered seed counts as one. An outlined square gives you a next move if you want it. Practice resets on reload and leaves the real tray alone.

When you finish a tray, the game records your win and then plays the reveal. Skip animation and Motion off both take you to the same result. Choose when to leave. Use Pass tray to give the other player a fresh copy. On a second device, open Journal → Same seed packet and type the code shown on the first device. Only the board travels. After winning, Pass tray also lets you leave a favorite for Steve or Shari in the Journal. Each gardener has one local slot. Solving the copy has no effect on either campaign.

Journal → Look back lets you step through the greenhouse, its rooms and your projects in the order you earned them. You can turn on Garden sounds separately from effects and music.

For an old garden, use Settings → Save a copy in the earlier file first. If the new file starts empty, use Settings → Load a copy. Browser storage for local files can be tied to the file path.

## For Kevin

The rest of this file describes the progression and ending.

The opening bench uses the five original boards from the Bloom handoff. Any bench solve opens the other projects. The bench and four growing rooms are available immediately. Five solves in each of the two related rooms open their combined room. Five solves in each combined room open the conservatory. All unlocked trays can be played in any order except the final one.

| Content | Trays | Rule |
|---|---:|---|
| Nine short projects | 45 | Classic Bloom |
| Three longer projects | 30 | Classic Bloom |
| The climbing wall | 25 | Cannot cross a fenced edge |
| The sunroom | 25 | One sun patch per marked plant |
| The root beds | 25 | Marked seed grows straight |
| The strawberry house | 25 | A single plant joins two runner markers |
| The west wing | 25 | Fence and sun |
| The kitchen garden | 25 | Straight growth and runners |
| The winter conservatory | 25 | All four |
| Five hidden sets | 25 extra | Classic Bloom |

Each project adds one named piece per first win. Each of the 75 construction wins adds a visible piece. In each bed, four wins grow the plant and the fifth places its produce on the shelf. Each of the 25 extra wins colors a detail in a discovery. The journal tracks 35 harvests, with six visible planting groups in the main scene. The peas and tomatoes are on the left. Carrot tops, greens, hanging berries and chard are on the right. Other crops appear in the room art, journal and menu. The plant choices are a winter fantasy. Distances and seasons are compressed.

Tray 25 of the conservatory opens after 249 ordinary wins. That last solve starts the visit home. Seven scenes lead to the table. Choose Menu → The spiral tart → How we made it to see the two prep scenes. Pause, step back or skip ahead at any point. With Motion off, use Next to turn the pages. Return to the table from the journal and use Replay to see the kitchen again. Letter opens Kevin’s personal note. The six menu pages are in supper.js. Each ingredient opens its growing room and harvest memory.

Inspect the completed nesting shelf, cabinet, clock and stove for four extra sets. Finish these and the 250 ordinary trays to uncover a final journal discovery. Bonus solves do not count toward dinner.

## Seven lights

A harvest from any of the seven rooms opens its ornament. Solve three new Bloom trays to collect three clues. Arrange the four seed packets on that shelf. Each completed shelf hangs an ornament and furnishes one more part of the gazebo. These can be done in any room order. The Journal keeps the counts for hidden groups separate from the 250 trays for dinner.

After dinner and all seven shelves, arrange the ornaments using the first packet from each shelf. The seven values move onto the last 6 × 6 Bloom board with two fixed sun seeds. This tray uses all four rules. The reward is Christmas morning at the gazebo. There are 250 main trays, the original 25 secrets, 22 new Bloom boards and eight arrangement puzzles. The 30 additions never delay dinner.

See qa/Garden-plan.svg and qa/Building-reference.jpg before drawing. The diagrams and labelled game views establish the path, all three buildings and five camera positions. Draw from the rendered game, since several source sheets contain unused areas.

## Source and maintenance

Use a current Node installation in this folder. The game, main test suite and build use no external packages. The optional PNG analysis tools use pngjs. Re-encoding the original art uses sharp.

- node tools/site-plan.js writes the drawing plan and checks camera bearings and door connections.
- node tools/glass-generate.js recreates glass.js from the shape generator and tools/star.json. The optional search tool writes a candidate to the current directory. Keep the frozen finale to preserve existing drafts.
- python3 tools/winter_score.py renders the two original arrangements. It requires NumPy, SciPy, FluidSynth 2, TimGM6mb and FFmpeg. Use WINTER_SF2 to specify the local SoundFont. Only the rendered performances are in recordings.js. Normal builds need none of those tools.
- npm test checks the frozen puzzle bank, individual rules, the controller, saves, bonus gates and both views of each planting combination.
- npm run build writes the portable HTML one level above this directory.
- node tools/proofs.js writes the review pages. For the optional art test, capture _wip.html at 1980 × 3060 as pixwip.png and _batch.html at 1800 × 8610 as pixbatch.png at device scale 1. Run node tools/pixel-check.js and node tools/scale.js beside the captures.
- node tools/atlas.js writes _roomsA.html, _roomsB.html, _projects.html and _extras.html for visual checks.
- node tools/compare.js writes _compare.html. Open it at 1440 by 1070 for the paired views.
- node tools/browser.js writes _test.html. Open it in a disposable browser profile to exercise keyboard focus, clicks, storage, hints, settings, a late tray and the ending. The page uses a dedicated test key. Read the console for its result.
- npm run generate recreates boards.js. It is an authoring tool. Keep the released edition unchanged for existing players.

See ARCHITECTURE.md for module boundaries, PLANTS.md for horticultural references and UPDATING.md for offline checks.

## Returning to a garden

In Journal → Our winter, move the slider and use Before to see the exact change earned by each first win. Still to grow takes you to the first unfinished tray in a set. Inspect the pump, clock or gramophone after completing it. At dinner, choose Menu, pick a course and tap an ingredient to see where you grew it. An interruption during the first kitchen visit brings you back to that course.

## Packaging

The full source includes 40 art masters under masters, ready-to-use WebP files under assets, and a complete static site in dist. For the gift, send the separate self-contained HTML or the file produced by npm run build. Keep the review pictures and notes away from the recipients if you want the ending to be a surprise.

For a website, run npm test, then use the contents of dist as the site root. Keep the folder structure. If the host ignores _headers, configure revalidation for / and /index.html and cache the versioned files as immutable. Also revalidate sw.js, disable rewriting game files, and keep the same origin and path for existing saves. Anyone with access to the host may be able to open the gift. The game has no sign-in. No public deployment is required.

npm run review generates the review pages in the root. The qa folder contains supporting results, selected screenshots and two full art grids with ending spoilers. With pngjs available, run node ../tools/pixel-check.js and node ../tools/scale.js from qa. The site check uses Node only. The optional node tools/art.js command re-encodes the PNGs with sharp, overwriting the runtime WebP files. It is unnecessary for a normal build.

## Artwork and interface review

The ui-source folder contains the original frame, button and packet sheets plus the square icon. The production sprites and licensed Nunito and Caveat typefaces are in assets alongside the font licenses. No dependency installation is needed for the game, solver, site build or portable build. If re-exporting the art with sharp installed, run node tools/trim.js and node tools/icons.js in this folder. The optional node tools/ui-contrast.js samples texture backgrounds.

Run node tools/screens.js for local review pages and node tools/guide-video.js to generate _movie.html. For the same walkthrough, capture the latter at 720 × 1280 from second 1 through second 29 with motion enabled. The examples are fictional saves. Use an isolated profile for previews and tests. Keep qa private except for the walkthrough video, which has no ending spoilers.
