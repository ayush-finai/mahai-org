# MAHA AI Website

A production-grade, multi-page website for MAHA AI — Maharashtra Artificial Intelligence Initiative (an NGO). Built with React, React Router DOM, Tailwind CSS, and Lucide React icons.

## 🚀 Features

- **9 Complete Pages**: Home, About, Use Cases, Research, Contact, Pillars, Collaborate, Events, Responsible AI
- **Responsive Design**: Mobile-first, fully responsive across all devices
- **Smooth Animations**: Scroll reveal animations and page transitions
- **Form Validation**: Fully functional contact form with real-time validation
- **Interactive Components**: Filterable content, accordions, dropdowns
- **Accessible**: WCAG-compliant with semantic HTML
- **Design System**: Custom Tailwind configuration with color palette and typography

## 📋 Tech Stack

- **React 18** — UI framework
- **React Router DOM v6** — Client-side routing
- **Tailwind CSS v3** — Utility-first styling
- **Lucide React** — Icon library
- **Vite** — Fast build tool
- **Google Fonts** — Playfair Display + DM Sans

## 🛠️ Setup Instructions

### Prerequisites
- Node.js 16+ and npm

### Installation

```bash
# Clone or navigate to the project directory
cd maha-ai-website

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The site will be available at `http://localhost:5173` (Vite default port).

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar.jsx        # Sticky header with mobile menu
│   ├── Footer.jsx        # 5-column footer with links
│   └── ScrollReveal.jsx   # Intersection observer for animations
├── pages/
│   ├── Home.jsx          # Landing page (7 sections)
│   ├── About.jsx         # Organization info (6 sections)
│   ├── Pillars.jsx       # Five institutional pillars (alternating layout)
│   ├── UseCases.jsx      # 12 use cases with filtering
│   ├── Research.jsx      # Research & whitepapers with filtering
│   ├── Collaborate.jsx   # Partnership opportunities (6 categories)
│   ├── Events.jsx        # Workshops & events (upcoming + past)
│   ├── ResponsibleAI.jsx # 6 AI principles + DPDP alignment
│   └── Contact.jsx       # Contact form + FAQ accordion
├── App.jsx               # Main router component
├── main.jsx              # React DOM entry point
└── index.css             # Base styles + animations
```

## 🎨 Design System

### Colors
- **Navy** (`#0B2545`) — Primary, headings
- **Navy Light** (`#1B4F8A`) — Buttons, hover states
- **Teal** (`#2A8C7E`) — Accents, links, CTA highlights
- **Sky** (`#E8F2FB`) — Light backgrounds, alternate sections
- **Offwhite** (`#F7F8FA`) — Card backgrounds
- **Muted** (`#5A6478`) — Secondary text
- **Border** (`#DEE5EF`) — Dividers, borders

### Typography
- **Headings**: Playfair Display (serif), bold weights
- **Body**: DM Sans (sans-serif), regular/medium weights
- **Eyebrows**: Uppercase, tracked, teal color

### Components
- **Hero Sections**: Full-width, centered, with background colors
- **Cards**: Rounded corners, hover effects, border transitions
- **Buttons**: Primary (navy-light bg), Ghost (navy border), full-width mobile
- **Forms**: Controlled inputs, validation feedback, success states
- **Animations**: Fade-up on scroll, smooth transitions, staggered reveals

## 🔄 Key Features

### Responsive Navigation
- Desktop: Full navbar with dropdown menu
- Mobile: Hamburger menu, slide-in drawer
- Sticky positioning with scroll-based styling

### Contact Form
- Real-time validation
- Error highlighting
- Success state with reset capability
- 7 input fields with proper sanitization

### Interactive Elements
- Filterable use case cards by category
- Filterable research cards by type
- Expandable FAQ accordion
- Collaboration type pills
- Event registration buttons (placeholder)

### Animations
- Page load hero animations (fade-up with stagger)
- Scroll reveal on content sections
- Smooth transitions on all interactive elements
- Optimized for performance (Intersection Observer)

## 📱 Mobile Optimization

- All grids responsive (1 → 2 → 3+ columns)
- Touch-friendly button sizes
- Readable font sizes on small screens
- Hamburger menu for small viewports
- Sticky navbar with scroll detection
- Optimized spacing and padding

## ♿ Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Color contrast compliant
- Focus states on interactive elements
- Alt text for icons

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy the `dist` folder to Vercel
```

### Netlify
```bash
npm run build
# Connect repository and set build command to: npm run build
# Set publish directory to: dist
```

### Traditional Server
```bash
npm run build
# Upload contents of `dist` folder to web server
# Configure server to serve index.html for all routes (SPA routing)
```

## 📝 Content Guidelines

- All text is in English (can be internationalized)
- Images are placeholders (logos, team photos, etc.)
- Email: `contact@mahaai.in` (update with real contact)
- Phone: `+91 98XXX XXXXX` (placeholder)
- Location: Pune, Maharashtra, India

## 🔐 Environment Variables

Currently, no environment variables are required. For production, add:

```bash
# .env.local (not in version control)
VITE_API_ENDPOINT=https://api.mahaai.in
VITE_CONTACT_EMAIL=contact@mahaai.in
```

Update `Contact.jsx` to use these variables if needed.

## 🤝 Contributing

For team contributions:
1. Create feature branches
2. Test responsive design across devices
3. Ensure no console errors
4. Follow the existing code style
5. Update README for new features

## 📄 License

This website is built for MAHA AI, an NGO. Please contact for usage rights.

## 📞 Support

For questions or issues:
- Email: contact@mahaai.in
- Visit: [www.mahaai.in](https://www.mahaai.in)

---

**Built with ❤️ for public good** | Last updated: January 2025
