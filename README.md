# wangshucai.com

Personal academic homepage, served by GitHub Pages at <https://wangshucai.com>.

Plain static HTML/CSS/JS — no build step, no Jekyll.

## Structure

```
index.html               # all page content (edit this)
404.html                 # custom not-found page
assets/css/style.css     # styles; colours are CSS variables at the top of the file
assets/js/main.js        # mobile nav, "show more" news, back-to-top, active nav link
assets/img/profile.jpg   # profile photo (square)
assets/img/pubs/         # paper teaser images (~2:1, e.g. 640x320)
assets/img/favicon.svg   # site icon
files/                   # CV.pdf, paper PDFs, slides, ...
CNAME                    # custom domain for GitHub Pages
.nojekyll                # tell GitHub Pages to serve files as-is
```

## Editing

Everything lives in `index.html`; placeholders are written as `[like this]`.

- **Photo**: replace `assets/img/profile.jpg` (square).
- **News**: newest first. Only the first `data-visible="6"` items are shown; the rest fold behind "Show more".
- **Publications**: copy a `<div class="pub"> ... </div>` block.
  - Wrap your own name in `<span class="me">Wangshu Cai</span>`.
  - Venue badge colour: default = conference (blue), add `badge-journal` (green) or `badge-preprint` (grey).
  - `<span class="pub-highlight">Oral</span>` for Oral / Spotlight / Best Paper.
- **Sections**: to drop a section (e.g. Teaching), delete its `<section>` and the matching link in `<nav>`.
- **Colours**: edit the variables in `:root` at the top of `assets/css/style.css`.

## Local preview

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deployment (GitHub Pages + custom domain)

1. Create a **public** repo named `wscai.github.io` and push this folder to its `main` branch.
2. Repo → Settings → Pages → *Build and deployment*: Source = **Deploy from a branch**, Branch = `main` / `/ (root)`.
3. Settings → Pages → *Custom domain*: `wangshucai.com` (already in the `CNAME` file).
4. At the domain registrar, add DNS records:

   | Type  | Host  | Value                       |
   |-------|-------|-----------------------------|
   | A     | `@`   | `185.199.108.153`           |
   | A     | `@`   | `185.199.109.153`           |
   | A     | `@`   | `185.199.110.153`           |
   | A     | `@`   | `185.199.111.153`           |
   | AAAA  | `@`   | `2606:50c0:8000::153`       |
   | AAAA  | `@`   | `2606:50c0:8001::153`       |
   | AAAA  | `@`   | `2606:50c0:8002::153`       |
   | AAAA  | `@`   | `2606:50c0:8003::153`       |
   | CNAME | `www` | `wscai.github.io` |

   Remove any conflicting `@` / `www` records (e.g. the registrar's parking page).
5. Once DNS has propagated and the certificate is issued, tick **Enforce HTTPS** in Settings → Pages.
6. Recommended: GitHub → *your profile* Settings → Pages → **Add a verified domain** (TXT record) to prevent domain takeover.

Check DNS with `dig wangshucai.com +noall +answer` and `dig www.wangshucai.com +noall +answer`.
