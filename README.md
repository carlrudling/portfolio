# Personal Portfolio Website

An elegant, responsive portfolio website built with Next.js, TypeScript, Tailwind CSS, and Supabase. Features a light blue gradient background, serif typography, and smooth animations.

## 🎨 Design Features

- **Typography**: Playfair Display, Merriweather, and Lora serif fonts with fallbacks
- **Background**: Linear gradient from very light blue to light blue
- **Design**: Minimal, elegant layout with whitespace, rounded corners, and subtle shadows
- **Animations**: Fade-in on scroll, hover effects on cards and links
- **Navigation**: Sticky header with smooth scrolling and active link highlighting

## 📋 Sections

1. **About** - Portrait image, short bio, and CTA buttons
2. **Featured Projects** - Grid of highlighted projects with cards
3. **Tech** - Technology stack with badges/icons
4. **More Projects** - Additional projects in responsive grid
5. **Contact** - Footer with social links and contact information

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (ready for integration)
- **Deployment**: Vercel-ready

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   cd /Users/carlrudling/codeprojects/Portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Add project images**

   - Create an `public/images` directory
   - Add your portrait image as `public/images/portrait.jpg`
   - Add project screenshots in `public/images/projects/[project-slug]/` directories
   - Each project needs a `cover.jpg` and numbered screenshots (1.jpg, 2.jpg, etc.)

4. **Customize content**

   - Update personal information in `components/About.tsx`
   - Modify contact links in `components/Footer.tsx`
   - Edit project data in `data/projects.json`

5. **Run development server**

   ```bash
   npm run dev
   ```

6. **Open browser**
   - Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
Portfolio/
├── app/                      # Next.js app directory
│   ├── globals.css          # Global styles and Tailwind
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── projects/
│       └── [slug]/
│           └── page.tsx     # Dynamic project detail pages
├── components/              # React components
│   ├── Header.tsx          # Sticky navigation header
│   ├── Footer.tsx          # Contact footer
│   ├── About.tsx           # About section
│   ├── Featured.tsx        # Featured projects section
│   ├── Tech.tsx            # Technology stack section
│   ├── More.tsx            # More projects section
│   └── ProjectCard.tsx     # Reusable project card
├── data/
│   └── projects.json       # Project data model
├── public/
│   └── images/             # Static images
└── README.md
```

## 📊 Data Model

Projects are defined in `data/projects.json` with the following structure:

```json
{
  "slug": "project-slug",
  "title": "Project Title",
  "summary": "Short description",
  "role": "Your Role",
  "year": "2024",
  "tech": ["Tech1", "Tech2"],
  "tags": ["tag1", "tag2"],
  "coverImage": "/images/projects/slug/cover.jpg",
  "screenshots": [{ "src": "/images/...", "caption": "..." }],
  "links": {
    "live": "https://...",
    "repo": "https://..."
  },
  "problem": "The challenge...",
  "approach": "The solution...",
  "outcome": "The result...",
  "learnings": ["Lesson 1", "Lesson 2"],
  "featured": true
}
```

## 🎯 Features

### Responsive Design

- Mobile-first approach
- Breakpoints for mobile, tablet, and desktop
- Touch-friendly interactive elements

### Accessibility

- Semantic HTML5 elements
- ARIA labels on all interactive elements
- Keyboard navigation support
- Alt text on all images

### SEO Optimized

- Page titles and meta descriptions
- Open Graph tags for social sharing
- Semantic HTML structure
- Fast page load times

### Performance

- Lazy-loaded images with Next.js Image component
- Optimized font loading
- Static generation for fast page loads

## 🔧 Customization

### Update Personal Information

- Edit name and bio in `components/About.tsx`
- Update contact information in `components/Footer.tsx`
- Modify metadata in `app/layout.tsx`

### Add Projects

1. Add project data to `data/projects.json`
2. Create image directory: `public/images/projects/[slug]/`
3. Add cover image and screenshots
4. Projects marked with `"featured": true` appear in Featured section

### Styling

- Modify colors in `tailwind.config.ts`
- Adjust animations in `app/globals.css`
- Update fonts by changing Google Fonts import

## 🚢 Deployment

### Deploy to Vercel

```bash
npm run build
vercel deploy
```

### Environment Variables

For Supabase integration (future):

```
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
```

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to fork this project and customize it for your own portfolio!
