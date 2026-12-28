# Sobha Hoskote Landing Page — Session Context

> Last updated: 2026-12-23  
> Use this file to resume work in a new conversation.

---

## Project Overview

- **Site**: `sobhaofficial.co.in`
- **Project**: Sobha One World Hoskote — pre-launch luxury township landing page
- **Marketed by**: Propterra Advisors
- **Stack**: Static HTML + CSS + JS (no npm, no bundler, no framework)
- **Repo path**: `/Users/mypc/Documents/sobha-hoskote-landing`

---

## How It Is Published

- Hosting is **Firebase** (project `sobha-hoskote-landing`). A push to `main` publishes automatically through GitHub Actions.
- The Netlify project with the same name is an old copy from May 2026 and is not used by the domain.
- Work on `dev`, then merge to `main`.

## Projects on the Site (added 23 Dec 2026)

| Project | Page | Notes |
|---------|------|-------|
| Main Sobha page | `/` | Lists the three projects; its forms ask which project |
| Sobha One World | `/sobha-one-world/` | Was the homepage until 23 Dec 2026 |
| Sobha ParqCity | `/sobha-parqcity/` | Land, homes, dates and RERA numbers from sobha.com |
| Sobha Aurelia (earlier "Sobha Mullur") | `/sobha-aurelia/` | RERA numbers, wings and dates from the Karnataka RERA portal |

- Sizes, nearby distances, and Aurelia land and home count come from broker sites. Replace them with Sobha's own figures when available.
- ParqCity starts at Rs 2 Cr per sobha.com; Aurelia is "on request". Aurelia has no confirmed launch date.
- Every form sends a `project` value. The names in `PROJECTS` in `script.js` must match `PROJECTS` in the Apps Script (`PROPTERRA_CRM/appscripts/sobha-world-city-hoskote.gs`).
- The live Apps Script keeps the CRM key in its code; the saved copy reads it from Script Properties. Do not paste the saved copy over the live one without setting that property first.
- When `script.js` or `style.css` changes, update the `?v=` number in all four pages.

---

## Completed Work (on `dev` branch)

### 1. Google Search Console Verification
- Added HTML tag method in `index.html` `<head>`:
  ```html
  <meta name="google-site-verification" content="google2a9aad1626ef5ad7">
  ```
- In GSC, switch verification method to **"HTML tag"** (not HTML file method).

### 2. GA4 Tag Installation (`G-QX01307QV4`)
- Placed as the **first element** inside `<head>`:
  ```html
  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-QX01307QV4"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', 'G-QX01307QV4');
  </script>
  ```

### 3. Google Ads Tag (`AW-18033548473`)
- Separate script block **after** GA4 block — no duplicate `dataLayer`/`gtag` declarations:
  ```html
  <!-- Google Ads tag -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=AW-18033548473"></script>
  <script>
    gtag('js', new Date());
    gtag('config', 'AW-18033548473');
  </script>
  ```

### 4. `generate_lead` Event Fix (`script.js`)
- `showSuccess()` function fires gtag events **before** `container.innerHTML` replacement (DOM mutation was blocking the event in some browsers):
  ```js
  function showSuccess(container) {
      if (typeof gtag === 'function') {
          gtag('event', 'generate_lead', { 'send_to': 'G-QX01307QV4' });
          gtag('event', 'conversion', { 'send_to': 'AW-18033548473/Z4jJCJTeo6EcELm5iJdD' });
      }
      container.innerHTML =
          '<div class="form-success">' +
          '  <div class="success-icon">&#10003;</div>' +
          '  <h4>Thank You!</h4>' +
          '  <p>Our property consultant will reach out to you shortly.</p>' +
          '</div>';
  }
  ```

### 5. Hero Form Success State — White Text Fix (`style.css`)
- `.form-success` base styles use `var(--navy)` and `var(--text-muted)` — fine on light backgrounds.
- Hero card has a dark semi-transparent background, so text was invisible.
- Added scoped override after `.form-success p` block (~line 1294):
  ```css
  /* Hero form card has a dark background — override success text to white */
  .hero-form-card .form-success h4 {
      color: #ffffff;
  }
  .hero-form-card .form-success p {
      color: rgba(255, 255, 255, 0.8);
  }
  ```

### 6. Brand Name Rename (`index.html`)
- Changed all instances of **"World City"** / **"WORLD CITY"** → **"One World"** / **"ONE WORLD"**
- Covers: navbar logo, footer heading, page title, meta tags, OG/Twitter tags, JSON-LD structured data, all body copy.

---

## Key Files

| File | Purpose |
|------|---------|
| `index.html` | Main HTML — all content, meta tags, structured data |
| `style.css` | All styles — ~1300+ lines |
| `script.js` | All JS — chat settings and answers, forms, GA tracking, hamburger nav, scroll reveal |
| `Master Plan.png` | Older master plan, no longer linked. The page shows `images/sobha-one-world-master-plan.webp` |
| `Google map pin.png` | Location map image |
| `sitemap.xml` | XML sitemap for SEO |
| `favicon.png` | Site favicon |

---

## Lead Forms

| Form ID | Location | Success Container |
|---------|----------|-------------------|
| `#heroLeadForm` | Hero section card | `.hero-form-card` |
| `#ctaLeadForm` | CTA section | `.cta-form-container` |

- All forms POST to Google Apps Script: `SCRIPT_URL` in `script.js`
- All forms trigger `generate_lead` (GA4) + conversion (Google Ads) on success

---

## Tracking IDs

| Tag | ID |
|-----|----|
| GA4 | `G-QX01307QV4` |
| Google Ads | `AW-18033548473` |
| Conversion label | `Z4jJCJTeo6EcELm5iJdD` |
| GSC verification | `google2a9aad1626ef5ad7` |

---

## Facts and Search (28 Dec 2026)

- One World facts come from sobha.com, Sobha's brochure and floor-plan PDFs, and the Karnataka RERA register: 48 acres 15.32 guntas, 14 wings, 3,484 homes, six RERA phases. Sobha's own material does not state 300 acres, so it appears only as "reported".
- Sizes sold as 740, 1,070 sq. ft. and so on are **saleable** area. Carpet area is in its own column.
- When facts change, update the visible text, the FAQ, the JSON-LD block, `llms.txt`, the "Updated" date and `sitemap.xml` together.
- The 32-character `.txt` file is the IndexNow key for Bing. Keep it.
- `firebase.json` holds the redirects (`/sobha-mullur`, `/sobha-hoskote`) and image caching.
- ParqCity has 1, 2, 3 and 4 BHK homes (sobha.com says so, and the floor plans show the 769 sq. ft. 1 BHK). Sobha's price is "Starting from INR 2 Cr.*" with no size stated.
- Pictures are in `images/`. One World art is from Sobha's brochure; ParqCity art, plans and master plan are from sobha.com. Keep the "Artist's impression" labels. All floor plans stay behind the chat form (owner's decision, 28 Dec 2026): show only blurred previews, never link the PDFs, and keep them out of the sitemap. Master plans are open on both pages (owner's decision).
- Location maps are drawn from OpenStreetMap data; keep the credit on them. The Aurelia map shows the Mullur area only, because Sobha has not published the exact site.
- One World sales figures come from Sobha's October 2026 investor call and will date quickly. Metro status was checked on 28 December 2026.
- Images are cached for 30 days: give a changed picture a new filename.
- ParqCity hero is Sobha's own banner. The Aurelia hero shows the earlier Mullur/Biopolis concept, so keep its caption until official art is available.
- Main page logo is `logo-bengaluru.svg` (three towers, one per project, beside Sobha's unaltered wordmark). Main page hero uses `card-*.webp`.
- Hero images are real `<img>` tags with alt text, so search engines can read them. Do not move them back into CSS.

## Chat (25 Dec 2026)

- No other popups on any page, by the owner's decision. The chat opens by itself after 5 seconds, once per session on each page (`autoOpenMs: 5000`). It waits while a visitor is filling a form and stays closed after an enquiry.
- `chatbot.js` is the shared widget; do not edit it. Topics, answers and settings are in `CHATS` in `script.js`. Update them when facts change.
- `data-chat="<intent>"` on a button opens that topic; empty opens the topic list. `data-config` passes the home type.
- Chat leads are saved with form `chat`, plus Asked for, Planning to buy and Consent (sheet columns I to K). They have no email address.
