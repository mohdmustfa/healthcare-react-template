# Dr. Neeraj Garg Dermatology Clinic Website

A production-ready, local SEO-optimized React website for **Dr. Neeraj Garg (Skin, Hair, Nail and STD Specialist)** at Maheshwari Hospital, Dehradun. 

Built using **React (Vite)** and **Tailwind CSS**.

---

## 🎨 Theme Customization (HSL CSS Variables)

This project uses CSS variables defined in [index.css](file:///c:/Users/91875/Documents/Static-web-dr/src/index.css) mapped inside [tailwind.config.js](file:///c:/Users/91875/Documents/Static-web-dr/tailwind.config.js). 

To change the colors of the entire website, you do not need to touch any component code. Simply edit the HSL values under `:root` in `src/index.css`:

```css
:root {
  --color-primary: 217 91% 40%;        /* Primary Brand Color (e.g. Nav / Primary Buttons) */
  --color-primary-light: 215 90% 55%;  /* Primary Hover & Light accents */
  --color-primary-dark: 217 91% 25%;   /* Main Text headings & Deep states */
  --color-secondary: 210 100% 98%;     /* Light body background panels (ice-blue) */
  --color-accent: 172 80% 40%;         /* Contrast elements (badges / icons / alerts) */
  --color-text: 217 30% 15%;           /* Base body copy text color */
  --color-text-muted: 217 13% 45%;     /* Muted/disabled paragraph text color */
  --color-background: 0 0% 100%;       /* Pure white page layout */
  --color-border: 214 32% 91%;         /* Soft lines & cards borders */
}
```

*Note: Use space-separated HSL values (e.g., `217 91% 40%`) without the `hsl()` wrapper. This lets Tailwind apply opacity modifiers dynamically using the `bg-primary/50` syntax.*

---

## ⚙️ Project Structure

```bash
├── public/
│   ├── robots.txt          # Directives for search crawlers
│   └── sitemap.xml         # XML Sitemap for SEO indexing
├── src/
│   ├── assets/             # Raw static assets
│   ├── components/         # Reusable layouts and blocks
│   │   ├── Footer.jsx      # Bottom footer with persistent NAP & hours
│   │   ├── MapEmbed.jsx    # Lazy-loaded Google Maps iframe component
│   │   ├── MobileStickyBar.jsx # Floating bottom call & WhatsApp bar (mobile only)
│   │   ├── Navbar.jsx      # Sticky responsive navigation bar with hamburger menu
│   │   ├── SEO.jsx         # react-helmet-async wrapper & JSON-LD local schema
│   │   ├── ServiceCard.jsx # Service card with dynamic Lucide icons
│   │   └── TestimonialCard.jsx # Patient review card with star metrics
│   ├── pages/              # Routing pages
│   │   ├── About.jsx       # Doctor's biography and credentials
│   │   ├── Contact.jsx     # Form, details & clinic hours
│   │   ├── Home.jsx        # Landing homepage
│   │   ├── Reviews.jsx     # Detailed reviews page & rating details
│   │   └── Services.jsx    # Complete medical service listing
│   ├── App.jsx             # Main routing component
│   ├── config.js           # CLINIC_INFO, SERVICES, and TESTIMONIALS config constants
│   ├── index.css           # Core styling and design variable definitions
│   └── main.jsx            # Entry point wrapping Router & SEO providers
├── tailwind.config.js      # CSS Variable mapped Tailwind configuration
└── package.json            # Vite & npm dependencies configuration
```

---

## 🚀 Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

### 3. Build for Production
To bundle and optimize the assets for deployment:
```bash
npm run build
```
The optimized bundle will be compiled into the `/dist` directory.
