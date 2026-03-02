# SL Engineering - B2B Industrial Website

A modern, bilingual (English/German) B2B industrial website for SL Engineering - Marine Compressor Replacement Parts Manufacturing Company.

## 🌟 Features

### Multi-Language Support
- **English (British)** - Default for most countries
- **German** - Auto-selected for Germany, Austria, Switzerland
- Geo-detection via IP location
- Manual language switcher in header
- Language preference stored in localStorage

### Pages & Structure
1. **Home** - Hero video, about snapshot, product overview, compatible brands, why choose us
2. **About Us** - Company overview, 30+ years experience, mission & vision, CNC precision
3. **Products** - Complete product portfolio with 6 categories
4. **Quality & Testing** - ISO 9001:2015, CNC machining, testing processes
5. **Global Supply** - Worldwide delivery, 50+ countries, logistics network
6. **Distributor Partnership** - Partnership benefits and opportunities
7. **Contact/RFQ** - Advanced quote request form with email integration
8. **SEO Landing Pages** - Multiple SEO-optimized pages for organic traffic

### Compatible Compressor Brands
- Hamworthy Air Compressors
- Hatlapa Air Compressors
- Sperre Air Compressors
- Tanabe Air Compressors

### Product Categories
- Automatic Suction Valves
- Delivery Valves
- Concentric Valves
- Reed Valves
- Check Valves
- Unloading Systems

## 🎨 Design

### Color Scheme
- **Deep Navy** - Primary background (#0f172a, #1e293b)
- **Electric Blue** - Highlights and CTAs (#2563eb, #3b82f6)
- **Metallic Silver** - Accents (#cbd5e1, #94a3b8)
- **Dark Gradients** - Professional industrial feel

### Features
- Hero section with video background (placeholder)
- Smooth animations via Framer Motion
- Mobile-first responsive design
- Sticky header with CTA
- Professional footer with 4 columns
- Vibrant industrial theme

## 🛠 Technical Stack

- **Framework:** Next.js 14.2.3 (App Router)
- **Styling:** Tailwind CSS + shadcn/ui components
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Email:** Nodemailer (SMTP configuration required)
- **i18n:** Custom implementation with geo-detection

## 📧 Email Configuration

The contact/RFQ form requires SMTP credentials. Add these to `/app/.env`:

```env
SMTP_HOST=smtp.example.com
SMTP_PORT=587
SMTP_USER=your-email@example.com
SMTP_PASS=your-password
NEXT_PUBLIC_BASE_URL=https://your-domain.com
```

### SMTP Options:
- **SendGrid** (Recommended)
- **Gmail SMTP** (Use app password)
- **AWS SES**
- **Other SMTP services**

When SMTP is not configured, form submissions are logged to console.

## 🚀 Getting Started

### Installation
```bash
cd /app
yarn install
```

### Development
```bash
yarn dev
# Runs on http://localhost:3000
```

### Build for Production
```bash
yarn build
yarn start
```

## 📁 Project Structure

```
/app
├── app/
│   ├── [lang]/              # Language-based routing
│   │   ├── page.js          # Home page
│   │   ├── about/           # About page
│   │   ├── products/        # Products page
│   │   ├── quality/         # Quality page
│   │   ├── global-supply/   # Global supply page
│   │   ├── distributor/     # Distributor page
│   │   ├── contact/         # Contact/RFQ page
│   │   └── [seo-pages]/     # SEO landing pages
│   ├── api/
│   │   └── contact/         # Email API route
│   ├── sitemap.xml/         # Dynamic sitemap
│   ├── robots.txt/          # SEO robots file
│   ├── layout.js            # Root layout
│   ├── page.js              # Language redirect
│   └── globals.css          # Global styles
├── components/
│   ├── Header.js            # Site header with navigation
│   ├── Footer.js            # Site footer
│   └── ui/                  # shadcn components
├── lib/
│   ├── translations.js      # i18n translations
│   └── utils.js             # Utility functions
└── package.json
```

## 🌍 SEO Optimization

### Features
- Dynamic sitemap.xml generation
- Robots.txt for search engine crawlers
- Structured heading hierarchy (H1, H2, H3)
- Meta titles and descriptions
- Internal linking structure
- Mobile-friendly design
- Fast loading times

### SEO Landing Pages
1. Marine Compressor Valve Manufacturer
2. Hamworthy Compressor Valves
3. Sperre Compressor Valves
4. Marine Compressor Replacement Parts Supplier
5. Ship Air Compressor Spare Parts
6. And more...

## 📱 Responsive Design

- Mobile-first approach
- Tablet-optimized layouts
- Desktop full-width experience
- Touch-friendly interactions
- Hamburger menu on mobile

## 🔒 Security

- Server-side form validation
- Email sanitization
- No database storage (static + API only)
- Environment variables for sensitive data
- HTTPS ready for production

## 🎯 Performance

- Server-Side Rendering (SSR)
- Image optimization with Next/Image
- Code splitting
- Lazy loading
- Optimized bundle size

## 📞 Contact Information

**Email:** max@sl-engineering.com
**Website:** www.sl-engineering.com

## 🔄 Deployment

Ready for deployment on:
- Vercel (Recommended for Next.js)
- AWS
- Other Node.js hosting platforms

### Environment Variables Required:
- `SMTP_HOST` - SMTP server hostname
- `SMTP_PORT` - SMTP server port (usually 587)
- `SMTP_USER` - SMTP authentication username
- `SMTP_PASS` - SMTP authentication password
- `NEXT_PUBLIC_BASE_URL` - Website base URL for sitemap

## 📝 Notes

- Video: Currently using placeholder/stock video URL. Replace with actual hero video
- SMTP: Configure email credentials for RFQ form functionality
- Content: All content extracted from reference website (www.sl-engineering.com)
- Images: Professional industrial images from Unsplash
- Languages: Full bilingual support (EN/DE)

## 🎨 Customization

### Colors
Edit in `tailwind.config.js` or component files:
- Primary: Blue (#2563eb)
- Background: Navy (#0f172a)
- Text: White/Slate

### Content
Edit translations in `/lib/translations.js` for both languages.

### Images
Replace image URLs in page components with your own images.

## 📄 License

© 2025 SL Engineering. All rights reserved.

---

Built with ❤️ for SL Engineering - Marine Compressor Valve Solutions
