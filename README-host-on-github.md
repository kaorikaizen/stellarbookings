# Hosting Stellar on GitHub Pages

This gets Stellar live on the web as your own link (like `https://yourname.github.io/stellar/`).
Once it's hosted, the **Google Sheets auto-send works** (no more sandbox blocking it), and you can
text the link to clients.

You only need the file **`index.html`**. No coding, no installs, no build step.

---

## Part 1 — Put it on GitHub (5 minutes)

1. Make a free account at **github.com** if you don't have one.
2. Click the **+** (top-right) → **New repository**.
3. Repository name: `stellar` · set it to **Public** · click **Create repository**.
4. On the new repo page, click **"uploading an existing file"** (it's in the quick-setup text),
   or go to **Add file → Upload files**.
5. Drag **`index.html`** into the box → scroll down → **Commit changes**.

## Part 2 — Turn on the website (2 minutes)

6. In the repo, go to **Settings** (top tab) → **Pages** (left menu).
7. Under **Build and deployment → Source**, choose **Deploy from a branch**.
8. Branch: **main** · folder: **/ (root)** · click **Save**.
9. Wait ~1 minute, then refresh. GitHub shows your live URL at the top:
   **`https://<your-username>.github.io/stellar/`**
10. Open that link — that's Stellar, live.

## Part 3 — Set it up (once)

11. On your live site, tap **● Owner** (top-right) → enter PIN **2580**.
12. Go to **Settings** and fill in the real stuff: upload your **photo** and **logo**,
    confirm **Apple Pay** `(347) 717-6415`, your **Cash App / Venmo** handles,
    **Instagram/Behance** links, and change the **PIN**.
13. Paste your **Apps Script Web App URL** into **Settings → Receipts (Google Sheet)** → **Save**.
14. Run a test booking all the way to **"I've sent my deposit."** Check your Google Sheet —
    a color-coded row should appear in this month's tab. 🎉

To update Stellar later, just upload a new `index.html` over the old one (Add file → Upload files → Commit).
The site refreshes within a minute.

---

## Two things to know

**1. Where your data lives.**
The **Google Sheet is your master record** — every client's booking lands there no matter what
phone or computer they booked from. The in-app **Owner → Bookings** list only shows bookings and
actions from the *device you're on* (it's saved in that browser). So: read the Sheet for the full
picture; use the dashboard on your own device for day-to-day. The **Copy all for Google Sheets**
button is always there as a backup.

**2. AI-tailored quotes need one more step (optional).**
On plain GitHub Pages there's no server to safely hold your Anthropic API key, so the AI can't run.
When that happens, ranged quotes simply **default to the middle of each price range** — everything
else works fully. If you want the live, detail-based AI quoting back, host on **Vercel** instead
(also free, connects to this same GitHub repo) and add a tiny secure proxy — ask and I'll set it up.

---

## Optional niceties
- **Custom domain** (e.g. `book.teamtwinstar.com`): Settings → Pages → Custom domain.
- **Prettier URL**: name the repo something like `book` so the link reads `.../book/`.
