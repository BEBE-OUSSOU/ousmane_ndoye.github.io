# Ousmane Ndoye: engineering portfolio

Static site (HTML, CSS, vanilla JS). No build step and no dependencies, so it runs on GitHub Pages as is.

```
index.html               page structure
assets/css/styles.css    all styles (design tokens at the top)
assets/js/data.js        ALL content: projects, links, awards, publications, contact
assets/js/main.js        rendering, project filters, mobile menu, hero attitude indicator
assets/img/favicon.svg
.nojekyll                tells GitHub Pages to serve files as they are
```

## Add your links

Open `assets/js/data.js` and search for `TODO`. Every link slot is marked.

- A link left as `""` is **hidden** on the site, so unfinished slots never show as broken buttons.
- `private: true` on a project shows "Private repository" until you add a `code` URL.
- To add a project, copy an object in `projects` and set `categories` to any of `"uav"`, `"embedded"`, `"ai"`.
- To add your CV, put the PDF in `assets/` and set the CV `href`, for example `"assets/Ousmane-Ndoye-CV.pdf"`.

## Preview locally

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

## Deploy to GitHub Pages

**Option A: your main address (`https://bebe-oussou.github.io`)**

1. Create a public repository named exactly `BEBE-OUSSOU.github.io`.
2. Upload the contents of this folder (not the folder itself) to the repository root.
3. Settings → Pages → Source: *Deploy from a branch* → Branch `main`, folder `/ (root)` → Save.
4. Wait a minute, then open `https://bebe-oussou.github.io`.

**Option B: a project page (`https://bebe-oussou.github.io/portfolio`)**

Same steps in any public repository, for example `portfolio`. All paths in the site are relative, so it works under a sub-path without changes.

Command line version:

```bash
cd portfolio
git init -b main
git add .
git commit -m "Portfolio site"
git remote add origin https://github.com/BEBE-OUSSOU/BEBE-OUSSOU.github.io.git
git push -u origin main
```

## Performance notes

- One CSS file, two small deferred scripts, no frameworks.
- Fonts (Saira Semi Condensed and IBM Plex Sans) load from Google Fonts with `display=swap`; system fonts show until they arrive.
- The hero animation pauses when it is off-screen or the tab is hidden, and is replaced by a still frame for visitors who set *reduce motion*.
