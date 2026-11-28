# Shivalik Hydro Pvt. Ltd. — Website

Reference website built from the Shivalik Hydro Company Profile 2026 and the in-house manufacturing profile. 6 pages, responsive, with logo-based styling, photo banners, partner logos and an equipment image grid.

## Live deployment (GitHub Pages)

1. Create a **public** GitHub repository, e.g. `shivalik-hydro-website`.
2. Upload the **contents of this folder** to the repository root — `index.html` must be at the root (not inside a `V4` subfolder).
3. Repository **Settings → Pages**:
   - Source: **Deploy from a branch**
   - Branch: `main`, folder: `/ (root)` → **Save**
4. After ~1–2 min the site is live at:
   ```
   https://YOUR_USERNAME.github.io/shivalik-hydro-website/
   ```

## Embed in Google Sites

1. Open your Google Site → **Edit** → **Insert → Embed**.
2. Paste the live GitHub Pages URL above.
3. Set width **100%** and height **1400–1800 px**.
4. **Publish** → sharing: *Anyone on the internet can view*.

## Replacing images later

- Project photos: `assets/images/projects/`
- Equipment photos: `assets/images/equipment/` — paths and captions are listed in
  `assets/images/equipment/manifest.json`. Overwrite a file at the same path to swap it;
  no HTML edits needed. Untouched originals are in `assets/images/equipment/original/`.
- Partner logos: `assets/images/partners/`
- Photo banners: `assets/images/banners/`
- Company logo: `assets/images/shpl-logo.png`

## Contact form

The enquiry form is a demo (shows a "Message Sent" animation). To receive real
enquiries, connect it to Formspree, EmailJS or your own backend so messages reach
`headoffice@shivalikhydro.in`.
