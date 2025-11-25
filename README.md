# StarClinch Design - React + TypeScript

A modern, dark-themed website design built with React and TypeScript, featuring animated background decorations, interactive components, and responsive layouts.

## Features

- ✨ Animated background with large circles, curved lines, and abstract shapes
- 🎨 Dark theme with gradient accents (pink, orange, purple)
- 📱 Fully responsive design
- ⚡ Built with Vite for fast development
- 🎭 Multiple sections: Hero, Photos/Videos, Events, Team, Highlights, Talent

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── BackgroundDecorations.tsx    # Animated background elements
│   ├── HeroSection.tsx              # Comedians category hero
│   ├── PhotosVideosSection.tsx      # Photo/Video tabs with grid
│   ├── EventCard.tsx                # Late Night Maggie event card
│   ├── TeamSection.tsx              # Starclinch Squads section
│   ├── HighlightsSection.tsx        # Nora Fatehi highlights
│   └── TalentSection.tsx            # 20+ Talented Folks section
├── App.tsx                          # Main app component
├── main.tsx                         # Entry point
└── index.css                        # Global styles
```

## Components Overview

### BackgroundDecorations
- Large blurred gradient circles
- Animated curved SVG lines
- Morphing abstract shapes
- Subtle animations for depth

### HeroSection
- "Comedians" title
- Circular image with gradient border
- "100+ Categories" call-to-action
- Curved arrow indicator

### PhotosVideosSection
- Tab navigation (Photos/Videos)
- Responsive image grid
- Stage lighting effects
- Curved overlay elements

### EventCard
- Tilted image cards
- "Late Night Maggie" event
- Peace sign and noodles illustration
- Layered design with secondary image

### TeamSection
- Carousel navigation
- Team member placeholders
- "Design Dynamos" section
- Member count badge

### HighlightsSection
- "HEADLIGHTS OF TODAY" banner
- Celebrity highlight cards
- Event details with dates
- Circular image with glow effects

### TalentSection
- "20+ Talented Folks" heading
- Animated tag elements
- Gradient CTA button
- Team description

## Customization

### Colors
Main gradient colors are defined in CSS variables and can be customized:
- Pink: `#ff1493`
- Orange: `#ff4500`
- Purple: `#8a2be2`

### Animations
Animation durations and effects can be adjusted in individual component CSS files.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is created for design implementation purposes.

