# Deploy `https://kethiboinasunil.github.io/` (Free Forever)

Your website files are pre-configured for **`https://kethiboinasunil.github.io/`** (canonical URL, Open Graph tags, `Person` JSON-LD schema, `robots.txt`, `sitemap.xml`, and `.github/workflows/pages.yml`).

> The `CNAME` file has been removed so your free `kethiboinasunil.github.io` URL works directly without redirecting to an unregistered custom domain.

---

## Step 1: Create the GitHub Repository
1. Sign in to GitHub as **`Kethiboinasunil`** (or make sure the repo name matches `<your-username>.github.io`).
2. Open https://github.com/new
3. Set **Repository name** to: `Kethiboinasunil.github.io`
4. Set visibility to **Public** and leave *"Add a README"* unchecked.
5. Click **Create repository**.

## Step 2: Push This Folder to GitHub
Run these commands in PowerShell:

```powershell
cd c:\Users\sunil\Desktop\I\sunil-kethiboina-resume
git init
git branch -M main
git add .
git commit -m "Launch kethiboinasunil.github.io"
git remote add origin https://github.com/Kethiboinasunil/Kethiboinasunil.github.io.git
git push -u origin main
```

## Step 3: Enable GitHub Pages
1. Open your repo → **Settings** → **Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions** (the included `.github/workflows/pages.yml` deploys automatically on every push to `main`).
3. Wait ~1 minute — your live website will be at:
   **`https://kethiboinasunil.github.io/`**

---

## Updating Later
- Edit `data.js` (or customize with the website's Edit button and export), then run:
  ```powershell
  git add .
  git commit -m "Update resume"
  git push
  ```
- GitHub Actions will automatically redeploy within ~30 seconds.
