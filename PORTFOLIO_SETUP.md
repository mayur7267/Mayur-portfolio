# Mayur Laate - iOS Developer Portfolio

A modern, responsive personal developer portfolio built with React, TypeScript, Tailwind CSS, and the 21st.dev UI template design system.

## 🎯 Project Overview

This portfolio showcases Mayur Laate's iOS development expertise, featuring:
- **Hero Section**: Eye-catching introduction with spotlight effect and stats
- **About Section**: Professional summary with skills and highlights
- **Projects Section**: Featured iOS projects with tech stack and GitHub links
- **Experience Section**: Work history and internship details
- **Skills Section**: Organized technical expertise by category
- **Education Section**: Academic background and achievements
- **Contact Section**: Multiple ways to get in touch

## 📁 Project Structure

```
mayur-portfolio/
├── client/
│   ├── public/              # Static assets (favicon, robots.txt)
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/          # Reusable UI components
│   │   │   │   ├── button.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   ├── spotlight.tsx
│   │   │   │   ├── spline.tsx
│   │   │   │   └── ...
│   │   │   ├── sections/    # Page sections
│   │   │   │   ├── HeroSection.tsx
│   │   │   │   ├── AboutSection.tsx
│   │   │   │   ├── ProjectsSection.tsx
│   │   │   │   ├── ExperienceSection.tsx
│   │   │   │   ├── SkillsSection.tsx
│   │   │   │   ├── EducationSection.tsx
│   │   │   │   └── ContactSection.tsx
│   │   │   ├── Navigation.tsx
│   │   │   └── ErrorBoundary.tsx
│   │   ├── data/
│   │   │   └── portfolio.ts # Portfolio content data
│   │   ├── pages/
│   │   │   ├── Home.tsx     # Main page
│   │   │   └── NotFound.tsx
│   │   ├── App.tsx          # Main app component
│   │   ├── main.tsx         # React entry point
│   │   └── index.css        # Global styles
│   └── index.html
├── server/
│   └── index.ts             # Express server (static serving)
├── shared/
│   └── const.ts             # Shared constants
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and pnpm (included in template)
- Modern web browser

### Installation

1. **Install dependencies** (already done):
   ```bash
   pnpm install
   ```

2. **Start development server**:
   ```bash
   pnpm run dev
   ```
   The portfolio will be available at `http://localhost:3000`

3. **Build for production**:
   ```bash
   pnpm run build
   ```

4. **Preview production build**:
   ```bash
   pnpm run preview
   ```

## ✏️ Customization Guide

### 1. Update Personal Information

Edit `client/src/data/portfolio.ts`:

```typescript
export const portfolioData = {
  personal: {
    name: "Your Name",
    title: "Your Title",
    subtitle: "Your subtitle",
    email: "your.email@example.com",
    github: "https://github.com/yourusername",
    linkedin: "https://linkedin.com/in/yourusername",
    location: "Your Location",
  },
  // ... rest of the data
};
```

### 2. Update About Section

Modify the `about` object in `portfolio.ts`:
- Update `summary` with your professional background
- Add/remove `highlights` based on your achievements

### 3. Add/Edit Projects

Update the `projects` array in `portfolio.ts`:

```typescript
{
  id: 1,
  name: "Project Name",
  description: "Project description",
  technologies: ["Tech1", "Tech2"],
  github: "https://github.com/...",
  highlights: [
    "Key feature 1",
    "Key feature 2",
  ],
}
```

### 4. Update Experience

Modify the `experience` array with your work history:

```typescript
{
  id: 1,
  company: "Company Name",
  position: "Your Position",
  duration: "Start - End",
  description: "Brief description",
  responsibilities: ["Responsibility 1", "Responsibility 2"],
  technologies: ["Tech1", "Tech2"],
}
```

### 5. Update Skills

Edit the `skills` object:
- `languages`: Programming languages
- `frameworks`: Frameworks and libraries
- `tools`: Development tools and platforms
- `concepts`: Architecture patterns and concepts

### 6. Update Education

Modify the `education` object:

```typescript
education: {
  degree: "Your Degree",
  field: "Your Field",
  institution: "Your University",
  duration: "Start - End",
  gpa: "Your GPA",
}
```

### 7. Customize Colors and Styling

Edit `client/src/index.css` to change the color scheme:

```css
:root {
  --primary: var(--color-blue-700);        /* Change primary color */
  --secondary: oklch(0.98 0.001 286.375);  /* Change secondary color */
  /* ... other color variables */
}
```

The portfolio uses Tailwind CSS with OKLCH color format. Common color variables:
- `--primary`: Main brand color
- `--secondary`: Secondary accent color
- `--accent`: Accent color for highlights
- `--background`: Page background
- `--foreground`: Text color

### 8. Update Navigation Links

Edit the `navItems` array in `client/src/components/Navigation.tsx` to add/remove navigation items.

### 9. Modify Section IDs

Each section has an `id` attribute for smooth scrolling. Update these if you rename sections:
- `#about` → About section
- `#projects` → Projects section
- `#experience` → Experience section
- `#contact` → Contact section

## 🎨 Design System

### Color Palette

The portfolio uses a professional blue-slate color scheme:
- **Primary**: Blue (#0ea5e9)
- **Background**: White/Slate
- **Text**: Slate 900 (dark) / Slate 200 (light)
- **Accent**: Blue with gradient effects

### Typography

- **Font Family**: Geist (Google Fonts)
- **Headings**: Bold weights (600-700)
- **Body**: Regular weight (400)
- **Code**: Monospace (system default)

### Components Used

- **Card**: For content containers
- **Button**: For CTAs and links
- **Spotlight**: Animated background effect (Hero section)
- **Icons**: Lucide React icons throughout

## 📱 Responsive Design

The portfolio is fully responsive:
- **Mobile**: Single column layout, hamburger menu
- **Tablet**: Two-column layouts, optimized spacing
- **Desktop**: Full multi-column layouts with advanced effects

Breakpoints:
- `sm`: 640px
- `md`: 768px
- `lg`: 1024px
- `xl`: 1280px

## 🔧 Development Tips

### Adding New Sections

1. Create a new component in `client/src/components/sections/`
2. Import it in `client/src/pages/Home.tsx`
3. Add it to the JSX with an `id` for navigation

### Adding New Data

1. Update `client/src/data/portfolio.ts`
2. Import the data in your component
3. Use TypeScript for type safety

### Styling Best Practices

- Use Tailwind utility classes
- Leverage CSS variables for consistency
- Use the `cn()` utility for conditional classes
- Keep components modular and reusable

### Performance Optimization

- Images are loaded lazily
- Code is tree-shaken during build
- CSS is purged of unused styles
- JavaScript is minified and split

## 🚀 Deployment

### Manus Deployment (Recommended)

The portfolio is ready to deploy on Manus:
1. Create a checkpoint: `webdev_save_checkpoint`
2. Click the "Publish" button in the Management UI
3. Your portfolio will be live with a custom domain

### Alternative Hosting

For other platforms (Vercel, Netlify, etc.):

1. Build the project:
   ```bash
   pnpm run build
   ```

2. Deploy the `dist/` directory

3. Configure your hosting provider to serve `dist/public/index.html` for all routes

## 📝 Content Guidelines

### About Section
- Keep it concise (2-3 sentences)
- Highlight key achievements
- Use action words

### Projects
- Include 3-5 best projects
- Add meaningful descriptions
- Link to GitHub repositories
- List technologies used

### Experience
- Start with most recent role
- Include key responsibilities
- Mention technologies used
- Quantify achievements where possible

### Skills
- Organize by category
- Include both hard and soft skills
- Focus on relevant technologies
- Keep the list current

## 🐛 Troubleshooting

### Build Errors
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml
pnpm install
pnpm run build
```

### TypeScript Errors
```bash
# Check for type issues
pnpm run check
```

### Dev Server Issues
```bash
# Restart the development server
pnpm run dev
```

## 📚 Technology Stack

- **React 19**: UI library
- **TypeScript**: Type safety
- **Tailwind CSS 4**: Utility-first styling
- **Vite**: Build tool
- **Wouter**: Client-side routing
- **Lucide React**: Icon library
- **Framer Motion**: Animation library
- **shadcn/ui**: Component library

## 📄 License

This portfolio template is open source and available for personal use.

## 🤝 Support

For issues or questions:
1. Check the troubleshooting section
2. Review the component documentation
3. Consult the Tailwind CSS documentation
4. Check React documentation

## 🎉 Next Steps

1. **Customize all content** in `portfolio.ts`
2. **Update colors** in `index.css` if desired
3. **Add project images** (use external URLs or CDN)
4. **Test on mobile** using browser DevTools
5. **Deploy** to Manus or your preferred hosting
6. **Share** your portfolio with potential employers!

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
