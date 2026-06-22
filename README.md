# Biotech C4 Research and Training Centre Pvt. Ltd. — Website

Production-ready, fully responsive multi-page website. Built with HTML5, CSS3 (custom design system), vanilla JavaScript, Bootstrap 5 utilities, AOS scroll animations and Font Awesome icons.

## File Structure

```
biotech-c4/
├── index.html                      Home page
├── about.html                      About Us
├── training-programs.html          Training Programs (7 specializations)
├── internships.html                Internship Programs + multi-step application
├── research-services.html          Research Services
├── gallery.html                    Filterable gallery + lightbox
├── certificate-verification.html   Certificate ID lookup tool
├── contact.html                    Contact form, map, registration
├── css/
│   └── style.css                   Full design system (tokens, components, responsive)
└── js/
    └── main.js                     All interactivity (single shared file)
```

## How to Run

Open `index.html` directly in a browser, or serve the folder with any static server:

```
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Key Features Implemented

- **Design system**: navy / blue / gold / white palette, Space Grotesk + Inter + JetBrains Mono type system, glassmorphism nav, hairline-bordered cards, ambient grid backgrounds, helix motif used as the signature visual element.
- **Dark mode toggle**: persists via `localStorage`, respects `prefers-color-scheme` on first visit.
- **Sticky glass navigation** with scroll-aware shadow and active-page highlighting.
- **Animated stat counters** (IntersectionObserver-driven, count up once in view).
- **AOS scroll-reveal animations** on every section (graceful no-JS-library fallback included in `main.js`).
- **Mobile-first responsive layout**: breakpoints at 1080px / 900px / 560px, full hamburger nav on small screens.
- **Training Programs**: 7 filterable program cards (Biotechnology, Microbiology, Molecular Biology, Bioinformatics, Genetics, Cell Culture Technology, Industrial Biotechnology), each with duration, eligibility, fee and apply CTA.
- **Internships**: 4 program types + 3-step online application form with progress indicator and client-side validation.
- **Certificate Verification**: working demo lookup against a small in-memory dataset (sample IDs provided on the page) with styled valid/invalid result states.
- **Gallery**: category-filterable masonry-style grid with lightbox viewer (keyboard `Esc` to close).
- **Contact**: validated contact form, student registration form, embedded Google Map, WhatsApp floating button, click-to-call/email.
- **Footer**: newsletter signup, sitemap columns, social links, legal links.
- **Floating UI**: WhatsApp button + back-to-top button (appears after scrolling).
- **Preloader**: lab-themed loading animation on first paint.
- **SEO**: unique title/description/keywords per page, canonical tags, Open Graph + Twitter Card tags, `EducationalOrganization` JSON-LD structured data, semantic headings, descriptive `alt` text on every image.
- **Accessibility**: visible focus states, `aria-label`s on icon-only controls, semantic landmarks (`header`, `main`, `footer`, `nav`), reduced-motion support via `prefers-reduced-motion`.

## Notes for Going Live

- Swap the Unsplash placeholder photography in `about.html`, `training-programs.html`, `internships.html`, `research-services.html` and `gallery.html` for real campus/lab photography.
- Replace the placeholder address, phone, email and map embed in `contact.html` and the JSON-LD blocks with real details.
- The certificate verification tool currently checks against a small hardcoded dataset in `js/main.js` (`certDB`) — wire this to a real backend/database before production use.
- All forms currently show a client-side success message only; connect the `data-form` forms to a real backend endpoint or form service (e.g. Formspree, a serverless function) to actually receive submissions.
- The "Download Brochure" buttons show a placeholder alert — link them to an actual PDF once available.
