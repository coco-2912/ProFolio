# Dr. Arjun Mehta — Portfolio v2 (Cinematic Edition)

Completely reimagined. Dark, editorial, cinematic.

## Design Direction
- **Aesthetic**: Dark cinematic editorial — think Awwwards, not LinkedIn
- **Typography**: Cormorant Garamond (display serif) + DM Sans (body) + JetBrains Mono (labels)
- **Colors**: Void black `#050507`, Ember orange `#e8673a`, Frost white `#f0ede8`, Steel grey `#8b8fa8`
- **Motion**: Parallax hero, staggered reveals, hover lift, animated progress lines, custom cursor
- **Images**: Real Unsplash photos — workshops, portraits, projects, blog

## Key Features
- 🖱️ Custom animated cursor with lag ring + expand on hover
- 📽️ Parallax hero image with scroll-driven text fade
- 🎞️ Animated ticker marquee (ember orange)
- 🖼️ Grayscale → color image reveal on hover
- ⚡ Framer Motion whileInView animations throughout
- 📂 Accordion research list
- 🧲 Hover-reveal project descriptions with metrics
- 🔲 Ghost background typography
- 📜 Section numbering system (001–008)
- 📱 Fully responsive with mobile hamburger menu

## Setup

```bash
npx create-react-app portfolio-v2
cd portfolio-v2
npm install framer-motion
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p

# Replace all files from this ZIP, then:
npm start
```

## Structure

```
src/
├── App.jsx
├── data.js          ← All content + Unsplash image URLs
├── index.css        ← Custom cursor, noise overlay, marquee, scrollbar
├── components/
│   ├── Cursor.jsx       ← Custom animated cursor
│   ├── Navbar.jsx       ← Blur nav + mobile drawer
│   ├── Hero.jsx         ← Parallax fullscreen + animated type
│   ├── Ticker.jsx       ← Ember marquee strip
│   ├── About.jsx        ← Image + timeline
│   ├── Expertise.jsx    ← Bold numbered 2×2 grid
│   ├── Projects.jsx     ← Hover-reveal image cards
│   ├── Research.jsx     ← Accordion + awards
│   ├── Mentorship.jsx   ← Full-bleed stats + testimonials
│   ├── Blog.jsx         ← Grayscale image cards
│   ├── Contact.jsx      ← Dramatic dark form
│   └── Footer.jsx
```
