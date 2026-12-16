# Rozhin Ahmadi: personal site

This is a static site for GitHub Pages. It is served from the `main` branch at [https://rozhinahmadi.github.io](https://rozhinahmadi.github.io). There is no build step. An empty `.nojekyll` file is in the repo root so GitHub Pages will not run Jekyll.

This guide is for whoever maintains the site (Amir, or the agent Steve). Content comes from Wife's Hunter. Its source of truth is the two current resumes in the Google Drive folder "Rozhin Resume Versions" (Building Energy Modeller and Air Quality Specialist). The latest brief is the website handoff linked from the "Rozhin Resume Workshop" page in Notion.

## Preview locally

From the repo root:

```bash
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/). Root-relative links (`/css/styles.css`, `/js/nav.js`) need that local server. Opening `index.html` as a file will not load the menu.

## Publish

After this pull request is merged to `main`, turn on GitHub Pages if it is not already on: Settings → Pages → Deploy from a branch → `main` → `/ (root)`.

## Where things live

| File | What it is |
| --- | --- |
| `index.html` | The home page, in this order: hero, impact numbers, what I do, projects, publications, teaching, experience, skills, education and awards, leadership, about, resume, contact |
| `portfolio.html` | Image portfolio, sorted into Building energy, Air quality and Life cycle assessment, with filters and an image viewer (`js/gallery.js`). The home-page banner links here |
| `assets/img/portfolio/` | Web versions of the figures: `name-800` and `name-1600`, each as `.webp` and `.jpg`, under 300 KB |
| `case-studies/vancouver-university-campus.html` | Campus building: HVAC and envelope ranking |
| `case-studies/future-climate-resilience.html` | Future-climate study: 2040s to 2060s HVAC runs for that same building |
| `case-studies/oil-tank-pool-fire.html` | Oil tank pool fire: AERMOD exposure and evacuation zone |
| `case-studies/teaching-building-lca.html` | Building LCA teaching at SFU (SEE 465) and the other TA courses |
| `css/styles.css` | All styling. Colors and fonts are in `:root` at the top |
| `js/nav.js` | The only copy of the menu. Do not paste the menu into HTML files |
| `js/footer.js` | The only copy of the footer (email, LinkedIn, both resumes) |
| `js/main.js` | Mobile menu and the current-section highlight |
| `assets/resume/Rozhin-Ahmadi-Resume-Building-Energy.pdf` | Resume: Building Energy |
| `assets/resume/Rozhin-Ahmadi-Resume-Air-Quality.pdf` | Resume: Air Quality |
| `assets/resume/Rozhin-Ahmadi-Resume.pdf` | Old address, kept so earlier links still work. Same file as the Building Energy resume |
| `assets/img/` | Photos and figures |
| `sitemap.xml` | Pages search engines should see |

`nav.js` and `footer.js` are plain scripts with no `async` and no `defer`. Leave them that way. They write the menu and footer while the page loads.

## Edit text

Most sentences are in `index.html`. The project pages repeat the same facts in more depth. Every number, date and title must match the two resumes exactly (12,600 m², 25 HVAC systems, 15 envelope cases, four case studies, EN 15978 modules A to D). Project pages describe what was modelled and compared. They do not state numeric findings until Rozhin provides numbers that can be public.

Publications: three journal manuscripts always carry the "To be published" badge. Never add a journal, volume, DOI, co-author or date until Rozhin provides it. Paper titles stay exactly as written, including US spelling inside titles.

The future-climate work is described as 2040s to 2060s. One manuscript title says "to the 2080s"; Rozhin is confirming the horizon. Change the site and both resumes together.

## Resume

There are two downloads: Building Energy and Air Quality. Links to them are in the hero, the Resume section of `index.html` and the footer (`js/footer.js`). To update one, export the Word file from Drive to PDF and replace the file in `assets/resume/` under the same name. Also copy the Building Energy PDF over `Rozhin-Ahmadi-Resume.pdf`. Check that each PDF has no phone number.

The contact email is in `index.html` (contact section) and `js/footer.js`. `@` is written as `&#64;` so the link still works in a browser and the raw HTML is a bit less obvious to scrapers. If the address changes, update both the `href` and the visible text in both files.

## Change colors and type

Open `css/styles.css` and edit the variables in `:root`.

| Variable | Role |
| --- | --- |
| `--paper` | Page background |
| `--paper-raised` | Cards |
| `--ink` | Body text |
| `--ink-soft` | Secondary text |
| `--line` | Borders |
| `--sage` | Tools strip and About band |
| `--forest` | Nav, hero, and contact |
| `--forest-deep` | Footer |
| `--cream` / `--cream-dim` | Text on the dark bands |
| `--teal` / `--teal-deep` | Links and small labels |
| `--clay` | The short warm rule and the menu mark |
| `--ph-bg` / `--ph-ink` | The tan highlight on anything still unknown |
| `--font-serif` | Name and headings (Fraunces) |
| `--font-sans` | Body (Source Sans 3) |
| `--font-mono` | Small labels (DM Mono) |

Font files are in `assets/fonts/`. Their licenses are the `OFL-*.txt` files beside them.

## Add a case study

1. Copy `case-studies/teaching-building-lca.html` to a new file, for example `case-studies/your-project.html`.
2. Replace the title, the description, and the canonical URL.
3. Add a card in `index.html` inside the case-studies section (`id="work"`), next to the existing cards.
4. Add the new URL to `sitemap.xml`.

## Profile photo

The hero photo is `assets/img/profile.jpg` (600×800, a 3:4 crop). The tag is in `index.html` around line 89, with alt text “Rozhin Ahmadi”. Replace that file to change the picture. Delete the `<figure class="hero-photo">` block to remove the photo.

## Rules for every page

- No phone number anywhere on the site. It stays inside the resume PDFs only if Rozhin wants it there.
- Never name the industry partner or the campus building. Use "a Vancouver university campus building" and "an industry partner" or "a Vancouver post-secondary institution".
- Her title is "Building Energy Modeller" (she may switch to "Building Performance Specialist"). Never "Engineer" as a title, and do not claim EIT, P.Eng. or LEED. If a credential line is added, the only wording is "Pursuing EIT registration with EGBC." "Sustainable Energy Engineering" as the degree name is fine.
- Do not claim tools she has not used. One Click LCA may appear only as "carry over to tools such as One Click LCA", never in a tools list.
- Plain language, no em dashes, Canadian spelling (modelling, neighbourhood), except inside paper titles.
- No references on the site.

## Adding images

Rozhin uploads originals to `assets/AERMOD Assets/`, `assets/ATHENA/` and `assets/building Assets/`. The pages never link to those large files. For each image you want to show, make an 800 px and a 1600 px version in `assets/img/portfolio/` as WebP and JPEG (under 300 KB each), then add a `<figure class="gallery-item">` to the right group in `portfolio.html`. Every image must pass the confidentiality checklist in the handoff first.

Held back on purpose:
- `assets/building Assets/M3_IES_model_with_context.png` shows the campus building in its street context, which could identify the partner's building.
- `assets/AERMOD Assets/Dispersion modeling of particulate matter ... Arctic area of Canada2.jpg` looks like a graphic from someone else's published paper.

Both originals are still in this public repository, so anyone can open them on GitHub. Delete them if they should not be public.

## Waiting on Rozhin

Still wanted: photos (headshot, CSME 2026 talk, SEEGRAD, GSA), Athena input and EPD screenshots, sample lab manual pages (with the instructor's OK), short screen recordings, future-climate charts, and raw numbers if charts should be redrawn in the site style.

Open items: final title; a shorter LinkedIn URL; whether the part-time math teacher role (2016 to 2024) goes back on the site (removed for now because it is on neither resume); the future-climate horizon (2060s or 2080s); journal names for the three manuscripts; the Big Brothers role title and start date.
