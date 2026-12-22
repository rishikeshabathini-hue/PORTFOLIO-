# RISHI THE EDITOR — Video Editing Portfolio (2026)

A fast, zero-build, dark matte grid portfolio built for **Rishi The Editor** (`@lifewithrish`) featuring:

- **Editorial Design:** Dark graph-paper canvas, vermilion red frames, off-white editorial About spread, red-themed portrait cutout, custom transparent graphic stickers, tilted Polaroids, and marquee tickers.
- **Scroll-Triggered HD Autoplay Previews:** 7 lightweight `720p` / `1280px` (`30 fps`, H.264) muted loops that auto-play silently when scrolled into view and pause off-screen.
- **Full Video Lightbox:** Click any card to watch the full HD video from Google Drive (or YouTube/Vimeo/MP4) with sound, specs, tags, and prev/next navigation.
- **Entry Song Player:** Cinematic entry curtain unlocking background audio (`assets/entry-song.m4a`) with a floating Music On/Off toggle that pauses politely during lightbox playback.
- **Appointment Booking & Cancellation:** Client booking form collecting name, phone, email, date, time slot (auto-locking booked slots), video type, and aspect ratio format, with instant WhatsApp (`8639892527`) & Email (`rishikeshabathini@gmail.com`) alerts + Cancel Slot control.
- **Built-in Live Edit Studio:** Click **EDIT STUDIO** (bottom-right) to add/reorder/hide/edit projects, adjust your portrait photo, manage bookings, edit About/Services/Contact, and export an updated `portfolio-config.js` with zero code rewrites.

## Easy Editing

All content lives in one file: **`portfolio-config.js`**.  
You can edit it directly OR use the in-browser **Edit Studio** panel and click **Export portfolio-config.js** to replace the file.

## Deployment (Pick Any One)

### Option A — GitHub Pages (Free)
1. Push this repo to GitHub (e.g. `rishikeshabathini-hue/rishi-portfolio`).
2. Open **Settings → Pages**.
3. Under **Build and deployment**, select **Deploy from a branch** → **`main`** / **`/ (root)`** → **Save**.
4. Your site goes live at `https://rishikeshabathini-hue.github.io/<repo-name>/` in ~1 minute.

### Option B — Vercel / Netlify (Free, Fastest CDN)
1. Connect your GitHub repo to **Vercel** or **Netlify**.
2. Leave build command empty and output directory as `.` (or root).
3. Click **Deploy** — HTTPS, CDN caching, and Range streaming for HD videos work out of the box.

## One-Time Email Alert Activation (After Going Live)

1. Open your live portfolio URL.
2. Submit **one test booking** using the booking form.
3. Open **`rishikeshabathini@gmail.com`** and click **Confirm** on the one-time verification email from **FormSubmit**.
4. After activation, all future bookings and cancellations send formatted emails automatically alongside WhatsApp alerts.

## Note on Local Preview

For smooth HD video scrubbing locally, serve this folder over HTTP rather than double-clicking `index.html` (or deploy to GitHub Pages / Vercel / Netlify).
