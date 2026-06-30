# Deploying the GenZ Blog (Static Site)

This folder is ready to deploy as-is — no build step needed, it's plain HTML/CSS/JS.
Already included for you:
- `404.html` and `.nojekyll` → GitHub Pages
- `_redirects` and `netlify.toml` → Netlify
(Vercel and Cloudflare Pages need nothing extra — they serve static folders natively.)

Pick whichever platform you prefer below.

---

## Option A — Netlify (fastest, true drag-and-drop)

1. Go to https://app.netlify.com/drop
2. Drag the entire `genz-blog` folder onto the page
3. Done — you get a live URL like `random-name-123.netlify.app` in about 10 seconds
4. Optional: click **Site settings → Change site name** to get a nicer subdomain, or **Domain settings → Add custom domain** if you own one

No account is strictly required for the very first drop, but create a free Netlify account if you want to keep editing/redeploying this site later (drag a new folder over anytime to update it).

---

## Option B — GitHub Pages (best if you want version control / free forever / edit via git)

1. Create a new GitHub repository (e.g. `genz-blog`) — public, no README/license needed
2. Upload all files in this folder to the repo root:
   - Easiest: on the repo page, click **Add file → Upload files**, drag in everything from `genz-blog/` (including the hidden `.nojekyll` — GitHub's uploader does pick it up, but if it silently skips it, use `git` instead, see note below)
   - Or via git:
     ```
     git init
     git add .
     git commit -m "Initial site"
     git branch -M main
     git remote add origin https://github.com/YOUR_USERNAME/genz-blog.git
     git push -u origin main
     ```
3. In the repo: **Settings → Pages**
4. Under "Build and deployment" → Source: **Deploy from a branch**
5. Branch: **main**, folder: **/ (root)** → **Save**
6. Wait ~1 minute, then your site is live at:
   `https://YOUR_USERNAME.github.io/genz-blog/`

Note: with this URL, your site lives in a subfolder (`/genz-blog/`), so technically the link checking I did still works because all internal links in this build are relative (`href="index.html"`, not `href="/index.html"`) — they'll resolve correctly regardless of subfolder depth. If you want the cleaner root-level URL `YOUR_USERNAME.github.io` instead, name the repository exactly `YOUR_USERNAME.github.io` and it'll publish at the root automatically.

---

## Option C — Vercel

1. Go to https://vercel.com/new
2. Either drag-and-drop the folder, or connect a GitHub repo (push it there first per Option B steps 1-2) and import it
3. Framework preset: choose **Other** (it's static HTML, not a framework)
4. Deploy — live in under a minute at `your-project.vercel.app`

---

## Option D — Cloudflare Pages

1. Go to https://dash.cloudflare.com → **Workers & Pages → Create → Pages → Upload assets**
2. Drag in the folder
3. Deploy — live at `your-project.pages.dev`

---

## After deploying — quick checklist

- Click through nav links (Home, About, Blog, Portfolio, Contact) to confirm they all resolve on the live URL
- Test the dark/light toggle (top right) — should persist on reload
- Test the search icon overlay and mobile hamburger menu at a narrow browser width
- If you add a custom domain later, all the redirect/404 configs above already account for it — no changes needed

## Updating the site later
Just edit the HTML/CSS files locally and re-deploy:
- **Netlify drop**: drag the updated folder over again
- **GitHub Pages**: `git add . && git commit -m "update" && git push` — auto-redeploys in ~1 min
- **Vercel/Cloudflare**: push to the connected repo, or re-drag if using upload mode
