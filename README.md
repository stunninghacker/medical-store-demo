# Medical Store Public Disclosure Website — Demo Template

A zero-dependency, mobile-first, bilingual (**हिन्दी + English**) static template designed to pitch and onboard retail medical stores and hospital pharmacies on **Cloudflare Pages**.

## What's Inside
- `index.html` — Main single-page portal (Home, Licence & Pharmacist, Stock & Prices, Counter QR Poster)
- `styles.css` — Mobile-first theme with dedicated `@media print` styling for A4/A5 QR counter standees
- `data.js` — **The only file you edit per store** (includes both `retail` and `hospital` demo profiles)
- `app.js` — Live search, filters, bilingual toggle (`हिं+EN` / `हिं` / `EN`), CSV export, and QR standee generator
- `csv_to_stock.py` — Converts a store's weekly WhatsApp CSV into a `data.js` `stock:` array (with basic restricted-keyword warnings)
- `sample_stock.csv` — Template CSV you can share with chemist staff on WhatsApp

## Quick Local Preview
Open `index.html` directly in any browser, or serve locally:
```powershell
cd medical-store-demo
python -m http.server 8080
```
Then visit `http://localhost:8080` (open DevTools mobile view or connect your phone on the same Wi-Fi to demo it on mobile!).

## Sales Demo Tips
- Use the dark bar at the top to switch live between **Retail Store (₹4,999)** and **Hospital Pharmacy (₹9,999)** — Hospital mode reveals **Manufacturer, Generic/Salt, PTR (purchase price), and PTC (sale price)**.
- Click **Hide** on the top bar when showing the customer a clean preview.
- Switch to the **QR Poster** tab and click **Print / Save as PDF** to show them a ready A4/A5 standee.

## Weekly Stock Update Workflow
1. Staff sends CSV matching `sample_stock.csv` on WhatsApp.
2. Run:
   ```powershell
   python csv_to_stock.py store_monday.csv
   ```
3. Check any printed manual review warnings (e.g., restricted/controlled drugs).
4. Paste the generated `stock: [...]` array into `data.js`, update `stockMeta.lastUpdatedHi` / `lastUpdatedEn`, and push to GitHub (Cloudflare Pages auto-deploys in seconds).

## Onboarding a Real Store (Checklist)
- Set `isDemo: false` in `data.js` and remove the `demoBar` div from `index.html` (or set it `hidden`).
- Replace all `DEMO-*` licence numbers, phone, address, and pharmacist photo (with written consent).
- Put the real custom domain/subdomain URL in `demoUrl`.
- Test-scan the printed QR standee on **2–3 different phones** before laminating.
- Deploy to **Cloudflare Pages** (Free tier, automatic HTTPS, fast in India).
