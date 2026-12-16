# Chetan Sharma WebCV implementation report

15 December 2026 · Updated 16 December 2026 · Local review · No publication

## 1. Executive summary

The WebCV now opens with Chetan Sharma’s role as Technical Content Specialist, a concise explanation of his work and direct access to professional examples and the résumé. Nine sections replace eighteen. The four professional summaries describe Chetan’s individual contributions. Personal experiments and interests have their own space.

The site remains static and uses the original GitHub Pages project path. The original 52 files were copied outside the site and verified with SHA-256 before editing. The supplied directory contains no Git metadata. Git could not report a branch, changes, history or remote. No Git repository was initialised and no commit, push or deployment was made.

**Before publishing**, review the résumé’s phone number and embedded Drive links, document permissions and the differences in section 14. Deploying the complete source folder would expose unlinked originals. A separate local preview contains 47 explicitly listed files.

### Follow-up on 16 December 2026

At the owner’s request, the two Shoolini courses now link to their original PDFs. Expanding **My driving and dealership record** in Beyond work reveals the personal record PDF. The framed portrait renders at 80% of its previous width and height, measured at all nine viewport widths. The source photo and location caption are unchanged.

The new links returned the intended PDFs in Chrome. After optional offline saving, the 15 certificates and driving record matched the source hashes and returned correct PDF range responses. All new files are included in the export. The Lighthouse figures and original file sizes in section 8 describe the 15 December revision.

## 2. Issues identified

- Navigation had twelve primary links, a duplicated résumé action and a mobile layout that placed multiple floating elements before the introduction.
- A weighted self-assessment, four-level skill ratings and multiple counters obscured the underlying evidence. Some software ratings contradicted the work described.
- The work section featured independent projects alone. Employment, awards, a career journey, education and FAQs repeated the same material.
- There were internal session links, a detailed visit log, student identifiers, a disabled travel link and inconsistencies between the résumé, page and certificates.
- The portrait alone was over 2 MB. The page used remote fonts, large PNGs, pointer effects and continuous animations.
- The previous worker collected linked local assets indiscriminately. The previous status could claim a saved résumé after a partial failure. Metadata lacked a canonical URL and absolute social image.

## 3. Changes implemented

- Kept the existing page, icon sprite, menu, timeline, independent work, credential filtering, contact details and installation flow. Removed unused modules and selectors tied to the former layout.
- Added summaries of Horizontal Grinding Mills eLearning, automotive product training, Final Inspection work instructions and AI-assisted visual review. Bulk Material Handling appears in recognition because the sources establish a contribution and award without enough detail for a separate case study.
- Replaced ratings with six capability areas and an expandable guide to actual software use. Removed the score model, benchmarks, gauge, level filter and animated counters. Highlights now work as plain HTML.
- Preserved the originally linked CAD, nutrition and storefront projects. Identified this WebCV as an independent, AI-assisted Codex project.
- Added an optional export utility to isolate proposed public assets from preserved sources. It performs no network or Git operations.

## 4. Files modified

| Path | Change |
| --- | --- |
| `index.html` | Reordered and edited content, HTML semantics, icons, links, responsive imagery and metadata |
| `css/style.css` | Refined design variables, component rules, responsive layouts, keyboard focus, print and motion settings |
| `js/script.js` | Menu, active navigation, hash targets, course filtering, copy fallback and year |
| `js/pwa.js` | Install support, offline state, saved document counts and download handling |
| `manifest.webmanifest` | App name and language, retaining launch identity, scope and icons |
| `service-worker.js` | Scoped release, shell install, optional saving, offline fallback and PDF ranges |
| `README.md` | Maintenance, QA, installation and controlled export instructions |
| `assets/fonts/` | Added Inter and Plus Jakarta Sans variable Latin WOFF2 files and their SIL OFL notices |
| `assets/web/` | Added 400 and 800 pixel portrait WebPs, social JPEG and four optimised illustration WebPs |
| `tools/prepare-pages.mjs` | Added optional dependency-free validation and export |
| `IMPLEMENTATION_REPORT.md` | Added this report |

A final comparison against the baseline found changes to only the seven existing source and documentation files listed above. All 45 original asset files, including the résumé, remain byte-identical.

## 5. Content consolidated or relocated

| Current destination | Material retained |
| --- | --- |
| Hero | Identity, role, employer context, education summary, location, work, contact and résumé links |
| Career highlights | Six years of experience, three employers, five client brands and two Kudos Awards |
| Selected work | Professional summaries first, then the three previous projects and the WebCV |
| Professional experience | Job history and career transitions from Suzuki to Strategic Learning Solutions to Metso, displayed newest first |
| Capabilities and tools | Skills, software use, engineering, collaboration and applied AI |
| Education and credentials | Academic status, four featured professional credentials, additional courses, internal training, presentations, awards and nomination |
| About me and working approach | Personal story, working principles, aspirations and relevant FAQ content |
| Beyond work | Driving and dealership record summary, cooking, exercise, reading, travel, riding and driving |
| Contact and résumé | Email, copy action, LinkedIn, GitHub, view and download, offline utilities and secondary social links in the footer |

All 18 prior section fragment IDs still resolve. In particular, `#projects` leads to independent work, `#journey` to the merged timeline, `#faq` to About and `#links` to Contact. The original private-link destinations remain recoverable from the baseline.

## 6. Design system changes

Retained the blue, ink and cool grey colour system, the CS mark, portrait and the original type families. Added teal for recognition and a darker blue for inline links. The desktop portrait uses a subtle drafting grid and fixed corners. The mobile portrait is smaller so the introduction appears early. Section rules, an open timeline, text columns and native disclosures replace repeated panels and decorative animation.

## 7. Accessibility improvements

- One H1, labelled sections, landmarks, a skip link, visible keyboard indicators and descriptive PDF links. Decorative graphics use empty alternatives or hidden SVGs.
- Keyboard focus follows internal links. The mobile menu announces its state, closes on selection, outside focus or Escape, and restores focus on Escape. Browsers without JavaScript get visible navigation and working native disclosures.
- The course filter reports its result count. Copy and offline actions report status. A denied clipboard write selects the email for manual copying.
- Motion is limited to short colour transitions when no reduced-motion preference is set. Layout adapts to text size. Only the active section changes on scroll, with section positions measured when layout changes.
- **Passed** axe-core 4.14.1 checks for WCAG 2.0/2.1 A and AA, 2.2 AA and best practices at 390 and 1440 pixels with disclosures closed or in their default state and with all open. Zero reported violations. The checker marked some contrast determinations incomplete, including text over the decorative grid and short statistics. Manual colour calculations gave 5.52 to 1 for white on primary blue, 5.47 to 1 for teal on white and 5.97 to 1 for body grey on a conservative pale blue background.
- **Passed** browser keyboard sequences for Tab, reverse Tab, Enter, Space, Escape, skip, menu, deep links and filters. Focus screenshots were visually reviewed. Clipboard success and denial were simulated to avoid replacing the system clipboard.
- **Unverified** assistive technology reading order in a live screen reader, physical device operation and full WCAG 2.2 AA conformance. The automated checks cannot establish conformance.

## 8. Performance results

The HTML fell from 120,075 to 46,039 bytes, CSS from 75,050 to 28,073 bytes and the main interaction script from 28,668 to 5,033 bytes. The 2,131,838-byte portrait PNG remains in the source folder. The page selects a 17,336- or 61,654-byte WebP. Below-the-fold illustrations use lazy loading and fixed dimensions. Locally hosted fonts come from Fontsource variable Inter 5.3.2 and Plus Jakarta Sans 5.3.1.

A mobile test found a 0.108 layout shift caused by closing the initial static menu after first paint. The header now chooses the enhanced layout before rendering and restores the static version if script initialisation fails.

Two repeat runs after the fix used Lighthouse 13.8.0 with headless Chrome 159, default mobile simulation and desktop configuration, on the local project path. Each score below was obtained in both final runs.

| Profile | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking time |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Mobile | 100 | 100 | 100 | 100 | 1.06–1.25 s | 0 | 0–59 ms |
| Desktop | 100 | 100 | 100 | 100 | 0.39 s | 0 | 0 ms |

A separate Chrome Event Timing trace of 13 scripted interactions at 390 pixels recorded a longest reported event duration of 32 ms. These are local lab measurements. Actual user INP, LCP and CLS require field data after deployment. The local server did not simulate production compression. Lighthouse flagged possible CSS minification, render blocking and unused rules on the initial desktop view. Rules used at smaller widths, in open disclosures, for focus and in print were retained.

## 9. SEO improvements

The title, description, crawler directives, Open Graph profile, Twitter summary, profile image and ProfilePage with Person JSON-LD use the actual identity and [project URL](https://imchetan06.github.io/Sharche_WebCV_20261201/). Employer, completed diploma institution and existing LinkedIn and GitHub profiles are included. The ongoing BBA is not listed as a completed degree. The originally supplied icons remain in use.

The canonical and structured URL matched, the JSON parsed, there was one H1, and the local social image and manifest paths were verified. No search indexing or live social preview was tested since this version has not been deployed.

## 10. Responsive testing results

Playwright drove Chrome 159 on Windows on a loopback server, including a path matching the Pages subdirectory. The checks examined scroll width, control bounds and overlap, image decoding, navigation targets and focus, open and closed disclosures, all course filters and 200% root text sizing. Edge 160 also passed the page-width check at all nine widths.

| CSS pixels | Menu | Default, expanded and enlarged text |
| --- | --- | --- |
| 320 × 640 | Collapsed | Pass |
| 375 × 812 | Collapsed | Pass |
| 390 × 844 | Collapsed | Pass |
| 430 × 932 | Collapsed | Pass |
| 768 × 1024 | Collapsed | Pass |
| 1024 × 768 | Full | Pass |
| 1280 × 800 | Full | Pass |
| 1440 × 980 | Full | Pass |
| 1920 × 1080 | Full | Pass |

Initial runs exposed uneven small-screen statistics, an enlarged navigation layout and a focus ring touching the next heading. These were corrected and retested. No page overflow, measured control collisions, missing images, normal network errors or uncaught page errors remained in the final responsive run. Root text enlargement and narrow viewport reflow were tested separately. Native browser zoom controls and physical touch were not operated.

The local export passed case-sensitive file checks. The browser found 71 fragment references including SVG uses, no duplicate IDs or missing targets and 37 distinct directly referenced local URLs in its link check. Local certificate requests returned PDF content. Node syntax checks and html-validate passed. The HTML check excluded stylistic void-tag, inline style, raw character and whitespace rules. Navigation and native disclosure checks with JavaScript disabled passed at 390 and 1440 pixels.

**External checks** returned HTTP 200 for the nutrition site, clothing site, personal CAD Drive viewer, GitHub, Instagram and Facebook. The project page titles were inspected. A viewer response does not prove download rights or authorisation to publish a linked document. LinkedIn returned HTTP 999 to the automated request. The original URL agrees with the résumé and remains in place. No forms, email or external messages were submitted.

## 11. PWA testing results

| Test | Result |
| --- | --- |
| Clean Chrome profile | Passed. Manifest parsed without errors, the native installation event fired and the installability check reported no errors. The separate private test context correctly reported the incognito limitation. |
| App installation UI | Passed simulated dismiss, already-installed and unsupported-browser states. iOS and Android user-agent simulations showed the corresponding instructions. No operating-system installation was performed. |
| Fresh storage | Passed. Correct project scope, 27 initial cache entries with no full-resolution originals or certificate bundle. The updated status showed zero of sixteen optional PDFs. |
| Offline navigation and download | Passed. Directory URL, index URL with query and fragment, local images and PDF navigation worked offline. The 270,840-byte résumé download matched the source online and offline. Edge also retrieved the offline résumé. |
| Opt-in documents | Passed. All 15 linked certificates and the driving record, 7,485,674 bytes in total, returned full bodies and correct partial responses offline after saving. A previously unsaved certificate returned an offline message. |
| PDF range handling | Passed 206 responses for closed, open-ended, suffix and end-clamped ranges. Reversed, zero-length suffix and beyond-end requests returned 416. A multipart request received a complete 200 response. |
| Failure and recovery | Passed. A test copy with a deliberately absent résumé reported it unavailable and returned 404. Restoring it and reloading repaired the cache. Reconnecting also refreshed status. Blocking the navigation script restored the static menu. |
| Release update | Passed in an isolated test copy. A changed version activated, refreshed the visible page, removed its previous cache and kept another project and an unrelated cache intact. The updated page reloaded offline. |

The status reports saved copies at the time of the check. Users may need to save optional documents again after an update or storage eviction. External sites and cloud files require an internet connection. Physical device installation, native PDF reader behaviour on every platform and the actual hosted upgrade remain unverified.

## 12. Privacy and confidentiality findings

Reviewed the original 18 images, 21 PDFs, HTML links and local document metadata. The PDFs were rendered for visual inspection, including the image-only record and Outskill certificate. Embedded link destinations were inventoried without pulling private session material.

| Finding | Action and residual exposure |
| --- | --- |
| Internal presentations | Four Drive links were removed. Session names and dates remain. The internal Metso habits course is text only. No proprietary training slides, engineering drawings or invented screenshots were added. |
| Personal activity | The four-page automotive log includes dates, locations, vehicle details and notes referring to other people. The owner requested the original PDF alongside the totals in the expandable record. The workout file link and disabled travel control were removed. |
| University documents | Two Shoolini certificates include a student identifier and QR code. Both PDFs are linked at the owner’s request. |
| Other certificates | Thirteen previously linked course documents remain accessible with their original verification information. Credential IDs are absent from card text. Three previously unlinked Michigan course PDFs remain outside the export. Their course titles and dates appear under the specialization. |
| Résumé | The original two-page document is tagged, declares English and has extractable text. It includes the telephone number, email, location, LinkedIn and three Drive links. Its metadata uses a generic author and has no meaningful title. Repeated link text on page two is ambiguous to screen readers. The PDF is unchanged. |
| Personal CAD and existing profiles | The pre-existing personal CAD link is also in the résumé. Its viewer responded. Detailed ownership and permissions for cloud content need owner confirmation. Secondary social links are retained in the footer. |
| Media and metadata | The reviewed local images showed no EXIF fields. The original visit log has author and title metadata. Public derivatives use smaller files and do not rely on externally hosted fonts. |

**Source exposure remains possible.** The export omits four PDFs, originals, private links, local QA material and the report. It still contains the unchanged résumé. Unlinking a document or excluding it from an export cannot revoke existing public repository URLs, history, external permissions or copies already downloaded. Nothing was deleted from the original asset inventory. No remote permissions or history were changed.

## 13. Remaining issues

- LinkedIn blocked the automated request. A signed-out human check is still appropriate. Online issuer verification services, email delivery and the contents of private Drive files were outside the browser tests.
- Native mobile installation, Safari and Firefox, a full screen-reader walkthrough, full PDF accessibility, real-user Core Web Vitals and live post-deployment behaviour remain unverified.
- No Git status or diff was available in this file copy. Use the saved baseline for comparison or recovery. The local report and preview can be regenerated from the source and test evidence as appropriate.
- Future changes to cached files require a version change in the worker. Application cache storage is under browser control.

## 14. Assumptions and decisions

- The résumé reports six years across three roles. It provides years only, so tenure is not calculated from assumed start months. Metso India Pvt. Ltd. is the employer and Metso Academy is the learning context. Five automotive brands were clients supported at Strategic Learning Solutions.
- The website records two Kudos Awards and four internal sessions. The October 2026 résumé mentions one award and three sessions. The second award is for Bulk Material Handling eLearning and the additional session is Animation and Video. Both were retained from the website. Gold remains a nomination.
- The log records 63 visits at 52 dealerships, with 11 repeat visits, and 53 vehicles driven. The résumé’s 60+ locations and 50+ test drives are broader descriptions. The site uses the log’s totals without describing every drive as a formal test drive or assigning all activity to one employer.
- The original site lists November 2025 for two Shoolini courses. Both documents show 25 November 2026, which takes precedence. The BBA remains in progress. The Outskill scan has no visible issue date, so January 2026 comes from the prior site. The numeric date on the internal habits certificate is ambiguous and July 2025 follows the previous page. The Metso Finland issuer follows its course document.
- The personal CAD count uses the more conservative “100+ parts and assemblies” wording from the projects section. No single certificate count is displayed because the inventory includes programs, component courses and internal learning. PP and SOP trial abbreviations are retained as originally supplied without guessing employer-specific expansions.
- The stated process is Chetan’s general working approach. The project descriptions reflect his own work, and the personal thumbnails are illustrations. No team outcome, client endorsement or performance percentage has been added.

## 15. Items requiring owner approval

1. Confirm whether the unchanged résumé’s phone number and embedded portfolio links should be public. Consider an approved replacement with a descriptive document title and meaningful link labels.
2. Confirm the sharing rights for the CAD portfolio and linked certificates, and check that session titles, employer and client references can remain public. Keep internal session files and the personal workout file withheld unless separately cleared. Review the personal details in the newly linked PDFs before public deployment.
3. Reconcile the second award, fourth session, driving totals, course dates and trial terminology with the next résumé update. Confirm any changes to current study or employment status before publishing.
4. Decide whether any existing public copies need restricted sharing, redaction or removal. The local export alone cannot resolve historical exposure.

## Local evidence and recovery

The review directory is `%LOCALAPPDATA%\WebCV-review-20261215-215106`. The `baseline` folder and `hashes.txt` contain the original 52-file snapshot and its SHA-256 inventory. Compare individual files before restoring anything. The checked `public-preview` folder contains the proposed Pages files. The `evidence` folder contains browser screenshots and Lighthouse reports. These directories are outside the website and should remain local.
