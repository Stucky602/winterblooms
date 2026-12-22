# Winter of Blooms 1.1.0 · Interface and Home Screen

Private release for Kevin. Keep this report away from the recipients until they finish. All scores are my own assessments in separate passes in this chat. The release threshold is 95. The numbers in qa come from tests. The reviews do not represent independent human playtests.

## Pass 0 · Coverage

Inputs include Kevin’s menu, frame, letter, icon and installation requests, UI-PLAN.md, CHECKPOINT.md and the 1.0 screen captures. **97/100.** A familiar button with a different paint color would fail the train game comparison. The destination needs to explain what the player will find and how much is left. Assign the visual work to D plus separate checks of food shapes and readability. Assign the new system-menu illustrations to an installation review. B checks that no tutorial click changes a save. C compares the letter with the supplied text. Coverage and breaker accepted those requirements under Kevin’s delegation.

## Pass A · First visit

Inputs include opening screens, room markers, practice, the old and new greenhouse at 128 wins and the new title shortcut. **96/100.** Begin or Continue gets the red jam label. The smaller Home Screen shortcut sits outside the greenhouse. A gold garden marker locates the active bed. The 25 individual leaf positions on a room packet are readable alongside the count. Each project has its own shorter row. The most important action stays in the same spot when returning.

## Pass B · Breaker

Inputs include qa/browser.txt, qa/solver.txt, qa/site.txt, the portable game and a local HTTP update from 1.0. **97/100.** Each of 320 × 700, 390 × 844, 844 × 390 and 1440 × 960 passed 181 interface states covering 2,345 enabled targets per size with a minimum dimension of 44 CSS pixels. The sweep checks horizontal overflow and size. Long views can scroll vertically. The route test covered all 175 room links, all 35 beds, the bonus ending, all eight lessons and the guide’s forward, backward and dismissal controls at each width. Simulated mouse, touch and keyboard input reached the board. Audio started after input. Deliberately removing the puzzle bank left the recovery message and retry button.

The updated site restored a planted square and the selected seed on the same origin. It also resumed the kitchen at soup, cleared the pending flag at dinner, kept an unfinished replay and reopened the finished garden. Eight malformed backups were refused. The 1.0 board file matches byte for byte. Browser storage on another device or in another app needs a manual backup.

## Pass C · Wording and letter

Inputs include game.js, install.js, the letter image and hint and reward screens. **98/100.** The exact greeting ends in “Mrs Big Dawg!” and the name stays together on a phone. The body keeps lowercase “bloom” and the closing puts Kevin on its own line. The guide distinguishes the website from the downloaded file and gives an existing player a transfer path. Removed the duplicate map action where it returned to the same view.

## Pass D · Art direction

Inputs include the original and revised navigation, room, reward, journal, tray, settings, dinner and letter captures. **96/100.** Early trim crossed the leading letters of long titles as the panel scrolled. A real nine-slice border now keeps content inside, and repeating the edges keeps the corners intact. Uniform green signs made rooms and projects hard to tell apart. Blue seed packets and cocoa project plaques replaced them. A selector error left the first bench green until the next render. The packet marks show remaining work without an extra tap. The board retains its original soil and number contrast.

## Specialist · Food shapes and framing

Inputs include the source sheets, rendered phone and desktop controls and reference photographs. **96/100.** The [baked tags](https://www.hobbycraft.co.uk/ideas/how-to-make-gift-tag-biscuits.html) have a distinct edge and a hole away from the lettering. The [plant markers](https://emandmestudio.com/products/plant-markers-set-of-6-vegetable-and-23791) have a long face and a pointed end. The [seed packet](https://inkwellboutique.ca/products/night-garden-seed-packet) reserves a face for its illustration. The resulting controls protect the point and hole from the label, put the picture to one side of each packet and keep the pocket border clear of the count. The journal uses an orange slice as the draggable part of the timeline.

## Specialist · Type and legibility

Inputs include the two contrast samples, narrow screens and active, disabled and selected controls. **95/100.** The initial biscuit texture left some dark spots under the numerals. Apricot icing raised the estimated minimum in the sampled central area to 5.23 to 1. The primary jam background was darkened, the marker brightened and the packet toned down. The initial Safari imitation had pale gold type on a light toolbar. It was changed to dark ink before recording. These samples estimate background contrast. A few jam highlights and marker details remain below 4.5 to 1. They do not constitute a full accessibility audit.

## Pass E · Cozy return

Inputs include the first five boards, quiet settings, lesson, hint, reveal and reload routes. **96/100.** It starts quietly. The guide is optional and can be reopened. With motion off, the switch and highlighted controls remain visible in their final positions. A wrong turn can be undone. The player can pause after each reward or come back mid-tray.

## Pass F · Puzzle play

Inputs include the rule legends, number growth, wrong moves, lessons and exhaustive solver results. **98/100.** The tray, move rules, difficulty order and solution bank are unchanged. All 275 boards have exactly one solution with no symmetry repeats. All 300 individual rule removals yielded multiple solutions. All eight practice trays left the original draft intact. The four legends remain separate from menu decoration.

## Pass G · Progression

Inputs include the room and project screens, mixed saves, reward tests and finale reloads. **97/100.** The first solve restores a piece. Project leaves count individual solves. A completed biscuit shows a check as well as a sprout. The seven rooms still contain 175 puzzles and the projects 75. The other 25 are secret. The main ending is available after the first 250, without solving secrets. All 250 progress checkpoints offered a next tray and all 275 pass-and-play copies preserved the original. The meal links back to 35 harvests. The art grids, bed and migration logs under qa document the prior release. The underlying greenhouse and meal illustrations were unchanged.

## Specialist · iPhone and iPad

Inputs include [Apple’s iPhone steps](https://support.apple.com/guide/iphone/iphea86e5236/ios), [iPad steps](https://support.apple.com/guide/ipad/ipad8f1f7a29/ipados), the manifest, four icon files, the guide screens and the 28-second recording. **95/100 for the implemented interface and packaging.** Home Screen is a real Safari action. The game illustrates it. The shortcut hides on standalone launch and the guide remains in Settings. The icon has a red door and a sprout, with a square background for system masking. The static build verifies all four PNG dimensions, their opaque color format and the launch path. The video contains 448 frames at 720 × 1280.

Physical installation, exact device-specific menus, actual icon masking, a real backup transfer between Safari and the installed app, and production host cache behavior remain unverified. Tests used Qt WebEngine, a local server and simulated device conditions. The website needs a connection to load. No site was published.
