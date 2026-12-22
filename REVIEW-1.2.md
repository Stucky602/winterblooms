# 1.2.0 · Same-chat release review

Read COVERAGE-1.2.md for the initial assignments and qa/Components-1.2.html for the scores, individual screen states, reward changes and four-size control measurements. The earlier REVIEW.md documents 1.1. No outside testers participated. The passing scores apply only to the observed software and assets. Physical iOS behavior is open.

## Evidence

The local server hosted a copy at /gift/. Qt WebEngine used real service workers, HTTP and persistent storage. A controlled server failure tested offline requests, then closing the server and terminating the browser tested a fresh process without any server. A temporary pair of later test editions exercised skipped notes. The version numbers in that test are fixtures only. The release is 1.2.0.

The breaker found an early save lost on abrupt process exit. The new checkpoint passed the same 1.5 second exit. An early offline screenshot showed an empty reward despite a complete cache. The stylesheet and document had different bases. Moving the stylesheet next to the document fixed the nested path, and an automated build check now compares both resolutions. A repeated failed update exposed a stale event listener. It now observes the registration that raised the event. The final run had no page exceptions.

For each of 320 × 700, 390 × 844, 844 × 390 and 1440 × 960, the expanded rendering sweep visited 1,023 states. At each size it measured 22,485 enabled control appearances and recorded 915 disabled ones. These are repeated observations across game states. The puzzle solver verifies each board separately. For speed the visual sweep injects solved positions after checking access to each tray. A separate browser route and the controller suite exercise real moves.

The art comparison uses isolated adjacent stages, excluding decorative trim around the test page. The 175 crop transitions all changed their own bed or harvest shelf. All 100 project and discovery transitions differed as well. Pixel measurements confirm visible differences and location. They do not judge realism. See PLANTS.md, REVIEW-1.0.md and REVIEW.md for the unchanged illustrations, gardening references and interface research. The gameplay comparison remains the one recorded in CHECKPOINT.md.

## Sources and limits

[WebKit storage policy](https://webkit.org/blog/14403/updates-to-storage-policy/) covers eviction and persistence. [The worker lifecycle](https://web.dev/articles/service-worker-lifecycle) and [MDN on skipWaiting](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerGlobalScope/skipWaiting) inform the staged update and takeover. [WebKit’s Home Screen notes](https://webkit.org/blog/14787/webkit-features-in-safari-17-2/) informed the separate first-run instructions. Checks of the game’s own geometry, copy, generated files and saves use the local artifacts directly. No external search is needed to measure those properties.

A passing local update test does not establish production CDN behavior, Home Screen icon masking, actual iOS suspension timing or data retention under device pressure. No publication was made.
