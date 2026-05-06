# gemini.md — AuraFitness Website Specification

## Project Overview

AuraFitness is a modern, high-performance gym and fitness brand website designed to inspire users, convert visitors into members, and deliver a premium digital fitness experience.

The website will be built using:

* Tailwind CSS (for styling)
* Vanilla JavaScript (for interactivity)

Design philosophy: clean, bold, energetic, and conversion-focused.

---

## Brand Identity

**Brand Name:** AuraFitness
**Tagline:** Elevate Your Strength. Transform Your Aura.

**Core Values:**

* Strength
* Discipline
* Transformation
* Confidence

**Color Palette:**

*Primary (Background): #0B0B0C (rich black, softer than pure black)
*Surface: #111827 (deep charcoal for cards/sections)
*Primary Accent: #22C55E (vibrant green — energy & growth)
*Accent Strong: #16A34A (for hover / active states)
*Accent Glow: #4ADE80 (for highlights, subtle glow effects)

**Typography:**

* Headings: Bold, modern (e.g Space Grotesk / Anton)
* Body: Clean manrope / Lato
---

## Website Structure

### 1. Navbar

Features:

* Logo (AuraFitness)
* Links: Home, Programs, Trainers, Pricing, Blog, Contact
* Mobile hamburger menu (toggle with JS)
* Sticky on scroll

---

### 2. Hero Section

Purpose: Immediate impact and conversion

Elements:

* Full-screen background image/video
* Bold headline:

  > "Build the Body You Deserve"
* Subtext: motivational statement
* CTA Buttons:

  * Join Now
  * View Programs

Enhancements:

* Overlay gradient
* Subtle animation on load

---

### 3. Features Section

Grid layout (responsive)

Cards:

* Personal Training
* Modern Equipment
* Nutrition Plans
* Group Classes

Each card:

* Icon
* Title
* Short description
* Hover effect (scale + shadow)

---

### 4. Programs Section

Showcase workout plans

Layout:

* Responsive cards

Programs:

* Weight Loss
* Muscle Gain
* Strength Training
* Cardio Fitness

Each card includes:

* Image
* Title
* Short description
* "Learn More" button

---

### 5. Trainers Section

Grid of trainer profiles:

* Image
* Name
* Specialty
* Social links

Optional:

* Hover overlay with details

---

### 6. Pricing Section

3-tier pricing table:

* Basic
* Standard
* Premium

Each includes:

* Price
* Features list
* CTA button

Highlight:

* Recommended plan (scale + border highlight)

---

### 7. Testimonials Section

Slider (JavaScript powered):

* Client image
* Name
* Review text

Auto-slide + manual controls

---

### 8. Blog Section

Grid layout of latest posts:

* Image
* Title
* Short excerpt
* Read more link

---

### 9. Call-To-Action Section

Strong conversion block:

* Headline: "Start Your Fitness Journey Today"
* Button: Join Now

Background: gradient or image

---

### 10. Footer

Sections:

* About AuraFitness
* Quick Links
* Contact Info
* Social Media Icons

---

## JavaScript Features

### 1. Mobile Menu Toggle

* Show/hide navigation menu

### 2. Sticky Navbar on Scroll

* Add shadow/background on scroll

### 3. Testimonials Slider

* Auto-slide every 5 seconds
* Prev/Next controls

### 4. Scroll Animations

* Fade-in elements when visible

### 5. Form Validation

* Email validation for newsletter/contact

---

## Responsive Strategy

Breakpoints (Tailwind):

* Mobile: default
* Tablet: md
* Desktop: lg

Rules:

* Stack elements on mobile
* Use grid for desktop layouts
* Avoid fixed heights
* Use aspect-ratio for images

---

## Performance Considerations

* Optimize images (WebP recommended)
* Lazy load images
* Minimize JS
* Use Tailwind purge

---

## Folder Structure

```
/aura-fitness
  /assets
    /images
    /icons
  /js
    main.js
  index.html
```

---

## Future Enhancements

* Dark mode toggle
* Membership dashboard
* Online workout videos
* Payment integration

---

## Summary

AuraFitness should feel powerful, modern, and motivating. The UI must prioritize clarity, speed, and conversion while maintaining a strong visual identity.

The final product should work seamlessly across all devices and provide a premium fitness brand experience.
