# Updating Winter of Blooms

## Apply the 1.4.0 to 1.4.6 patch

Use one ZIP. Each contains only changed or new files and keeps their relative paths.

- With the full repository, merge Repo-Changes into its root, alongside package.json. The patch includes the source, tools and changed dist files. If Git ignores dist, build it with npm test before publishing that folder. If you serve the repository root directly, the root worker supports that layout too.
- With the website files alone, merge Web-Changes into the old website root, alongside index.html. Keep v1.1.0, v1.3.0, v1.4.0 and every unchanged file. Never replace the entire site with the small patch alone. A host that replaces the entire deployment needs the merged directory.

Keep the existing HTTPS address, path and origin. Deploy the merged folder as one release. If files must go up individually, publish the new scripts and stylesheet first, then the entry file, then sw.js last. Include the updated app.webmanifest from the same patch. Make sure the hosting provider serves sw.js as JavaScript with revalidation or no-store and never rewrites it as an HTML fallback. Preserve file bytes. Disable automatic HTML injection, minification and line-ending conversion for runtime files. Compression in transit is fine. Check that the old asset folder still exists.

## First visit on each phone

Use Safari to add the website to the Home Screen. Open that icon once while connected. Wait for “Ready offline” on the title. Allow space for about 38 MB of game data per edition and temporary space while updating. An installation can retain two editions. To test on the device, leave the game, switch to airplane mode with Wi-Fi off, relaunch, play and then reconnect.

The previous 1.1.0 game had no updater. Anyone still inside that version needs to reopen the site or reload it while connected once to acquire this release. If they have played in Safari, export a copy under Settings before switching to the icon and import it there if needed.

## Future releases

1. Set a higher numeric x.y.z in package.json and the version meta tag in index.html. Add a matching first entry in changes.js with short, player-facing notes. Retain older entries. Never reuse a published version. Release corrections under a higher number.
2. Run npm test with Node 22 or newer. This checks the puzzles, builds the two service workers and verifies the published dependency lists. Use npm run build only for a separate single-file copy.
3. Publish the updated site to the same address. Keep all shared version folders, including v1.1.0, v1.3.0 and v1.4.0. The generated workers only change for a changed edition, file graph, template or notes. The stable service worker URL must stay reachable. If the host caches the entry or worker, invalidate them for the release.
4. Open Settings → Game updates on a connected test device. Confirm the new release, then test an offline launch again.

An open game checks on launch, return to the foreground, reconnection and every 60 seconds while visible. A fully verified update takes over and presents all changes since the previously loaded version. There is no dismiss option. The player chooses Restart. A game relaunched directly into an already installed release shows Continue instead. Unfinished ordinary trays persist. A shared copy or practice tray starts over. If saving fails, the update screen offers an export before restart.

A disconnected or suspended phone cannot be forced to contact the website. If the download breaks, the previous working edition stays available. This game has no server-side tracking, so there is no fleet-wide confirmation. Clearing website data, deleting the app or device storage pressure can remove local files and progress. Keep occasional Settings → Save a copy backups. Open the icon online again to restore missing offline files.

## Verification

The release review, drawing plan, building reference and component explorer in qa are private and contain spoilers. Run npm run review to generate disposable review pages. For the expanded sweep open _layout.html?components in an isolated browser profile. Inspect window.winterAudit for the per-control dimensions and console output for errors. The layout sweep sets up test states. The solver and independent controller checks exercise legal play.
