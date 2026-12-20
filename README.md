# Tajda Svetek · Mental performance coaching website

Built with [Astro](https://astro.build): fast, plain HTML in the end, easy to edit.

```
src/
  config.ts                 ← SETTINGS: booking link, form, email, LinkedIn
  pages/                    ← one file per page (index = Home)
    index.astro  athletes.astro  teams.astro  about.astro  contact.astro
  layouts/Base.astro        ← page frame + booking calendar script
  components/
    Header.astro  Footer.astro
    illustrations/          ← each drawing is its own component (e.g. <TangledMind />)
  styles/global.css         ← colours, gentle animations, mobile tweaks
public/images/              ← tajda-portrait.jpg, team.jpg
.github/workflows/deploy.yml ← publishes to GitHub Pages automatically
```

## 1. Run it on your computer

You need **Node.js 22 or newer** (nodejs.org → LTS).

```bash
cd tajda-website
npm install        # first time only
npm run dev        # open the address it prints, e.g. http://localhost:4321/tajda-website/
```

Edits to any file show up straight away in the browser. Stop with **Ctrl + C**.

## 2. Connect Tajda's calendar (Cal.com, free)

This makes every "Book a free chat" button open a booking calendar, and shows the calendar on the Contact page. Bookings land in **Tajda's own calendar**, with an email to her and to the person booking.

1. Tajda signs up at **cal.com** (free plan).
2. During setup she connects her calendar: **Google, Apple (iCloud) or Outlook**. Cal.com then only offers times when she's free, and every booking appears in that calendar.
3. In Cal.com, go to **Event Types** and create one: title "Free 15-minute chat", duration **15 min**, location e.g. Google Meet or Zoom. Set her available hours under **Availability**.
4. Open the event and copy its link, e.g. `https://cal.com/tajda-svetek/free-chat`.
5. In `src/config.ts`, paste the part after `cal.com/`:
   ```ts
   calLink: "tajda-svetek/free-chat",
   ```
6. Save, and push to GitHub (step 4). Done.

## 3. Make the contact form send emails (Formspree, free)

1. Sign up at **formspree.io** with Tajda's email and create a form.
2. Copy the form ID (the part after `formspree.io/f/`) into `src/config.ts` → `formspreeId`.

Until then, the form opens an email draft to Tajda instead. Also put her real LinkedIn link in `config.ts`.

## 4. Put it live on GitHub Pages

1. In `astro.config.mjs`, change `YOUR-USERNAME` to your GitHub username. If your repository has a different name than `tajda-website`, change `base` to match (`/your-repo-name`).
2. Create a new repository on github.com (e.g. `tajda-website`) and push this folder to it (GitHub Desktop is the easiest way: **File → Add local repository**, then **Publish repository**). Make sure `package-lock.json` is included, but not `node_modules`.
3. On GitHub, open the repo → **Settings → Pages** → under "Build and deployment" choose **Source: GitHub Actions**.
4. Go to the **Actions** tab and watch "Deploy to GitHub Pages" run (about a minute). The site is then live at
   `https://YOUR-USERNAME.github.io/tajda-website/`

From then on, every push to `main` updates the site by itself.

### Using her own domain later

1. Buy a domain (e.g. tajdasvetek.com; a `.com.au` needs an ABN).
2. GitHub repo → **Settings → Pages → Custom domain**, enter it, save.
3. At the domain seller, add DNS records: four **A** records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a **CNAME** for `www` → `YOUR-USERNAME.github.io`.
4. In `astro.config.mjs` set `site: "https://tajdasvetek.com"` and **delete the `base` line**. Push. Tick **Enforce HTTPS** once GitHub allows it.

## Editing text

Open the page in `src/pages/` and change the words between the tags. Header and footer are shared in `src/components/`.
