# Quick Content Editing Guide

This guide shows exactly where to edit each piece of content in your portfolio.

## 📍 File: `client/src/data/portfolio.ts`

This is the **ONLY file** you need to edit to update your portfolio content.

### Personal Information

```typescript
personal: {
  name: "Mayur Laate",           // Your name
  title: "iOS Developer",         // Your job title
  subtitle: "Building clean, scalable mobile applications",  // Your tagline
  email: "mayur.laate@example.com",  // Your email
  github: "https://github.com/mayurlaate",    // Your GitHub URL
  linkedin: "https://linkedin.com/in/mayurlaate",  // Your LinkedIn URL
  location: "Delhi, India",       // Your location
}
```

### About Section

```typescript
about: {
  summary: "I'm a passionate iOS developer...",  // Your professional summary
  highlights: [
    "Reduced app crash rate by 40%...",  // Your achievements
    "Refactored legacy codebase...",
    // Add more highlights
  ],
}
```

### Experience

Add or edit internships/jobs:

```typescript
experience: [
  {
    id: 1,
    company: "A1Apps",
    position: "SDE-1 (iOS) Intern",
    duration: "Current",
    description: "Contributing to UIKit-based production applications...",
    responsibilities: [
      "Implement UI designs from Figma specifications",
      "Refactor code to improve maintainability",
      // Add more responsibilities
    ],
    technologies: ["UIKit", "Swift", "Figma"],
  },
  // Add more experiences
]
```

### Projects

Add or edit your projects:

```typescript
projects: [
  {
    id: 1,
    name: "TRINGQR-PRO",
    description: "A comprehensive QR code scanner...",
    technologies: ["SwiftUI", "AVFoundation", "Firebase"],
    github: "https://github.com/mayurlaate/tringqr-pro",
    highlights: [
      "Real-time QR code scanning",
      "Firebase integration for cloud sync",
      // Add more highlights
    ],
  },
  // Add more projects
]
```

### Skills

```typescript
skills: {
  languages: ["Swift", "Java", "Python"],  // Programming languages
  frameworks: ["SwiftUI", "UIKit"],        // Frameworks
  tools: ["Xcode", "Git", "Postman", "Firebase", "AWS"],  // Tools
  concepts: [
    "MVVM Architecture",
    "MVC Architecture",
    // Add more concepts
  ],
}
```

### Education

```typescript
education: {
  degree: "Bachelor of Technology",
  field: "Computer Science",
  institution: "Delhi Technological University",
  duration: "2022 - 2026",
  gpa: "8.2/10",
}
```

## 🎨 Styling Changes

### Colors

Edit `client/src/index.css`:

```css
:root {
  --primary: var(--color-blue-700);      /* Main color */
  --secondary: oklch(0.98 0.001 286.375); /* Secondary color */
  --accent: oklch(0.967 0.001 286.375);   /* Accent color */
  /* ... other colors */
}
```

### Font

The portfolio uses **Geist** font from Google Fonts. To change:

1. Edit `client/index.html`:
   ```html
   <link href="https://fonts.googleapis.com/css2?family=YourFont:wght@400;500;600;700&display=swap" rel="stylesheet" />
   ```

2. Update `client/src/index.css`:
   ```css
   :root {
     --font-sans: 'YourFont', sans-serif;
   }
   ```

## 🔗 Navigation Links

Edit `client/src/components/Navigation.tsx`:

```typescript
const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
  // Add or remove navigation items
];
```

## 📱 Section IDs

Each section has an ID for smooth scrolling. They are:

- `#about` → About section
- `#projects` → Projects section
- `#experience` → Experience section
- `#contact` → Contact section

To add a new section with scrolling, add an `id` attribute to the section element.

## 🖼️ Adding Images

### For Project Images (if needed)

1. Upload your image to a CDN (e.g., Unsplash, Imgur)
2. Add the URL to your project data:

```typescript
projects: [
  {
    // ... other fields
    image: "https://example.com/image.png",  // Add this
  }
]
```

### For Hero Background

The hero section uses a gradient background. To change:

Edit `client/src/components/sections/HeroSection.tsx`:

```typescript
<section className="... bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 ...">
  {/* Change these colors */}
</section>
```

## ✅ Common Edits Checklist

- [ ] Update `personal` information (name, email, links)
- [ ] Update `about.summary` with your bio
- [ ] Update `about.highlights` with your achievements
- [ ] Update `experience` array with your jobs
- [ ] Update `projects` array with your projects
- [ ] Update `skills` with your technologies
- [ ] Update `education` with your school info
- [ ] Test on mobile (use browser DevTools)
- [ ] Deploy to production

## 🚀 After Making Changes

1. **Save the file** (`portfolio.ts`)
2. **Check the browser** - it should auto-refresh (HMR)
3. **Test all sections** - scroll through and verify
4. **Check mobile** - use DevTools responsive mode
5. **Deploy** - when ready

## 📝 Tips

- **Keep descriptions concise** - 1-2 sentences
- **Use action words** - "Built", "Developed", "Optimized"
- **Quantify achievements** - "40% faster", "3+ years"
- **Keep skills current** - Remove outdated technologies
- **Use consistent formatting** - Same structure for all items
- **Test links** - Make sure GitHub/LinkedIn links work

## 🆘 Need Help?

- **TypeScript errors?** Check the data types match the interface
- **Styling looks wrong?** Clear browser cache (Ctrl+Shift+R)
- **Changes not showing?** Make sure the file is saved
- **Build errors?** Run `pnpm run check` to see issues

---

**That's it! Your portfolio is now fully customizable. Happy editing! 🎉**
