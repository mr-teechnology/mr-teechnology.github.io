# Step-by-Step GitHub Pages Deployment Guide

All four projects (the personal portfolio and all three e-commerce storefronts) are 100% static HTML/CSS/JS websites using relative asset paths and can be hosted free on GitHub Pages without purchasing hosting.

## Step 1: Publish Each Storefront Independently

Repeat these steps for each folder inside `projects/` (`cosmetics-store`, `technology-store`, and `perfume-store`):

1. Sign in to GitHub and create a new **Public** repository:
   - Cosmetics Store: e.g., `mrteechnology-cosmetics-store`
   - Computer & Gaming Store: e.g., `mrteechnology-tech-store`
   - Luxury Perfume Store: e.g., `mrteechnology-perfume-store`
2. Initialize Git inside the respective `projects/<store-folder>/` directory and push so `index.html` sits at the repository root:
   ```bash
   cd projects/cosmetics-store
   git init
   git add .
   git commit -m "Initial static storefront deployment"
   git branch -M main
   git remote add origin https://github.com/<YOUR-USERNAME>/mrteechnology-cosmetics-store.git
   git push -u origin main
   ```
3. In the GitHub repository, go to **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select **Branch: `main`** and **Folder: `/ (root)`**, then click **Save**.
5. Wait 1–2 minutes and copy the live URL:
   `https://<YOUR-USERNAME>.github.io/<REPO-NAME>/`

## Step 2: Configure Live URLs Inside the Portfolio

Open `js/app.js` in the portfolio root and update the configuration block at the top of the file:

```javascript
const WEB_PROJECT_URLS = {
  cosmetics: "https://<YOUR-USERNAME>.github.io/mrteechnology-cosmetics-store/",
  technology: "https://<YOUR-USERNAME>.github.io/mrteechnology-tech-store/",
  perfume: "https://<YOUR-USERNAME>.github.io/mrteechnology-perfume-store/"
};

const GITHUB_PROFILE_URL = "https://github.com/<YOUR-USERNAME>";
```

Save `js/app.js`. Every "Visit Live Website" / "مشاهده وب‌سایت" button on the project cards, clickable web project cards, and modal buttons will automatically point to your live HTTPS URLs.

## Step 3: Publish the Personal Portfolio

1. Create a public GitHub repository:
   - Either `<YOUR-USERNAME>.github.io` (serves at `https://<YOUR-USERNAME>.github.io/`)
   - Or `ariya-portfolio` (serves at `https://<YOUR-USERNAME>.github.io/ariya-portfolio/`)
2. Push the portfolio files (`index.html`, `css/`, `js/`, `assets/`, `README.md`, `TEST-REPORT.md`, `DEPLOYMENT-GUIDE.md`). You do not need to duplicate the `projects/` folder inside the portfolio repo once the three independent storefront repos are live (though keeping it does not break anything).
3. Go to **Settings → Pages**, select `main` and `/ (root)`, and click **Save**.

## Step 4: Verify All Four Live Websites

1. Open all four live HTTPS URLs in an incognito browser window with Developer Tools (`F12`) open.
2. Check the **Network** and **Console** tabs to confirm zero HTTP 404 errors and zero console errors.
3. On the portfolio:
   - Switch between English (LTR) and Persian (RTL) and verify all 6 project cards, buttons, and modals translate properly.
   - Click each **Visit Live Website / مشاهده وب‌سایت** button and confirm the live storefront opens in a new tab (`target="_blank"`).
   - Verify CV PDF downloads and certificate lightbox previews.
