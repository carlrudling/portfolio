# Portfolio Customization Guide

This guide will help you customize your portfolio site with your personal information and projects.

## Quick Start Checklist

- [ ] Update personal information in About section
- [ ] Replace placeholder portrait image
- [ ] Update contact information in Footer
- [ ] Customize navigation links
- [ ] Add your own project data
- [ ] Replace placeholder project images
- [ ] Update tech stack badges
- [ ] Test on mobile devices

## 1. Personal Information

### About Section (`components/About.tsx`)

Update these details:

```typescript
// Line 21-22: Your name
<h1 className="text-5xl md:text-6xl font-bold text-gray-900">
  Your Name Here
</h1>

// Line 24-27: Your bio (2-3 sentences)
<p className="text-xl md:text-2xl text-gray-700 leading-relaxed">
  Your professional summary here...
</p>

// Line 30: Your email
href="mailto:your-email@example.com"

// Line 36: Your LinkedIn profile
href="https://linkedin.com/in/carlrudling"
```

### Portrait Image

Replace `public/images/portrait.jpg` with your own photo:

- Recommended size: 400x400px or larger (square)
- Format: JPG or PNG
- The image will be displayed in a circular frame

## 2. Contact Information

### Footer (`components/Footer.tsx`)

Update all contact links:

```typescript
// Line 15: Email
href = "mailto:your-email@example.com";

// Line 25: Phone number
href = "tel:+1234567890";

// Line 35: LinkedIn URL
href = "https://linkedin.com/in/carlrudling";

// Line 47: GitHub URL
href = "https://github.com/carlrudling";
```

### Site Metadata (`app/layout.tsx`)

```typescript
// Line 5-6: Update site title and description
title: "Your Name - Portfolio",
description: "Your portfolio description",
```

## 3. Projects

### Adding/Editing Projects (`data/projects.json`)

Each project follows this structure:

```json
{
  "slug": "unique-url-slug",
  "title": "Project Title",
  "summary": "One-line description (shown on cards)",
  "role": "Your Role (e.g., Lead Developer)",
  "year": "2024",
  "tech": ["Tech1", "Tech2", "Tech3"],
  "tags": ["category1", "category2"],
  "coverImage": "/images/projects/slug/cover.jpg",
  "screenshots": [
    {
      "src": "/images/projects/slug/1.jpg",
      "caption": "Description of screenshot"
    }
  ],
  "links": {
    "live": "https://live-site-url.com",
    "repo": "https://github.com/you/project"
  },
  "problem": "Detailed description of the problem you solved",
  "approach": "How you approached the solution",
  "outcome": "Results and impact of the project",
  "learnings": ["Key learning 1", "Key learning 2", "Key learning 3"],
  "featured": true
}
```

**Key Points:**

- `featured: true` projects appear in the "Featured Projects" section
- `featured: false` projects appear in the "More Projects" section
- `slug` must be unique and URL-friendly (lowercase, hyphens only)
- `links` properties are optional - remove if not applicable

### Project Images

For each project, create a directory: `public/images/projects/[slug]/`

Required images:

- `cover.jpg` - Main project image (recommended: 1200x630px)
- `1.jpg`, `2.jpg`, etc. - Screenshots matching your JSON data

**Image Tips:**

- Use high-quality images (but optimized for web)
- Consistent aspect ratio for cover images
- Add meaningful captions to screenshots
- Screenshots will be displayed full-width on detail pages

## 4. Technology Stack

### Update Tech List (`components/Tech.tsx`)

Edit the technologies array (lines 1-14):

```typescript
const technologies = [
  { name: "React", category: "Frontend" },
  { name: "Your Tech", category: "Category" },
  // Add or remove technologies as needed
];
```

**Categories you might use:**

- Frontend, Backend, Database, Language, Styling, API, DevOps, Cloud, Tools

### Adding Tech Icons (Optional)

Currently using emoji (💻). To add real icons:

1. Install an icon library: `npm install react-icons`
2. Import icons in `components/Tech.tsx`
3. Replace the emoji with icon components

## 5. Color Scheme

### Tailwind Configuration (`tailwind.config.ts`)

Current gradient: Very light blue → Light blue

To change colors:

```typescript
backgroundImage: {
  'gradient-blue': 'linear-gradient(135deg, #yourColor1 0%, #yourColor2 100%)',
},
```

**Color palette currently used:**

- Primary: Blue shades (`blue-600`, `blue-700`)
- Background gradient: `#e0f2fe` → `#bae6fd`
- Text: Gray scale (`gray-600`, `gray-700`, `gray-900`)

## 6. Typography

### Change Font (`tailwind.config.ts` + `app/globals.css`)

Current fonts: Playfair Display, Merriweather, Lora

To use different serif fonts:

1. Update Google Fonts import in `app/globals.css` (line 5)
2. Update font family in `tailwind.config.ts` (line 11)

Example:

```css
@import url("https://fonts.googleapis.com/css2?family=Your+Font:wght@400;700&display=swap");
```

```typescript
fontFamily: {
  serif: ['Your Font', 'Georgia', 'serif'],
},
```

## 7. Navigation

### Modify Sections (`components/Header.tsx`)

To add/remove navigation items (lines 5-11):

```typescript
const navigation = [{ name: "Section Name", href: "#section-id" }];
```

**Important:** The `href` must match the `id` of a section in `app/page.tsx`

## 8. Animations

### Customize Animation Speed (`app/globals.css`)

Adjust animation durations (lines 28-49):

```css
.fade-in {
  animation: fadeIn 0.6s ease-in forwards;
  /* Change 0.6s to your preferred duration */
}
```

### Disable Animations

Remove animation classes from components:

- Look for `slide-up` and `fade-in` classes
- Replace with empty string or remove className

## 9. Responsive Breakpoints

Tailwind uses these breakpoints by default:

- `sm:` 640px (mobile landscape)
- `md:` 768px (tablet)
- `lg:` 1024px (desktop)
- `xl:` 1280px (large desktop)

## 10. Testing Checklist

Before deploying:

- [ ] Test on Chrome, Firefox, Safari
- [ ] Test on mobile devices (iOS and Android)
- [ ] Check all internal links work
- [ ] Verify external links open in new tabs
- [ ] Test smooth scrolling to all sections
- [ ] Verify all images load correctly
- [ ] Check project detail pages for all projects
- [ ] Test back navigation from project pages
- [ ] Validate contact links (email, phone, social)
- [ ] Check console for errors
- [ ] Test accessibility with keyboard navigation
- [ ] Verify SEO meta tags in page source

## 11. Performance Tips

### Image Optimization

- Use WebP format when possible
- Compress images before uploading
- Keep cover images under 200KB
- Use appropriate dimensions (don't upload 4K images)

### Build Optimization

```bash
npm run build
npm run start
```

Test the production build locally before deploying.

## 12. Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

Or connect your GitHub repo to Vercel for automatic deployments.

### Other Platforms

- **Netlify**: Drag & drop the `.next` build folder
- **AWS Amplify**: Connect your Git repository
- **Cloudflare Pages**: Connect repository with Next.js preset

## Need Help?

Common issues and solutions:

**Images not loading?**

- Check file paths match JSON data exactly
- Ensure images are in `public/images/` directory
- Restart dev server after adding images

**Styling looks broken?**

- Run `npm install` to ensure Tailwind is installed
- Check for typos in className attributes
- Clear Next.js cache: `rm -rf .next`

**Project pages show 404?**

- Verify `slug` in JSON matches URL
- Restart dev server after changing JSON
- Check file exists: `app/projects/[slug]/page.tsx`

**Want to add a new section?**

1. Create component in `components/NewSection.tsx`
2. Import and add to `app/page.tsx`
3. Add navigation link in `components/Header.tsx`
4. Use `id="new-section"` on the section element
