# Spline 3D Integration Guide

This guide explains how to integrate interactive 3D scenes from Spline into your portfolio using the 21st.dev template components.

## 🎯 What is Spline?

Spline is a free 3D design tool that lets you create beautiful, interactive 3D scenes that can be embedded in web applications. Perfect for portfolios to showcase your work in an immersive way.

**Website**: https://spline.design

## 📋 Components Included

Your portfolio includes two Spotlight components:

### 1. **Spotlight (Static Animation)**
- Located in `client/src/components/ui/spotlight.tsx`
- Animated background effect with gradient
- Used in Hero section for visual appeal
- No interaction required

### 2. **SpotlightInteractive (Mouse Tracking)**
- Located in `client/src/components/ui/spotlight-interactive.tsx`
- Interactive spotlight that follows mouse movement
- Responds to hover events
- Creates immersive interactive experience

### 3. **SplineScene (3D Rendering)**
- Located in `client/src/components/ui/spline.tsx`
- Renders Spline 3D scenes
- Lazy-loaded with Suspense fallback
- Responsive and performant

## 🚀 Getting Started with Spline

### Step 1: Create a Spline Account
1. Go to https://spline.design
2. Sign up with email or Google account
3. Create a new project

### Step 2: Design Your 3D Scene
1. Use Spline's editor to create your 3D model
2. You can:
   - Import 3D models
   - Create shapes and objects
   - Add animations
   - Set up interactivity
   - Add lighting and materials

### Step 3: Get Your Scene URL
1. In Spline, click "Export" or "Share"
2. Select "Web" export option
3. Copy your scene URL (looks like: `https://prod.spline.design/YOUR_ID/scene.splinecode`)

## 🔧 Integration Steps

### Option 1: Add Spline to Hero Section

Edit `client/src/components/sections/HeroSection.tsx`:

```tsx
import { SplineScene } from "@/components/ui/spline";

// In the right content area, replace the stats card with:
<div className="hidden md:flex justify-center relative h-[500px]">
  <SplineScene 
    scene="https://prod.spline.design/YOUR_SCENE_ID/scene.splinecode"
    className="w-full h-full"
  />
</div>
```

### Option 2: Add Spline to Interactive Section

The portfolio includes a dedicated `InteractiveSection` component. Edit `client/src/components/sections/InteractiveSection.tsx`:

```tsx
// Uncomment the SplineScene component:
<SplineScene 
  scene="https://prod.spline.design/YOUR_SCENE_ID/scene.splinecode"
  className="w-full h-full"
/>
```

### Option 3: Create a New Section with Spline

Create a new file `client/src/components/sections/MyCustomSection.tsx`:

```tsx
import { Card } from "@/components/ui/card";
import { SplineScene } from "@/components/ui/spline";
import { Spotlight } from "@/components/ui/spotlight";

export function MyCustomSection() {
  return (
    <section className="py-20 bg-black/[0.96] relative overflow-hidden">
      <Spotlight className="-top-40 left-0" fill="white" />
      
      <div className="container relative z-10">
        <Card className="w-full bg-slate-800/50 border-slate-700 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 p-8">
            {/* Left content */}
            <div className="flex flex-col justify-center">
              <h2 className="text-4xl font-bold text-white mb-4">
                Your Title
              </h2>
              <p className="text-slate-300">
                Your description here
              </p>
            </div>

            {/* Right 3D scene */}
            <div className="relative h-[400px]">
              <SplineScene 
                scene="https://prod.spline.design/YOUR_SCENE_ID/scene.splinecode"
                className="w-full h-full"
              />
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
```

Then add it to `client/src/pages/Home.tsx`:

```tsx
import { MyCustomSection } from "@/components/sections/MyCustomSection";

// In the JSX:
<MyCustomSection />
```

## 🎨 Design Patterns from 21st.dev Template

The template uses these patterns:

### Pattern 1: Side-by-Side Layout
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
  {/* Left content */}
  <div>Content here</div>
  
  {/* Right 3D scene */}
  <div className="relative h-[500px]">
    <SplineScene scene="..." className="w-full h-full" />
  </div>
</div>
```

### Pattern 2: Spotlight + Spline
```tsx
<section className="relative bg-black/[0.96] overflow-hidden">
  <Spotlight className="-top-40 left-0" fill="white" />
  
  <div className="relative z-10">
    {/* Your content with Spline */}
  </div>
</section>
```

### Pattern 3: Interactive Spotlight + Spline
```tsx
<section className="relative">
  <SpotlightInteractive className="md:flex hidden" size={300} />
  
  <div className="relative z-10">
    {/* Your content with Spline */}
  </div>
</section>
```

## 📱 Responsive Considerations

### Mobile
- Hide Spline scenes on mobile (use `hidden md:flex`)
- Keep text content visible
- Maintain readability

### Tablet & Desktop
- Show full 3D scenes
- Use appropriate heights (400px-500px)
- Ensure smooth performance

## ⚡ Performance Tips

1. **Lazy Loading**: Spline scenes are lazy-loaded with Suspense
2. **Fallback UI**: Shows loader while scene is loading
3. **Responsive Sizing**: Adjust scene height based on viewport
4. **Optimization**: Spline automatically optimizes scenes for web

## 🔗 Example Scene URLs

Here are some example Spline scenes you can use for testing:

```
https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode
https://prod.spline.design/gZDDjO5HuC9GJUM2/scene.splinecode
```

Replace `YOUR_SCENE_ID` with your actual Spline scene ID.

## 🎬 Creating Engaging Scenes

### Ideas for Your Portfolio

1. **Animated Logo**: Your name or initials in 3D
2. **Tech Stack Visualization**: 3D representations of technologies
3. **Product Showcase**: 3D models of your projects
4. **Abstract Art**: Beautiful geometric animations
5. **Interactive Elements**: Scenes that respond to user interaction

### Best Practices

- Keep scenes simple and focused
- Use consistent color scheme with portfolio
- Ensure scenes load quickly
- Test on different devices
- Provide fallback content

## 🐛 Troubleshooting

### Scene Not Loading
```tsx
// Check if scene URL is correct
// Format: https://prod.spline.design/[ID]/scene.splinecode

// Add error handling
<Suspense fallback={<div>Loading 3D scene...</div>}>
  <SplineScene scene="..." className="..." />
</Suspense>
```

### Performance Issues
- Reduce scene complexity in Spline
- Optimize 3D models
- Use appropriate viewport sizes
- Test on slower devices

### Mobile Display Issues
- Ensure scenes are hidden on mobile (`hidden md:flex`)
- Use responsive height values
- Test on actual mobile devices

## 📚 Resources

- **Spline Documentation**: https://docs.spline.design
- **Spline Community**: https://community.spline.design
- **21st.dev Template**: https://21st.dev
- **React Spline Package**: https://github.com/splinetool/react-spline

## ✅ Integration Checklist

- [ ] Create Spline account
- [ ] Design your 3D scene
- [ ] Export scene and get URL
- [ ] Copy scene URL
- [ ] Paste URL into SplineScene component
- [ ] Test on desktop
- [ ] Test on mobile
- [ ] Verify performance
- [ ] Deploy to production

## 🎉 Next Steps

1. **Create Your First Scene**: Start with a simple 3D object
2. **Integrate into Portfolio**: Add scene to appropriate section
3. **Customize**: Match scene colors to portfolio theme
4. **Test**: Verify on all devices
5. **Share**: Show off your interactive portfolio!

---

**Happy creating! Your portfolio is now ready for stunning 3D visuals.** 🚀
