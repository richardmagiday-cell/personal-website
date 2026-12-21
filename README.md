# Personal Website

My portfolio site: who I am, what I know, and the projects I've built. It's hand-written **HTML, CSS and JavaScript** with no framework, no build step and no dependencies.

**Live:** https://richardmagiday-cell.github.io/personal-website/

## Features

- **Data-driven content:** projects, skills and contact links live in [`js/data.js`](js/data.js); the layout renders from that file
- **Project filters** by technology, generated from the tags in use
- **Dark / light theme** that follows the OS setting, remembers your choice, and loads with no flash of the wrong theme
- **Live GitHub stats** from the GitHub REST API, cached in `sessionStorage` to stay under the unauthenticated rate limit
- **Typing effect, scroll-reveal animations and hover states**, all disabled under `prefers-reduced-motion`
- **Responsive** with a mobile menu (closes on link click or `Esc`)
- **Accessible:** semantic landmarks, skip link, visible focus rings, `aria-pressed` filter buttons, `aria-expanded` menu toggle

## Running locally

The site uses ES modules, so serve it rather than opening the file directly:

```bash
python -m http.server 8000
# or
npx serve .
```

## Updating content

Everything editable is in `js/data.js`:

```js
export const projects = [
  {
    title: 'Air Juggler',
    emoji: '🤹',
    description: '…',
    tags: ['JavaScript', 'TensorFlow.js'],
    repo: repo('air-juggler'),
    demo: pages('air-juggler'), // optional
    featured: true,             // optional: highlighted card
  },
];

// Leave a url empty to hide that button
export const contact = [
  { label: 'LinkedIn', icon: '💼', url: '' },
  { label: 'Email', icon: '✉️', url: '' },
];
```

## Deploying

The site is static, so GitHub Pages hosts it directly: **Settings → Pages → Deploy from branch → `main` / root**.

## Structure

```
├── index.html       # Semantic page structure
├── css/style.css    # Theme variables, layout, responsive rules
├── js/
│   ├── data.js      # Content: profile, skills, projects, contact
│   └── main.js      # Rendering, filters, theme, nav, animations, GitHub stats
└── assets/          # Favicon
```

## License

MIT
