# Nictic Website - Quick Reference Card

## 🎯 Key Files to Know

```
📁 Project Root
├── 📄 app/layout.tsx           → Root layout, fonts, metadata
├── 📄 app/globals.css          → Colors, design tokens, theme
├── 📄 app/page.tsx             → Home page
├── 📁 app/about/               → About page
├── 📁 app/services/            → Services page
├── 📁 app/itineraries/         → Tours listing
├── 📁 app/itineraries/[slug]/  → Tour details (example: ella-highlands)
├── 📁 app/contact/             → Contact page
├── 📁 components/
│   ├── header.tsx              → Navigation header
│   └── footer.tsx              → Footer with links
└── 📄 tailwind.config.ts       → Tailwind configuration
```

## 🚀 Most Common Commands

```bash
# Start development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Deploy to Vercel
vercel

# Type check
npx tsc --noEmit

# Format code
npx prettier --write .
```

## 🎨 Colors Reference

```css
/* In app/globals.css, :root section */
--primary: oklch(0.15 0 0);           /* Dark black */
--secondary: oklch(0.45 0.05 30);     /* Warm brown */
--background: oklch(0.98 0.001 0);    /* Off-white */
--foreground: oklch(0.12 0 0);        /* Dark gray */
```

## 📱 Responsive Breakpoints

```tailwind
/* Mobile first (default) */
p-4

/* Tablet 768px+ */
md:p-6

/* Desktop 1024px+ */
lg:p-8

/* Large 1280px+ */
xl:p-12
```

## 🔄 Page Structure Template

```tsx
'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'

export default function PageName() {
  return (
    <>
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="relative h-96 flex items-end">
          {/* Content */}
        </section>

        {/* Main Content */}
        <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            {/* Content */}
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
```

## 🏗️ Create a New Page

1. Create folder: `app/new-page/`
2. Create file: `app/new-page/page.tsx`
3. Copy template from above
4. Update content
5. Add to header navigation

## ➕ Add a New Tour

1. Duplicate: `app/itineraries/ella-highlands/page.tsx`
2. Create: `app/itineraries/[new-slug]/page.tsx`
3. Update tour content
4. Add to tours array in `app/itineraries/page.tsx`

## 🖼️ Use Images

```tsx
import Image from 'next/image'

// Full width hero
<Image
  src="url"
  alt="Description"
  fill
  className="object-cover"
/>

// Fixed size
<Image
  src="url"
  alt="Description"
  width={400}
  height={300}
  className="w-full"
/>
```

## 🔗 Create Links

```tsx
import Link from 'next/link'

{/* Internal link */}
<Link href="/about">About</Link>

{/* External link */}
<a href="https://example.com">External</a>
```

## 🎯 Navigation Items

Update in `/components/header.tsx`:
```tsx
const navItems = [
  { href: '/', label: 'HOME' },
  { href: '/about', label: 'ABOUT' },
  // Add more...
]
```

## 📧 Update Contact Info

Edit in `/components/footer.tsx` and `/app/contact/page.tsx`:
- Phone: `+94 112 345 678`
- Email: `info@nictic.com`
- Address: `123 Galle Road, Colombo, Sri Lanka`

## 🎯 Common Edits

### Update Page Title
```tsx
// In page.tsx
export const metadata = {
  title: 'Page Title | Nictic',
  description: 'Description here'
}
```

### Change Font Size
```tsx
className="text-4xl md:text-5xl"
// Other options: text-sm, text-base, text-lg, text-xl, text-2xl, text-3xl
```

### Add Spacing
```tsx
className="mt-4 mb-8 px-4 py-6"
// Top (mt), Bottom (mb), Left (ml), Right (mr)
// Padding: pt, pb, pl, pr, p (all), px, py
```

### Align Items
```tsx
className="flex items-center justify-between"
// items-start, items-center, items-end
// justify-start, justify-center, justify-between, justify-around
```

## 🎨 Text Styling

```tsx
className="text-4xl font-light italic"
// Sizes: text-sm to text-9xl
// Weight: font-light (300), font-normal (400), font-semibold (600), font-bold (700)
// Style: italic, not-italic
```

## 🌐 Grid Layouts

```tsx
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
// 1 col mobile, 2 cols tablet, 3 cols desktop
```

## 🔄 Flexbox Layouts

```tsx
className="flex flex-col md:flex-row items-center justify-between gap-8"
// flex-col: vertical, flex-row: horizontal
// gap: space between items
```

## 📝 Form Inputs

```tsx
<input
  type="text"
  placeholder="Name"
  className="border border-gray-300 rounded px-4 py-2"
  value={formData.name}
  onChange={(e) => setFormData({...formData, name: e.target.value})}
/>
```

## 🎛️ Buttons

```tsx
<button className="bg-gray-900 text-white px-6 py-3 font-medium hover:bg-black transition-colors">
  Click Me
</button>
```

## 📦 Component Props Example

```tsx
// Define
interface HeroProps {
  title: string
  image: string
}

// Use
export function Hero({ title, image }: HeroProps) {
  return <h1>{title}</h1>
}
```

## 🐛 Debug Tips

```tsx
// Log to console
console.log("[v0]", data)

// Conditional rendering
{process.env.NODE_ENV === 'development' && <div>Debug info</div>}

// Add borders for debugging layouts
className="border border-red-500"
```

## 🚀 Deploy Commands

```bash
# Vercel CLI
npm i -g vercel
vercel

# GitHub + Vercel (recommended)
git push origin main  # Auto-deploys

# Manual GitHub
git add .
git commit -m "message"
git push
```

## 🆘 Quick Fixes

| Issue | Fix |
|-------|-----|
| Images not loading | Check URL, verify alt text |
| Mobile menu broken | Check breakpoint at 768px |
| Styling not applied | Clear browser cache, rebuild |
| Build error | `rm -rf .next && npm run build` |
| Font not working | Check layout.tsx import |
| Colors wrong | Edit globals.css tokens |

## 📊 Page Performance

```bash
# Check build size
npm run build

# Run lighthouse
npm audit

# Check types
npx tsc --noEmit
```

## 🎯 Most Important Files

1. **app/layout.tsx** - Site title, font, global setup
2. **app/globals.css** - All colors and theme
3. **app/page.tsx** - Home page (top priority)
4. **components/header.tsx** - Navigation
5. **components/footer.tsx** - Footer links

## 💡 Pro Tips

- Use `text-balance` on headlines for better line breaks
- Use `leading-relaxed` for body text (better readability)
- Always add `alt` text to images for accessibility
- Test on mobile first, then enhance for larger screens
- Use semantic HTML (main, section, header, footer)
- Keep component files under 300 lines

## 🔗 Important Links

- [Vercel Dashboard](https://vercel.com/dashboard)
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [React Hooks](https://react.dev/reference/react)
- [Lucide Icons](https://lucide.dev)

## 📞 Need Help?

1. Check README files in project
2. Visit Next.js documentation
3. Search Tailwind CSS docs
4. Review example pages in the project

---

**Print this page for easy reference while working!** 📋
