# Chetan Sharma | Technical Content Specialist

A static, single-page portfolio for GitHub Pages. The site runs directly from HTML, CSS and JavaScript. All fonts, icons and display images are local. There are no runtime packages or build requirements.

**Keep the source folder private until you have reviewed the documents.** It retains originals that are deliberately absent from the page. Publishing the source tree would expose those files by URL. See [the implementation report](IMPLEMENTATION_REPORT.md) for the privacy review.

## Local development

Open `index.html` to read the content. To exercise installation, caching and downloads, use a loopback server from this folder.

```powershell
python -m http.server 8000 --bind 127.0.0.1
```

Visit [the local site](http://127.0.0.1:8000/). Use HTTPS on other devices. During development, select **Bypass for network** in DevTools under Application → Service Workers, or unregister only this site's worker and clear its cache. A normal reload may still show the installed release.

## Where to edit

| File | Purpose |
| --- | --- |
| `index.html` | Visible content, legacy fragment targets, SVG symbols, metadata and ProfilePage JSON-LD |
| `css/style.css` | Colour and type variables, layout, responsive rules, focus states, reduced motion and print |
| `js/script.js` | Mobile menu, active section, fragment focus, course filters and copy email |
| `js/pwa.js` | Installation help, offline state, opt-in PDF saving and résumé downloads |
| `manifest.webmanifest` | App identity, icons and relative scope |
| `service-worker.js` | Release cache, approved asset paths, offline responses and PDF byte ranges |
| `tools/prepare-pages.mjs` | Optional local link check and file selection for a Pages export |

The nine sections in reading order use `#home`, `#highlights`, `#work`, `#experience`, `#expertise`, `#education`, `#about`, `#beyond` and `#contact`. The six primary links determine which section is highlighted as you scroll. The other sections sit under the preceding link. Keep legacy IDs such as `#dashboard`, `#projects`, `#journey`, `#skills`, `#certifications`, `#tools` and `#links` on the corresponding content.

## Updating content

- **Professional work.** Copy a `details.case` inside `.cases`. Give it a unique, short ID. Keep the employer, subject and project title in the summary. State who needed what, your contribution, the specific output and any documented recognition. Identify team work separately. When evidence is limited, add a short contribution under the relevant job instead. Publish samples only after checking permissions, internal references, personal data and metadata.
- **Independent projects.** Add a `.project` inside `.projects`. Identify independent and AI-assisted work accurately. Test external destinations signed out. Use only approved illustrations and label actual samples accurately.
- **Experience and highlights.** Keep `.timeline__item` entries newest first. Check company names, designations, dates and recognition against source records. Distinguish automotive client brands from employers. Edit the visible `.stats` text directly. Years of experience are a verified snapshot and do not automatically increment. Check the hero, structured data and footer update date when a role changes.
- **Education and credentials.** Keep completed study, ongoing study, course certificates, internal training, presentations and nominations distinct. Feature four to six relevant items. Put additional courses in `#cert-grid` with a matching `data-category` of `design`, `business` or `people`. If adding a category, add its filter button. A public PDF needs a `.cert__link` with a descriptive accessible name, a matching case-sensitive file and an entry in the export list. Existing issuer verification links remain inside the original PDFs. Review documents for identifiers before publishing. The two linked Shoolini PDFs show a student identifier. The expandable driving record in Beyond work links to a personal log with dates, locations and notes.
- **Contact.** Update the email link text and its `mailto:` target together. The copy button reads the link text. Update LinkedIn in both visible locations and JSON-LD. Replace `assets/resume.pdf` only with an approved public version and update its visible size. Check its phone number, embedded links, tags, title and reading order.

## Managing assets

Keep original artwork under `assets/profile/` and `assets/Thumbnails/`. The site serves compressed copies in `assets/web/`. Portraits are 400 and 800 pixels wide at a 2:3 source ratio. The 600 × 600 JPEG is for social previews. Supply intrinsic image sizes, use meaningful alternative text for informative images and an empty alt attribute for repeated or decorative graphics. Keep the portrait eager and load images farther down the page lazily.

The Latin variable fonts in `assets/fonts/` come from Fontsource. Preserve both OFL notices. The original app icons and company and issuer logos remain in their existing folders. Preserve filename case and URL-encode spaces in links. Avoid leading slashes for local resources.

## Installation and updates

The **Install app** utility appears under Contact and résumé when supported. In Android Chrome, use the browser menu and choose Install or Add to Home screen. In iPhone or iPad Safari, use Share → Add to Home Screen. Enable Open as Web App if offered.

1. Open the site online. Wait for the status under Contact and résumé to confirm the portfolio and résumé are saved. Chrome may suppress its prompt in private browsing.
2. Choose **Save certificates and driving record offline** to cache all 15 linked certificates and the driving record. Check the saved count. External links, cloud documents and online verification services require a connection. Device storage can be cleared or evicted.
3. For **every release**, change the version suffix in `CACHE_NAME` in `service-worker.js`. Add new required files to `CORE_FILES` as needed. Keep large PDFs out of that list. The service worker caches the shell first, then the page requests the résumé and small local images. Update `isImage` or the certificate path if you change directories or formats.
4. Keep the worker beside `index.html`. The versioned cache prefix includes the full registration scope. A replacement worker installs the new shell before removing old versions for this scope. Existing controlled pages reload on replacement. Optional PDFs must be saved again after an update.

## Local verification and GitHub Pages

Node.js is optional for these checks. The export utility uses only the Node standard library.

```powershell
node --check js/script.js
node --check js/pwa.js
node --check service-worker.js
node tools/prepare-pages.mjs --check
node tools/prepare-pages.mjs "../webcv-public-preview"
```

The last command creates a **new** folder outside the source tree. Choose an unused name. The tool checks local references, filename case and duplicate IDs, and copies only listed files. It refuses to overwrite an existing folder. It cannot assess publication rights or PDF contents. Update the list whenever public assets change. Serve the new folder locally and review it before publication.

- Check the menu, sticky offsets, résumé and all disclosures at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 CSS pixels. Test keyboard-only navigation, Escape, reverse Tab, 200% text, reduced motion and disabled scripts.
- In a fresh browser profile, check the manifest, scope, network panel and console. Reload offline, follow a fragment, download the résumé and open a saved certificate. Test a new release under the same path. Review Lighthouse and axe results alongside a manual keyboard and screen-reader check.
- For the current project, the canonical base is [the GitHub Pages project URL](https://imchetan06.github.io/Sharche_WebCV_20261201/). Update the canonical, Open Graph, Twitter image and JSON-LD URLs together if it changes. Keep manifest ID, start URL and scope relative.
- Once authorised, use only the reviewed export contents as the Pages artifact. Do not publish a parent folder that includes originals, reports or backups. A public source repository and its history can expose files independently of Pages. Review any existing public copies separately.

No local check or export command commits, pushes or deploys files.
