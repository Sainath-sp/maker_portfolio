# Sainath Punchbhai — Maker Portfolio

A single-page portfolio built with plain **HTML / CSS / JavaScript**. There is no build step and no framework.
A 3D robot arm (three.js) sits in the background and changes pose as you scroll.

---

## 1. Quick start

```bash
python3 -m http.server 8000      # run from the repo root
# then open http://localhost:8000
```

Any static server works. Opening `index.html` directly also mostly works, but a local server is recommended.

## 2. Deploy (GitHub Pages)

1. Push the repo to GitHub.
2. **Settings → Pages → Build and deployment → Deploy from a branch**
3. Choose branch `main`, folder `/ (root)`, then **Save**.
4. The site goes live at `https://<your-username>.github.io/<repo-name>/` after a minute or two.

---

## 3. Repository structure

```
maker_portfolio/
├── index.html            ← all page content (text, projects, links)
├── styles.css            ← all styling; colour tokens at the top (:root)
├── script.js             ← scroll effects + the 3D background (POSES array)
├── sub.js                ← photo zoom (lightbox) used by the subpages
├── projects/             ← one detail page per project (hexapod.html, robotic-arm.html, humanoid-walking.html, line-follower.html)
├── wins/                 ← detail pages for achievements (aerothon.html, hardware-hackathon.html)
├── README.md
├── assets/
│   ├── resume.pdf        ← ★ PUT YOUR RESUME HERE (see section 4)
│   ├── profile.png       ← your portrait photo (hero section)
│   ├── favicon.svg       ← browser-tab icon
│   ├── projects/         ← project photos: humanoid.jpg, arm.jpg, hexapod.jpg, line-follower.jpg
│   └── wins/             ← achievement photos: addc.jpg, aerothon.jpg, hackathon.jpg, robothon.jpg
└── vendor/
    ├── three.min.js      ← three.js, self-hosted
    └── *.woff2           ← self-hosted fonts (Space Grotesk, JetBrains Mono)
```

> **Tip:** the copies of `resume.pdf`, `profile.png`, `three.min.js`, `favicon.svg` and the `.woff2` fonts sitting in
> the **repo root** are older duplicates. The site only uses the copies inside `assets/` and `vendor/`.
> They are safe to delete once you confirm the site works.

---

## 4. Where to add your resume

| Step | What to do |
|---|---|
| **Folder** | `assets/` |
| **File name** | `resume.pdf` (exactly this, lowercase) |
| **How** | Replace the existing `assets/resume.pdf` with your new file, keeping the same name. On GitHub: open `assets/` → **Add file → Upload files** → drop your PDF → **Commit changes**. |
| **Linked from** | The **Resume** button in the Contact section of `index.html` (`href="assets/resume.pdf"`). |

Want a different file name (for example `Sainath_Resume.pdf`)? Upload it to `assets/` and update the one link in
`index.html`: search for `assets/resume.pdf`.

---

## 5. Where to edit social links and contact details

All links live in `index.html`. They appear **twice** — once in the top bar and once in the Contact section —
so update both. Use your editor's search to find them.

| Link | Search for this in `index.html` | Currently |
|---|---|---|
| **LinkedIn** | `linkedin.com/in/` | `https://www.linkedin.com/in/sainathpunchbhai` |
| **GitHub** | `github.com/` | `https://github.com/sainath-sp` |
| **Instagram** | `data-todo="instagram"` | generic `https://www.instagram.com/` — **replace with your profile URL** |
| **Email** | `mailto:` | `sainath.punchbhai@gmail.com` |
| **Resume** | `assets/resume.pdf` | see section 4 |

After you set your Instagram URL you can delete the `data-todo="instagram"` attribute; it is only a reminder marker.

---

## 6. Editing content

### Hero text and name
`index.html` → section `<!-- HERO -->`. The intro paragraph is the `<p class="about …">` element. The headline is the `<h1>`.
The floating tags around the portrait (ROS 2, C++, PCB, CAD) are the `<span class="float …">` items.

### Profile photo
Replace `assets/profile.png` (square, about 1100×1100 px works best). Keep the file name, or update the `<img src>` in the hero.

### Skills
`index.html` → section `<!-- SKILLS -->`. Each card is an `<article class="domain …">`.
Skills are `<span>` chips inside `<div class="chips big">`:

```html
<div class="chips big"><span>ROS 2</span><span>MuJoCo</span> …</div>
```

Add or remove `<span>…</span>` items freely. Current skills include Reinforcement Learning, MuJoCo, Neural Networks, ZMP and PID Control Systems (in the Robotics card).

### Projects
`index.html` → section `<!-- PROJECTS -->`. Each project is an `<article class="project …">` with:

- `.thumb` – the picture: `<img src="assets/projects/….jpg">`
- `.p-num` – the number (01, 02, …)
- `<h3>` – title
- `<p>` – one-line description
- `.chips` – 2–3 tech tags

**Project order** is simply the order of the `<article>` blocks in the file (currently: Humanoid, Robotic Arm, Hexapod, Line Follower). Move a block up or down to reorder, then fix the `p-num` numbers.

To **add a project**, copy a full `<article class="project …">…</article>` block, paste it where you want it, and change the image, number, title, description and chips. Pick a colour class: `c-amber`, `c-light`, `c-soft` or `c-clay`.

**Changing a photo:** save the new image in `assets/projects/` (landscape, about 1200 px wide, JPG, under ~200 KB) and change the `src`. If the subject is cut off, tweak the crop with `style="object-position:50% 30%"` (left/right %, top/bottom %).

The layout is a 2-column grid (`.projects` in `styles.css`) and becomes one column on phones.

### Wins, and Teams & Leadership
**Wins:** `index.html` → section `<!-- ACHIEVEMENTS -->`. Each win is an `<article class="win …">`. A photo is optional: include the `<div class="w-img"><img src="assets/wins/….jpg" alt="…"></div>` line to show one, or delete that line for a text-only card (the e-Yantra card has none). Use the same `object-position` trick as projects to adjust cropping. A lone last card automatically stretches full width.

**Teams & Leadership:** section `<!-- EXPERIENCE -->`. Each entry is a self-explanatory block; copy one to add another.

### Colours and fonts
Top of `styles.css` (`:root` tokens): background, steel, soft, text, amber, clay.

| Token role | Hex |
|---|---|
| Background | `#1C1D22` |
| Surface | `#313B44` |
| Amber (highlight) | `#F2A33A` |
| Brick / clay | `#C4685F` |
| Text | `#ECEBEE` |
| Muted | `#AAA8AD` |
| Steel | `#606467` |

Fonts: **Space Grotesk** (everything) and **JetBrains Mono** (small labels only), self-hosted in `vendor/`.

### 3D background arm
`script.js` → the `POSES` array at the top. One row per page section:
`[yaw, shoulder, elbow, wrist, roll, grip, arm-x]`. Change numbers to change how the arm moves while scrolling.
Browsers without WebGL automatically get a 2D fallback arm.

---

## 6b. Subpages (project and achievement detail pages)

Each card on the home page that has a detail page links to it (click the photo, the title or *View details* / *Read more*).

| Page | File |
|---|---|
| Humanoid Walking | `projects/humanoid-walking.html` |
| Robotic Arm | `projects/robotic-arm.html` |
| Hexapod | `projects/hexapod.html` |
| Line Follower | `projects/line-follower.html` |
| Aerothon 2025 | `wins/aerothon.html` |
| Hardware Hackathon | `wins/hardware-hackathon.html` |

**Editing a subpage:** open the file. The text is inside `<section class="prose">` (plain `<p>` and `<ul>` tags). Photos are in `<section class="gallery">`: each `<figure>` has an image and a caption. To add a photo, put the file in `assets/projects/` (or `assets/wins/`) and copy a `<figure>…</figure>` line. Clicking a photo opens it full-size.

**Adding a new subpage:** copy any existing subpage, rename it, change the title, text and photos, then link to it from `index.html` (`<a href="projects/your-page.html">`). Subpages sit one folder deep, so shared files use `../` (for example `../styles.css`). Keep that prefix.

## 7. Page sections and their IDs

| Nav label | Section id | Content |
|---|---|---|
| (top) | `#hero` | Intro, portrait |
| Skills | `#skills` | Domain cards with skill chips |
| Projects | `#projects` | Project cards |
| Wins | `#achievements` | Competitions and milestones |
| Teams | `#experience` | Clubs and leadership timeline |
| Contact | `#contact` | Email button, social links, resume |

## 8. Design rules

- Every heading highlight uses the same `.hl` gradient.
- Every card title is a white `h3`.
- Mono font is for small uppercase labels only.
- Animations respect `prefers-reduced-motion`.

## 9. Checklist before publishing

- [ ] `assets/resume.pdf` is your latest resume
- [ ] Instagram URL replaced (top bar **and** Contact section)
- [ ] LinkedIn / GitHub / email checked in both places
- [ ] `assets/profile.png` is your photo
- [ ] Opened the site on a phone-width window
