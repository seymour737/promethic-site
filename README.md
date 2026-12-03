# promethic.co.za

The Promethic website. Plain HTML, CSS and JavaScript with no build step, hosted on GitHub Pages.

## What's in here

| Path | What it is |
| --- | --- |
| `index.html` | The whole site, one page: home, Apps, Client work, About, Contact |
| `404.html` | Shown by GitHub Pages for any address that doesn't exist |
| `css/styles.css` | All styles. Brand colours, type sizes and spacing are at the top |
| `js/main.js` | Small extras: the copy-email button, icon and screenshot placeholders, the footer year. The site works without it |
| `fonts/` | Space Grotesk 600 and Inter 400, self-hosted (Open Font Licence files included) |
| `assets/apps/` | App icons. **You add these** (names in that folder's README) |
| `assets/work/` | Client screenshots. **You add these** (names in that folder's README) |
| `assets/brand/` | Wordmark, Orbit mark and the link-preview image for WhatsApp and social media |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Browser tab and home-screen icons (the Orbit mark) |
| `CNAME` | Tells GitHub Pages to serve the site at promethic.co.za |
| `.nojekyll` | Tells GitHub Pages to serve the files as they are |

## Icons and screenshots

- App icons: `assets/apps/`, square PNG, 192 × 192 px, file names listed in `assets/apps/README.md`.
- Client screenshots: `assets/work/`, JPG, 1600 × 1000 px, file names listed in `assets/work/README.md`.

Anything missing shows a placeholder (the app's initials, or the client's name), so you can push now and add images later.

## Publish on GitHub Pages

1. Create a repository on GitHub (for example `promethic-site`), then from this folder:

   ```sh
   git init
   git add .
   git commit -m "Promethic site"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/promethic-site.git
   git push -u origin main
   ```

2. On GitHub: **Settings → Pages → Build and deployment**. Source: **Deploy from a branch**. Branch: **main**, folder **/ (root)**. Save.
3. Same page, **Custom domain**: type `promethic.co.za` and save. (The `CNAME` file already says this.)
4. At GoDaddy, open the DNS records for promethic.co.za:
   - Change the `A` record for `@` (it probably says "Parked") to `185.199.108.153`, then add three more `A` records for `@`: `185.199.109.153`, `185.199.110.153`, `185.199.111.153`.
   - Optional, for IPv6: four `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`.
   - Change the `CNAME` record for `www` to `YOUR-USERNAME.github.io` (no repository name).
   - **Leave the MX and TXT records from ImprovMX alone.** They are what make cwenga@promethic.co.za work.
5. Back in **Settings → Pages**, wait for the DNS check to pass, then tick **Enforce HTTPS**. It can take up to 24 hours to become available.
6. Recommended: verify the domain under your GitHub profile's **Settings → Pages**, so nobody else can point it at their own repository.

## Preview on your computer

From this folder run `python3 -m http.server 8000` and open http://localhost:8000. A local server shows the site exactly as GitHub Pages will; double-clicking `index.html` can skip the fonts.

## Common edits

- **Add an app:** in `index.html`, copy one `<li class="app">` block, then change the name, line, Play Store link, icon file name and `data-initials`.
- **Add a Grade 12 subject:** copy one `<li>` inside `<ul class="tiles">`.
- **Add a client:** copy one `<article class="case">` block.
- **Thama Thama goes live:** replace its `<p class="case-status">Not live yet</p>` with the link line shown in the comment just above it.
- **Colours and sizes:** the variables at the top of `css/styles.css`.

## Built to be fast and accessible

- About 50 KB on first load before images (HTML, CSS, JS and two font files); images load only as you scroll to them.
- Works without JavaScript. Respects "reduce motion": the spark animation on the home screen is switched off for people who ask for less motion.
- Keyboard focus is visible everywhere, all text passes WCAG AA contrast, and every Play Store link says which app it opens for screen-reader users.
