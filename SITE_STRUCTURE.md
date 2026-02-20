# Nictic Website Structure & Navigation Map

## Site Hierarchy

```
Nictic Tours Website
├── Home (/)
│   ├── Hero Section
│   ├── Featured Itineraries (3 tours)
│   ├── Services Section (3 services)
│   ├── Full-width CTA
│   ├── Testimonials (4 reviews)
│   └── Contact CTA
│
├── About (/about)
│   ├── Hero Section
│   ├── Company Story & Stats
│   │   ├── 25+ Years of Experience
│   │   ├── 300+ Trip Destinations
│   │   └── 14K+ Happy Customers
│   ├── Core Values (3 pillars)
│   └── Full-width CTA
│
├── Services (/services)
│   ├── Hero Section
│   ├── 6 Service Cards
│   │   ├── Guide Tours Service
│   │   ├── Customized Itineraries
│   │   ├── Accommodation Booking
│   │   ├── Activities and Excursions
│   │   ├── Transportation Arrangements
│   │   └── Destination Recommendations
│   ├── Process Workflow (4 steps)
│   ├── Testimonials (4 reviews)
│   └── Full-width CTA
│
├── Itineraries (/itineraries)
│   ├── Hero Section
│   ├── Tour Grid (6 available tours)
│   │   ├── Sigiriya & Dambulla Heritage Tour
│   │   ├── Ella Highlands & Tea Trails
│   │   ├── Galle Southern Beaches
│   │   ├── Yala National Park Safari
│   │   ├── Kandy Cultural Escape
│   │   └── Trincomalee Coastal Journey
│   ├── Full-width CTA
│   └── FAQ Section (6 questions)
│
├── Tour Details (/itineraries/[tour-slug])
│   ├── Ella Highlands & Tea Trails (ella-highlands)
│   │   ├── Hero Section
│   │   ├── Tour Information
│   │   ├── Detailed Itinerary (4 days)
│   │   │   ├── Day 1: Arrival in Colombo
│   │   │   ├── Day 2: Train to Nuwara Eliya
│   │   │   ├── Day 3: Exploring Ella
│   │   │   └── Day 4: Departure from Colombo
│   │   ├── Price Includes
│   │   ├── Price Excludes
│   │   ├── Booking Sidebar
│   │   └── Contact CTA
│   │
│   └── Other Tours (template ready)
│       ├── Sigiriya Dambulla (sigiriya-dambulla)
│       ├── Galle Beaches (galle-beaches)
│       ├── Yala Safari (yala-safari)
│       ├── Kandy Cultural (kandy-cultural)
│       └── Trincomalee Coastal (trincomalee-coastal)
│
└── Contact (/contact)
    ├── Hero Section
    ├── Contact Form Section
    │   ├── Contact Message
    │   └── Contact Form
    │       ├── First Name
    │       ├── Last Name
    │       ├── Tour Type Dropdown
    │       ├── Contact Number
    │       ├── Email
    │       ├── Additional Note
    │       └── Submit Button
    ├── We Are Here to Help Section
    │   ├── Image
    │   ├── Address
    │   ├── Phone
    │   ├── Email
    │   └── Social Media Links
    ├── FAQ Section (6 questions)
    └── Final CTA
```

## Navigation Components

### Header Navigation
- Logo/Home Link
- Navigation Menu
  - HOME
  - ABOUT
  - SERVICES
  - ITINERARIES
  - CONTACT
  - BLOG (placeholder)
- WhatsApp Contact Info

### Footer Navigation
- Company Logo & Tagline
- Partner Logos (3)
- Quick Links
  - Explore
    - Home
    - About
    - Services
    - Itineraries
    - FAQs
  - Support
    - Contact Us
    - Customer Service
    - Privacy Policy
    - Terms Service
    - Privacy FAQs
  - Follow Us (Social Media)
- Copyright & Legal Links

## Data Structure

### Tours Array
```javascript
{
  title: string
  duration: string
  activities: string
  price: string
  image: string
  slug: string
}
```

### Service Items
```javascript
{
  icon: string (emoji)
  title: string
  description: string
}
```

### Testimonials
```javascript
{
  quote: string
  name: string
  role: string
}
```

### FAQ Items
```javascript
{
  question: string
  answer: string
}
```

## Dynamic Routes

The site is set up to easily add more tour detail pages:
- `/itineraries/[tour-slug]` pattern
- Just duplicate `ella-highlands/page.tsx` and update content
- Update the tours array in `/itineraries/page.tsx` with new slug

## Image Assets

### Featured Images
- Hero: Buddha statues in Colombo
- Full-width: Colombo cityscape
- Full-width: Dambulla Cave Temple

### Tour Images (6)
- Sigiriya
- Ella
- Galle
- Yala (2 versions)
- Kandy
- Trinco

### Partner Logos (3)
- 28 Holidays
- VitaNova
- SPR Gems

### Branding
- Nictic Logo

## Responsive Breakpoints

- **Mobile**: Stacked layouts, hamburger menu
- **Tablet** (768px+): 2-column grids
- **Desktop** (1024px+): 3-column grids, side-by-side layouts

## Color Sections

- White backgrounds: Main content areas
- Gray backgrounds: Service sections
- Dark overlays: Hero sections with images
- Black/Dark gray: Header, footer, forms

## Call-to-Action Elements

1. **Hero CTAs**: "Explore Tours" buttons
2. **Service CTAs**: "Explore Tours" links
3. **Form CTAs**: Contact form submission
4. **Card CTAs**: Individual tour links
5. **Final CTAs**: "Start Your Journey", "Book Now"

## SEO Structure

- Page titles and meta descriptions
- Proper heading hierarchy (H1, H2, H3)
- Alt text on all images
- Semantic HTML structure
- Open Graph tags ready for social sharing

## Performance Optimizations

- Next.js Image component for optimization
- Lazy loading where appropriate
- CSS-in-JS for critical styles
- Responsive images via srcSet
- Component-based architecture for code reuse

---

This structure ensures excellent UX, easy navigation, and clear information hierarchy throughout the website.
