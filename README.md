# Ariya Alizadeh — Professional Portfolio & E-Commerce Web Projects

Bilingual (English LTR / Persian RTL) static developer portfolio preserving the original dark obsidian and silver metallic design system, audited for factual accuracy, and integrated with three independently deployable static e-commerce front-end projects.

## Directory Structure

```text
Ariya-Professional-Portfolio/
├── index.html                      # Main bilingual portfolio (EN / FA)
├── css/
│   └── style.css                   # Preserved monochrome silver & obsidian design system
├── js/
│   └── app.js                      # Centralized URL config, i18n, modals & canvas effects
├── assets/
│   ├── img/                        # Profile photo, certificates, IoT project images
│   ├── frames/                     # 96 scroll-driven 3D background animation frames
│   ├── projects/                   # 1280x800 (16:10) storefront preview images
│   │   ├── project-cosmetics.jpg
│   │   ├── project-technology.jpg
│   │   └── project-perfume.jpg
│   ├── docs/                       # Technical project case study & proposal PDFs
│   ├── Ariya-Alizadeh-CV.pdf
│   └── Ariya-Alizadeh-CV-FA.pdf
├── projects/
│   ├── cosmetics-store/            # mr.teechnology — Beauty & Cosmetics Store (11 pages)
│   ├── technology-store/           # mr.teechnology — Computer & Gaming Store (19 pages)
│   └── perfume-store/              # mr.teechnology — Luxury Perfume Store (7 pages)
├── README.md
├── TEST-REPORT.md
└── DEPLOYMENT-GUIDE.md
```

## Included Web Development Projects

1. **mr.teechnology — Beauty & Cosmetics Store** (`projects/cosmetics-store/`): Static HTML5, CSS3, and Vanilla JavaScript cosmetics storefront featuring product collections, category navigation, interactive cart, wishlist, demo checkout, and local account pages.
2. **mr.teechnology — Computer & Gaming Store** (`projects/technology-store/`): Static HTML5, CSS3, and JavaScript hardware & gaming storefront featuring 19 pages, live search with Persian/Arabic text normalization, multi-criteria filtering, slide-out cart drawer, wishlist, and demo order tracking.
3. **mr.teechnology — Luxury Perfume Store** (`projects/perfume-store/`): Static HTML5, CSS3, and Vanilla JavaScript luxury fragrance storefront featuring interactive fragrance pyramids, brand/scent/budget filtering, detailed fragrance pages, and local cart/account views.

## Running Locally

From inside `Ariya-Professional-Portfolio/`, run any static HTTP server:

```bash
python3 -m http.server 8000
```

Then open:
- Portfolio: `http://localhost:8000/`
- Cosmetics Store: `http://localhost:8000/projects/cosmetics-store/`
- Computer & Gaming Store: `http://localhost:8000/projects/technology-store/`
- Luxury Perfume Store: `http://localhost:8000/projects/perfume-store/`

## Known Limitations

- All three e-commerce storefronts are static front-end demonstrations using browser storage (`localStorage` / `sessionStorage`). They do not include server-side authentication, databases, or real bank payment gateways.
- Live deployment URLs in `js/app.js` (`WEB_PROJECT_URLS` and `GITHUB_PROFILE_URL`) are intentionally left as documented placeholders until published to GitHub Pages; local relative paths (`projects/.../index.html`) act as automatic local fallbacks.
- The two existing CV PDFs (`assets/Ariya-Alizadeh-CV.pdf` and `assets/Ariya-Alizadeh-CV-FA.pdf`) and the header placeholder in `assets/docs/esp32-energy-monitoring-case-study.pdf` were preserved untouched and should be regenerated separately to remove outdated summary statistics (`9+`, `8+`, `4.9/5`).
