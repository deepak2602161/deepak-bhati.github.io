# Academic Personal Website — Deepak Bhati

A plain HTML + CSS template for an academic personal website. No build step, no Jekyll, no dependencies: edit the files, push, done.

## File Structure

```
index.html              About + news + selected publications
publications.html       Full publication list, grouped by year
talks.html              Talks and posters
teaching.html           Teaching experience and service
projects.html           Code, datasets, tools (card grid)
cv.html                 Short CV; links to your PDF
assets/css/style.css    All styling. Colors and fonts are tokens at the top.
assets/js/main.js       Light/dark toggle (the only JavaScript on the site)
assets/img/profile.svg  Placeholder — replace with your photo
assets/cv.pdf           Your CV PDF
```

## Deploying to GitHub Pages

1. Create a repository named **`USERNAME.github.io`** (replace `USERNAME` with your GitHub username).
   This name is what gives you `https://USERNAME.github.io` — any other name lands the
   site at `https://USERNAME.github.io/repo-name/` instead.

2. Copy these files into the repo root (`index.html` must be at the top level) and push:

   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git branch -M main
   git remote add origin https://github.com/USERNAME/USERNAME.github.io.git
   git push -u origin main
   ```

3. On GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`. First build takes a minute or two.

4. **Custom domain** (optional): add a file named `CNAME` containing just `yourdomain.com`,
   then point a CNAME DNS record at `USERNAME.github.io`.

To preview locally, open `index.html` in a browser, or run `python3 -m http.server`
in this folder and visit `http://localhost:8000`.

## Updating Your Information

### Quick Content Edits

For updating content without changing the layout, simply edit the HTML files directly:

- **index.html** — About section, news items, selected publications
- **publications.html** — Full publication list (copy the `.pub` template to add entries)
- **talks.html** — Talks and posters (use the `.entry` template)
- **teaching.html** — Teaching assistant roles and service
- **projects.html** — Project cards
- **cv.html** — Education, experience, awards, skills

### Replacing Your Photo

Replace `assets/img/profile.svg` with `profile.jpg` (600×600 px or larger). Then update the `<img>` tag in the sidebar on each page:

```html
<img class="avatar" src="assets/img/profile.jpg" alt="Your Name">
```

Alternatively, you can keep the SVG and edit it in a text editor.

### Your CV

Place your CV PDF at `assets/cv.pdf`. The sidebar and CV page already link to it.

### Sidebar and Navigation Changes

If you change the sidebar (name, email, affiliation, links) or navigation, regenerate all pages to keep them in sync:

```bash
python3 build_pages.py
```

Alternatively, use `sed` for bulk replacements:
```bash
# macOS
sed -i '' 's/deepak.bhati@cispa.de/newemail@domain.com/g' *.html

# Linux
sed -i 's/deepak.bhati@cispa.de/newemail@domain.com/g' *.html
```

## Customizing the Look

Open `assets/css/style.css`. The first 30 lines define every color, font and dimension:

| Token | What it controls |
|---|---|
| `--accent` | Links, highlights, active nav pill (currently `#1c6e6a`, teal) |
| `--bg` / `--text` | Page background and body text |
| `--border` | Borders, dividers, background accents |
| `--font-serif` | Headings and paper titles (Newsreader) |
| `--font-sans` | Body text and UI (Inter) |
| `--sidebar-w` | Sidebar width (280px) |
| `--gap` | Major spacing unit (64px) |
| `--maxw` | Max content width (1180px) |

Dark theme tokens are defined twice on purpose — once under `@media (prefers-color-scheme: dark)` so the site follows the visitor's system setting, and once under `[data-theme="dark"]` so the toggle button can override it. If you change a color, change it in both places for full control.

To drop the Google Fonts dependency entirely, delete the three `<link>` tags for fonts in each page's `<head>`; the fallback stacks (Georgia / system sans) are already in the CSS.

## Notes

- **No tracking**: No cookies, no analytics, no trackers. If you want stats, consider [GoatCounter](https://www.goatcounter.com/) or [Plausible](https://plausible.io/), which are privacy-respecting and add just one script tag.
- **Responsive**: The site is fully responsive; the sidebar stacks above the content below 900px.
- **Print-friendly**: The CV page prints cleanly with nav and sidebar hidden.
- **Accessibility**: Keep the heading order, keep alt text on your photo, and don't lower the contrast of `--text-muted` much further.

## Maintenance

After deployment, make regular edits by pushing new commits to the same `main` branch. The site will rebuild automatically within a minute or two.

For significant structural changes or to change how the sidebar appears on all pages, use `build_pages.py` to regenerate the sub-pages, then push.

---

**Built with ❤️ for academics. Happy hosting!**
