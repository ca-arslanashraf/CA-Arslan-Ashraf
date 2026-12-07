# Arslan Ashraf — Portfolio Website

A static website (plain HTML, CSS, JavaScript + Three.js from a CDN). No build step. It works on free GitHub Pages.

## Folder map
- `index.html` — page structure
- `css/style.css` — design (colours are at the top of the file)
- `js/main.js` — behaviour (you rarely need to touch this)
- `data/site-data.js` — **all your content**: certificates, skills, projects, articles, form ID
- `assets/arslan-photo.jpg` — your photo (keep this exact name; same as your current site)
- `assets/Arslan-Ashraf-CV.pdf` — your CV (keep this exact name)
- `assets/certificates/{academic,icap,professional,courses,other}/` — certificate files

## Run locally
Double-click `index.html`. For a closer match to the live site, install Python and run `python -m http.server 8000` in this folder, then open http://localhost:8000.

## Replace photo / CV
Copy your files into `assets/` using exactly the names above, replacing the old ones. Square photos (at least 600×600, under 300 KB) look best.

## Add a certificate
1. Put the PDF/JPG/PNG in the right folder, e.g. `assets/certificates/icap/caf-result.pdf`.
2. Open `data/site-data.js`, copy a block in `certificates`, and fill in `category` (must match a name in `categories`), `title`, `file`. `issuer`, `date`, `thumb` are optional; add only what is true.
3. Private details (CNIC, roll number, address)? Black them out in a copy and upload that copy. Or set `hidden:true` to hide an entry.
4. Remove the PLACEHOLDER entry when you add real ones.

## Add projects and articles
Same file, `projects` and `articles` lists. Copy a block, edit, remove `placeholder:true`.

## Contact form (free, really sends email)
1. Sign up at https://formspree.io (free plan: about 50 submissions per month).
2. Create a new form with your email; copy the form ID (the part after `/f/`).
3. Paste it into `formspreeId` in `data/site-data.js`. Until then, the form tells visitors to email you directly instead of pretending to send.

## Deploy on GitHub Pages
1. Open your repository `arslanashrafca.github.io` on GitHub. Back up the old files first.
2. Click Add file → Upload files, drag in everything inside this folder (keep the folders), then Commit.
3. Wait 1–2 minutes, then open https://arslanashrafca.github.io (refresh with Ctrl+Shift+R).

## Testing checklist
- [ ] Photo and name visible without scrolling (desktop and phone)
- [ ] All 9 menu links scroll; active link highlights; mobile menu opens/closes
- [ ] 4 hero buttons: journey scroll, CV downloads, LinkedIn opens new tab, contact scroll
- [ ] Each certificate opens a preview; download works; filters work
- [ ] CV preview shows and download works
- [ ] Contact form: empty submit shows error; real submit arrives in your inbox
- [ ] "Reduce motion" stops animation
- [ ] Opens correctly on a phone
