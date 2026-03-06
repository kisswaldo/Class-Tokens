# Deploy Roomeo to DreamHost

This app is a static site (HTML, CSS, JS). Deploy by building locally and uploading the **contents** of the `dist` folder to your DreamHost web directory.

---

## 1. Build

From the project root:

```bash
npm install
npm run build
```

This creates a **`dist`** folder at the project root with `index.html`, `assets/`, and any files from `src/public/` (e.g. `.htaccess`).

---

## 2. Upload to DreamHost

- **Option A — File Manager**  
  - Log in at [panel.dreamhost.com](https://panel.dreamhost.com) → **Files** → **File Manager** (or use [files.dreamhost.com](https://files.dreamhost.com)).  
  - Open the **web directory** for your domain (e.g. `myroomeo.com` or `username/myroomeo.com`). DreamHost may use a folder like `yourdomain.com` under your user, not always `public_html`.  
  - Upload the **contents** of `dist` (not the `dist` folder itself):  
    - `index.html` in the root of the web directory  
    - the whole `assets` folder  
    - `.htaccess` if present  

- **Option B — SFTP (FileZilla, Cyberduck, etc.)**  
  - Connect with your DreamHost SFTP username/password.  
  - Go to the domain’s web folder.  
  - Upload the same **contents** of `dist` into that folder.

---

## 3. Point the domain

In the DreamHost panel, make sure the domain (e.g. **myroomeo.com**) is set to **“Web hosting”** and that its **web directory** is the folder where you uploaded the files.

---

## 4. Check

Open **https://myroomeo.com** (or your domain). You should see the Roomeo “Website Is Coming Soon” page.

---

## Notes

- **Base URL:** The build uses base `/`, so it works at the domain root (e.g. `myroomeo.com/`).
- **`.htaccess`:** Included for future client-side routing; optional for the current single-page app.
- **Updates:** After changing the app, run `npm run build` again and re-upload the new `dist` contents (overwrite existing files).
