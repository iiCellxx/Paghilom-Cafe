<div align="center">

<img src="images/logo.png" alt="Paghilom Café logo" width="120" height="120">

# Paghilom Café

**Healing in a cup.** The official website of Paghilom Café in Laguna, Philippines.

*Hayaang sarili ay maghilom. Mas magaan kaysa kahapon.*

[**Visit the website →**](https://paghilom-cafe.vercel.app)

</div>

---

## About

Paghilom Café serves coffee, matcha, frappes, hibiscus teas and waffles at two branches in Laguna: the main branch in Sta. Cruz and a lakeside branch in Caliraya, Lumban. This repository holds the café's website: a fast, single-page site with the menu, branch details, a photo gallery and a "What's New" section for new drinks, events and promos.

## Features

- **Menu:** the printed menu pages as tap-to-enlarge pictures, plus a text version, organized by category tabs, generated from `menu.js`.
- **What's New:** announce new drinks, events and promos from one data file (`news.js`). Entries expire by date, and the section hides itself when nothing is active.
- **Branches:** addresses, directions links and contact details for both locations.
- **Gallery:** photos of the Caliraya branch and interior.
- **Responsive and accessible:** mobile-first layout, a skip link, keyboard-friendly tabs, visible focus states, and reduced-motion support.
- **No build step:** plain HTML, CSS and JavaScript. No framework, no dependencies to install.

## Tech stack

| Layer | Details |
| --- | --- |
| Markup | Semantic HTML5 (`index.html`) |
| Styling | Hand-written CSS with custom properties (`styles.css`) |
| Behavior | Vanilla JavaScript (`script.js`) |
| Content | JavaScript data files (`menu.js`, `news.js`) |
| Fonts | [Playfair Display](https://fonts.google.com/specimen/Playfair+Display) and [Poppins](https://fonts.google.com/specimen/Poppins) via Google Fonts |
| Hosting | Static hosting on [Vercel](https://paghilom-cafe.vercel.app) |

## Project structure

```text
.
├── index.html      # Page markup and all sections
├── styles.css      # Styles, design tokens and responsive rules
├── script.js       # Menu and news rendering, nav behavior, scroll effects
├── menu.js         # Text menu data (categories, items, prices)
├── news.js         # "What's New" entries (drinks, events, promos)
└── images/
    ├── logo.png
    ├── menu/       # Menu page pictures
    ├── news/       # Photos used by What's New cards
    └── *.jpg       # Branch, interior and gallery photos
```

## Run locally

The site is fully static, so there is nothing to install.

```bash
git clone https://github.com/iiCellxx/Paghilom-Cafe.git
cd Paghilom-Cafe

# Option 1: open index.html directly in your browser
# Option 2: serve it locally
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Updating the content

### What's New

Edit `news.js` to announce a new drink, event or promo. Each entry is one object in the `window.NEWS` list:

```js
{
  type: "event",                      // "drink", "event" or "promo"
  title: "Acoustic Night at the Lake",
  blurb: "Live music, warm drinks and a sunset view.",
  date: "2026-12-20",                 // YYYY-MM-DD
  time: "5:00 PM – 9:00 PM",
  link: { href: "https://www.instagram.com/paghilom_cafe", label: "Details on Instagram" }
}
```

| Field | Required | Purpose |
| --- | --- | --- |
| `type` | Yes | Sets the tag and its color: `drink`, `event` or `promo` |
| `title` | Yes | Card heading |
| `blurb` | No | One or two short sentences |
| `price` | No | Shown as ₱ followed by the amount |
| `date`, `time` | No | Date (`YYYY-MM-DD`) and a free-text time |
| `until` | No | Last day to show the entry |
| `image`, `alt` | No | Photo path (for example `images/news/my-photo.jpg`) and its description |
| `link` | No | `{ href, label }` for a button. Links starting with `http` open in a new tab |
| `featured` | No | `true` shows the entry first as a large card |

Entries hide themselves after their `until` date, or the day after an event's `date`. When nothing is active, the whole section and its nav link are hidden. The header comment in `news.js` has the full format.

### Menu

- **Menu pictures:** replace or add images in `images/menu/` and update the matching `<li>` in the Menu section of `index.html`.
- **Text menu:** edit categories, items and prices in `menu.js`. Add `tag: "New"` to highlight an item.

### Photos

Use JPEGs sized for the web (around 900–1600 px wide). Add a descriptive `alt` text for every new image.

## Deployment

The site is hosted as static files on Vercel at <https://paghilom-cafe.vercel.app>. It needs no build command, and the output directory is the repository root.

## Branches and contact

| Branch | Address |
| --- | --- |
| **Main branch, Sta. Cruz** | 4091 Sitio 2, Barangay Bagumbayan, Sta. Cruz, Laguna 4009 |
| **Caliraya branch, Lumban** | Brgy. Lewin-Caliraya, Lumban, Laguna |

- **Call or text:** 0928 719 7722
- **Instagram:** [@paghilom_cafe](https://www.instagram.com/paghilom_cafe)

## Contributing

1. Create a branch from `main` (for example `feat/new-section` or `fix/nav-bug`).
2. Make your change and check it at phone, tablet and desktop widths.
3. Open a pull request describing what changed and why.

## Credits

Built for Paghilom Café. Photos, logo and menu artwork belong to Paghilom Café. #paghilomcafe · #paghilomcaliraya
