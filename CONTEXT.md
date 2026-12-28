# Sobha Bengaluru Website: Project Brief

> Last updated: 28 December 2026. Use this file to resume work in a new conversation. It is not published on the site.

## Overview

- **Site:** `sobhaofficial.co.in`, a main Sobha page plus one page per project
- **Marketed by:** Propterra Advisors, authorised marketing partner (agent RERA `PRM/KA/RERA/1251/309/AG/260428/007167`)
- **Stack:** plain HTML, CSS and JS. No build step.
- **Repo:** `/Users/mypc/Documents/sobha-hoskote-landing`

| Page | Address | Status on 28 Dec 2026 |
|------|---------|-----------------------|
| Main page | `/` | Lists and compares all 11 projects; upcoming launches, downloads, older RERA registrations |
| Sobha One World, Hoskote | `/sobha-one-world/` | Now selling, indicative prices from Rs 1.09 Cr |
| Sobha ParqCity, Hennur Road | `/sobha-parqcity/` | RERA approved 9 Dec 2026, from Rs 2 Cr per sobha.com (no size stated) |
| Sobha Aurelia (Sobha Mullur) | `/sobha-aurelia/` | RERA approved 22 Dec 2026, no confirmed launch date or price |
| Sobha Neopolis, Panathur | `/sobha-neopolis/` | Under construction, from Rs 4 Cr |
| Sobha Townpark, Electronic City | `/sobha-townpark/` | Under construction, from Rs 1.8 Cr |
| Sobha Ayana, Panathur | `/sobha-ayana/` | Under construction, from Rs 2.3 Cr |
| Sobha Infinia, Koramangala | `/sobha-infinia/` | Under construction, from Rs 4.3 Cr |
| Sobha Magnus, Bannerghatta Road | `/sobha-magnus/` | Under construction, price on request |
| Sobha Altair, Sarjapur Road | `/sobha-altair/` | Under construction, launch band Rs 2.5 to 4.5 Cr |
| Chartered Birdsong, Rajanukunte | `/chartered-birdsong/` | Plots, price on request |
| Sacred Grove by the Lake, Chikka Tirupathi | `/sacred-grove/` | Plots, Rs 75 lakh to 2.1 Cr |

Sources for the eight newer pages: Sobha brochures and plans, sobha.com, Sobha's Q2 FY27 investor presentation and Karnataka RERA, checked 28 Dec 2026. Scope is Bengaluru projects under construction or pre-launch, not completed ones. Sobha has not named its 8 forthcoming Bangalore projects, so the site does not either. Internal notes (indicative per sq. ft. prices, concept deck, draft Sacred Grove plan, availability list) are not published.

## Publishing

- Work on `dev`, merge to `main`, push both. A push to `main` publishes to Firebase (project `sobha-hoskote-landing`) through GitHub Actions in about a minute.
- The Netlify project with the same name is an old copy from May 2026. The domain does not use it.
- When `script.js`, `chatbot.js`, `cursor.js` or `style.css` changes (they are cached for a year), raise the `?v=` number in all 12 pages and `404.html`.
- Images are cached for 30 days, so give a changed picture a new filename.
- `firebase.json` holds the redirects (`/sobha-mullur`, `/sobha-hoskote`), caching, search blocking for the PDFs, and files kept off the site.

## Owner's Decisions

- No popups on any page, only the chat. It opens by itself after 5 seconds, once per session on each page.
- **All floor plans stay behind the chat form.** Show only the blurred previews. Never link the PDFs or add them to the sitemap.
- **Master plans are open** on every project page that has one, because they help rankings.
- The One World brochure stays behind the form.
- The logo at the top left of every page goes to the main page.
- Buttons and the navigation bar are pill shaped. On mouse devices the pointer is replaced by a gold dot with a fine trailing ring on every page (`cursor.js`).
- The main page uses the original Sobha logo with the partner badge. Project pages open with a full-picture hero (`images/<slug>-hero.webp`).
- Keep pages fast: one Google tag script, fonts loaded without blocking, lazy pictures below the first screen.
- Sobha has approved the use of its logo and images. Keep the "Artist's impression" labels.

## Key Files

| File | Purpose |
|------|---------|
| `index.html`, `*/index.html` | The 12 pages, each with its own text, FAQ and structured data |
| `script.js` | Forms, tracking, project list, and chat topics and answers (`CHATS`) |
| `chatbot.js` | Shared chat widget. Do not edit it |
| `style.css` | All styles |
| `images/` | Project pictures, master plans, location maps, blurred floor plan previews |
| `downloads/` | Brochures, floor plans and master plans for the eight newer pages. Master plans are linked openly; the rest come after the chat form. The form is a gate, not security: a file address can still be typed in |
| `SOBHA_OneWorld_Merged.pdf`, `SOBHA_ParqCity_Floor_Plans.pdf`, `SOBHA OneWorld Main Brochure.pdf` | Downloads given after the chat form |
| `sitemap.xml`, `llms.txt`, `robots.txt` | Search and AI files |
| 32-character `.txt` file | IndexNow key for Bing. Keep it |
| `Master Plan.png`, `Tentative Floor plans.pdf` | Old files, no longer linked. The PDF is also kept off the site |

## Leads

- Forms: `#heroLeadForm`, `#ctaLeadForm` and the chat. All post to the Apps Script address in `SCRIPT_URL` (`script.js`).
- The script saves to the Google Sheet, emails the lead and sends it to the CRM. The live version is 8 (28 Dec 2026, added the eight newer project names). The script is the container-bound "Untitled project" in the mayank@propterraadvisors.in account. Its copy is `PROPTERRA_CRM/appscripts/sobha-world-city-hoskote.gs`.
- The CRM key is in the script's Script Properties (`CRM_TOKEN`). Never put it in code.
- `PROJECTS` in `script.js` must match `PROJECTS` in the Apps Script. A new project or a new chat request type needs a script update.
- Buttons: `data-chat="<intent>"` opens that chat topic, empty opens the topic list, and `data-config` passes the home type.
- Chat leads have form `chat`, plus Asked for, Planning to buy and Consent (sheet columns I to K). They have no email address.
- Tests must not send real leads, because each one also counts as an ad conversion.

## Tracking

| Tag | ID |
|-----|----|
| GA4 | `G-QX01307QV4` |
| Google Ads | `AW-18033548473`, conversion label `Z4jJCJTeo6EcELm5iJdD` |
| Search Console | `google2a9aad1626ef5ad7` |

`trackLead()` sends the GA4 `generate_lead` event and the Google Ads conversion for every lead.

## Facts and Sources

- When a fact changes, update the visible text, FAQ, structured data, chat answers, `llms.txt`, the "Updated" date and `sitemap.xml` together. FAQ text and structured data must match exactly.
- **One World:** sobha.com, Sobha's brochure, floor plan and master plan PDFs, and the Karnataka RERA register. 48 acres 15.32 guntas, 14 wings, 3,484 homes, six phases. The 300-acre figure is not in Sobha's material, so it appears only as "reported".
- One World sales figures come from Sobha's October 2026 investor call and will date quickly.
- **ParqCity:** sobha.com and its PDFs. 49 acres 15 guntas, 19 wings, 3,107 homes, four phases, 1 to 4 BHK (769 to 2,898 sq. ft. saleable).
- **Aurelia:** RERA numbers, wings and dates are from the RERA register. Land, home count and sizes are from property portals and marked approximate.
- Saleable and carpet areas are different. Keep them in separate columns.
- ParqCity and Aurelia distances were measured on OpenStreetMap; One World's are from the brochure. Keep the OpenStreetMap credit on the maps.
- Metro status was checked on 28 December 2026.
- Property portals disagree on launch dates and prices. Do not copy from them.

## Waiting On

- Aurelia: official pictures, launch date, price list, exact site location. The hero shows Sobha's earlier concept, so keep its caption.
- ParqCity: price for each home size.

## Search Submissions

- 28 December 2026: all four pages sent to Google (Search Console, Request Indexing) and Bing (IndexNow). All four were already indexed by Google. Repeat only after a real content change.
