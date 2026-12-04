# NAMMA GYM BODY TRANSFORM — Website Project

**Location:** Kengeri Satellite Town, Bengaluru, Karnataka, India  
**Phone:** `+91 98809 20403` *(Verify exact phone number, street address, and operating hours with the owner before launch)*  
**Current Milestone:** Stage 1 (Image Inventory & Design System) + Stage 2 (Homepage Demo)

---

## Stage 1: Image Inventory

All 5 photographs provided by the client were inspected and organized inside `assets/images/` while preserving their original WebP format and natural aspect ratios:

| Original Filename | Project Filename | Dimensions & Ratio | What It Shows | Assigned Homepage Section | Recommended Crop / CSS Fit |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `media_1796362975799_1949b0cb.webp` | `hero-main-floor.webp` | `1024 × 768` (4:3 Landscape) | Wide sunlit main gym floor, squat/bench racks, battle rope, mirrors with blue LED strip, green turf monkey-bar rig, and elevated cardio deck in back. | **Homepage Hero** | `object-fit: cover; object-position: center 45%;` with directional dark scrim for text readability |
| `media_1796362975806_55bad5c2.webp` | `facility-mezzanine-overview.webp` | `765 × 1020` (3:4 Portrait) | Elevated view from the mezzanine cardio deck (spin bike handles & treadmills) overlooking heavy punching bags, turf rig, tire, and strength floor below. | **About Preview** | `aspect-ratio: 3 / 4; object-fit: cover;` — preserves full vertical mezzanine-to-floor perspective |
| `media_1796362975776_ea1530c8.webp` | `facility-turf-functional.webp` | `1024 × 768` (4:3 Landscape) | Fenced green artificial turf zone with tractor tire, ab roller, functional rig, and `"Body Transform — WORK FOR IT"` wall mural in background. | **Facilities Showcase (Card 1)** | `aspect-ratio: 4 / 3; object-fit: cover;` |
| `media_1796362975762_1703f05b.webp` | `facility-strength-machines.webp` | `574 × 1020` (9:16 Portrait) | Strength & machine bay under linear warm LED truss lighting: cable pulley towers, plate-loaded yellow machine, weight plate trees, and barbell rack. | **Facilities Showcase (Card 2)** | `aspect-ratio: 3 / 4` or `4 / 5` on desktop; `object-fit: cover; object-position: center 60%;` so equipment remains centered |
| `media_1796362975782_01999839.webp` | `facility-cardio-zone.webp` | `1024 × 576` (16:9 Landscape) | Cardio & conditioning zone featuring commercial treadmills, elliptical cross-trainers, red indoor spin bikes, stationary bike, and tractor tire. | **Facilities Showcase (Card 3)** | `aspect-ratio: 16 / 9; object-fit: cover;` |

### Missing Real Asset Categories (Placeholders Used)
Per project authenticity rules, no stock photos or fabricated content are used for missing categories:
1. **Trainer Photographs & Profiles** — Needed for Stage 3 (`about.html`).
2. **Member Transformation Photos (Before/After + Written Consent)** — Needed for Transformation Preview & Stage 3 (`transformations.html`).
3. **Approved Member Photos / Verified Reviews** — Needed for Community & Testimonials.
4. **Official Gym Logo & Instagram Handle** — Currently using a clean geometric SVG placeholder (`assets/logo/logo-mark.svg`) and unlinked Instagram slot until confirmed by the owner.

---

## Stage 1: Visual Design System

### Colour Palette
- **Primary Background:** `#090909` (`--bg-primary`)
- **Secondary Background:** `#151515` (`--bg-secondary`)
- **Card Background:** `#1C1C1C` (`--bg-card`)
- **Primary Accent:** `#FF6B00` (`--accent-primary`) | Hover: `#FF852D` (`--accent-hover`)
- **Primary Text:** `#FFFFFF` (`--text-primary`)
- **Secondary Text:** `#B5B5B5` (`--text-secondary`)
- **Subtle Borders:** `rgba(255, 255, 255, 0.08)` (`--border-subtle`)

### Typography
- **Display / Headings:** `'Bebas Neue', sans-serif` — Bold, tight uppercase athletic headlines (`letter-spacing: 0.03em`).
- **Body / UI:** `'Inter', sans-serif` — Clean, legible UI copy, form labels, and metadata.

### Design Principles
- Sharp architectural edges (`2px–4px` border radius) instead of bubbly rounded cards.
- High-contrast text with dark cinematic overlays on photography.
- Responsive mobile-first Bootstrap 5 grid paired with custom CSS layout utilities.
- Backend-ready form architecture with client-side validation and WhatsApp fallback.

---

## Folder Structure (Current Stage 2)

```text
NAMMA-GYM/
├── index.html          # Stage 2: Complete Homepage
├── css/
│   └── style.css       # Design system tokens, typography, layout & responsive styles
├── js/
│   └── script.js       # Navbar behaviour, smooth scroll, scroll reveal, form validation & WhatsApp builder
├── assets/
│   ├── images/         # 5 inspected WebP gym photographs
│   └── logo/
│       └── logo-mark.svg
└── README.md
```

---

## How to Run and Preview Locally

Because this is currently a static frontend project (HTML5, CSS3, Bootstrap 5 CDN, Vanilla JS), you can preview it immediately in two ways:

1. **VS Code Live Server (Recommended for beginners):**
   - Open the `NAMMA-GYM` folder in VS Code.
   - Install/use the **Live Server** extension and click **Go Live** on `index.html`.
2. **Python Built-in Local Server:**
   ```bash
   cd NAMMA-GYM
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your browser.
