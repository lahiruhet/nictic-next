# Nictic Tours Website Clone

A complete recreation of the Nictic Tours website - a Sri Lankan travel and tourism platform showcasing beautiful tours and experiences across Sri Lanka.

## 🌍 Project Overview

This is a fully responsive Next.js 16 website clone featuring:
- **Modern Design**: Clean, minimal aesthetic with focus on imagery
- **Responsive Layout**: Mobile-first design that works seamlessly on all devices
- **Multiple Pages**: Home, About, Services, Itineraries, Contact, and Tour Detail pages
- **Professional Navigation**: Header with mobile menu and comprehensive footer
- **High-Quality Imagery**: Integration with provided tour and destination images

## 📁 Project Structure

```
app/
├── layout.tsx                    # Root layout with Instrument Sans font
├── globals.css                   # Design tokens and custom styles
├── page.tsx                      # Home page
├── about/page.tsx                # About Us page
├── services/page.tsx             # Services page
├── itineraries/page.tsx          # Tours listing page
├── itineraries/ella-highlands/   # Individual tour detail page example
└── contact/page.tsx              # Contact page with form

components/
├── header.tsx                    # Navigation header
├── footer.tsx                    # Footer with links and partners
└── ui/                           # shadcn/ui components
```

## 🎨 Design System

### Colors
- **Primary**: Black (#1a1a1a) - Dark, professional
- **Secondary**: Warm earthy tones for accents
- **Neutrals**: White, grays for backgrounds and text
- **Accent**: Subtle warm tones for hover states

### Typography
- **Font Family**: Instrument Sans (Google Fonts)
- **Headings**: Light weights (300) for elegant, minimal look
- **Body**: Regular weight for readability
- **Accent Text**: Italics for emphasis on key words

### Layout
- **Container**: Max-width 7xl (80rem) for better readability
- **Spacing**: Consistent padding using Tailwind scale
- **Grid**: Responsive grids (1 col mobile, 2-3 cols on larger screens)

## 🚀 Key Pages

### Home Page
- Hero section with stunning background image
- Featured itineraries grid
- Services showcase
- Full-width CTA sections
- Customer testimonials
- Contact call-to-action

### About Page
- Company story and mission
- Key statistics (years, destinations, customers)
- Core values section
- Experience highlights

### Services Page
- 6 detailed service offerings
- Process workflow (4 steps)
- Complete testimonials section
- Easy-to-scan service descriptions

### Itineraries Page
- Grid of available tours
- Quick details (duration, activities, price)
- FAQ accordion section
- Links to individual tour pages

### Tour Detail Page (Ella Example)
- Comprehensive tour information
- Day-by-day itinerary
- Price includes/excludes
- Booking CTA sidebar
- Related information section

### Contact Page
- Contact form with validation
- Multiple contact methods
- Location information
- Social media links
- Help section
- FAQ section

## 🖼️ Images Used

The website integrates all provided images:
- Hero: Buddha statues in Colombo
- Logo: Nictic official logo
- Partner logos: 28 Holidays, VitaNova, SPR Gems
- Itinerary images: Trinco, Kandy, Yala, Sigiriya, Ella, Galle
- Full-width backgrounds: Colombo cityscape, Dambulla temple

## 🔧 Technologies

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Image Optimization**: Next.js Image component
- **Font**: Google Fonts (Instrument Sans)

## 📱 Responsive Design

- **Mobile First**: Designed for mobile, enhanced for larger screens
- **Breakpoints**: 
  - Mobile: < 768px
  - Tablet: 768px - 1024px
  - Desktop: > 1024px

## ✨ Features

1. **Responsive Navigation**
   - Fixed header with logo and navigation
   - Mobile hamburger menu
   - Dark theme with good contrast

2. **Image Optimization**
   - Next.js Image component for automatic optimization
   - Responsive image sizes
   - Lazy loading where appropriate

3. **Interactive Elements**
   - Hover effects on tours and links
   - Expandable FAQ sections
   - Form with input validation
   - Smooth transitions

4. **SEO Optimized**
   - Proper meta tags
   - Semantic HTML
   - Alt text for images
   - Structured navigation

## 🎯 User Experience

- Clear hierarchy with bold headings and light body text
- Ample whitespace for breathing room
- Consistent spacing throughout
- High contrast for accessibility
- Fast load times with optimized images
- Intuitive navigation structure

## 📞 Getting Started

1. Clone or download the project
2. Install dependencies: `npm install` or `pnpm install`
3. Run development server: `npm run dev`
4. Open http://localhost:3000 in your browser

## 🔄 Customization

To customize the website:

1. **Colors**: Update design tokens in `app/globals.css`
2. **Content**: Edit page content directly in the .tsx files
3. **Images**: Replace image URLs with your own
4. **Font**: Change Instrument Sans in `app/layout.tsx`
5. **Contact Info**: Update footer and contact page with real information

## 📦 Dependencies

Key dependencies included:
- `next`: Latest version
- `react`: Latest version
- `tailwindcss`: Utility-first CSS
- `lucide-react`: Icon library
- `shadcn/ui`: Pre-built components

## 🌐 Deployment

Ready to deploy on:
- **Vercel**: One-click deployment
- **Netlify**: Full Next.js support
- **AWS**: EC2, Amplify, or other services
- **Docker**: Can be containerized

Deploy on Vercel with:
```bash
npm i -g vercel
vercel
```

## 📄 License

This is a clone for demonstration purposes. Please respect original content rights.

## 🤝 Support

For questions or issues, refer to:
- Next.js docs: https://nextjs.org
- Tailwind CSS: https://tailwindcss.com
- shadcn/ui: https://ui.shadcn.com

---

**Built with ❤️ by v0**
