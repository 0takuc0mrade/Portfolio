# Dev Quest RPG - Retro 16-Bit Portfolio

A nostalgic developer portfolio experience designed as a Super Nintendo (SNES) / Gameboy Advance-style RPG menu system. This portfolio showcases blockchain game development skills and projects through an immersive retro gaming aesthetic.

## Features

### 🎮 RPG Game Menu Interface
- **Pixel-perfect 16-bit aesthetic** inspired by classic SNES/GBA games
- **Press Start 2P font** for authentic retro typography
- **Chunky solid-color borders** mimicking RPG dialogue boxes
- **Sharp drop shadows** with zero blur (4px 4px offsets)
- **Dark pixel-art forest background** with scanline overlay effects

### 📊 Core Sections

#### Player 1 Stats
- Display developer profile as character stats
- Class: Smart Contract Developer
- Level: 99 (Max Experience)
- Guild: Web3 Order
- Abilities and biography sections

#### Quest Log
- Project showcase as active quests
- Status indicators: In Progress, Completed, Available
- Quick links to GitHub repositories
- Project descriptions with blockchain technology focus

#### Inventory - Skills
- Grid layout of programming skills
- Visual icons for each technology
- Skills include: Solidity, Cairo, Rust, Dojo, Foundry, Web3.js

#### Achievement Log
- Trophy/achievement showcase
- Rarity classifications: Legendary, Epic, Rare
- Hackathon wins and deployment milestones
- Career achievements

## Design System

### Color Palette (3-Color Core)
- **Primary**: Dark Navy (`#1a1a2e`) - Main background
- **Accent**: Orange (`#ff6b35`) - Interactive elements & highlights
- **Text**: Light Gray (`#d4d4d4`) - Primary text color

### Supporting Colors
- Border: Dark Purple (`#4a4a6a`)
- Button: Dark Green (`#2d5a3d`)
- Active Text: Yellow (`#ffff00`)
- Muted: Gray (`#888888`)

### Typography
- **Font**: Press Start 2P (Google Fonts)
- **Size Hierarchy**: 0.75rem (titles), 0.5rem (labels), 0.35rem (body)
- **Letter Spacing**: 0.1em for titles (authentic arcade feel)

### Component Classes
- `.rpg-box` - Main container with 4px border and drop shadow
- `.rpg-button` - Clickable elements with press animation
- `.rpg-stat` - Stat display with alternating backgrounds
- `.rpg-skill-item` - Skill grid items with hover effects
- `.rpg-quest-card` - Quest/project cards with border highlight on hover
- `.rpg-trophy` - Achievement display with rarity badges

## Technical Stack

- **Framework**: Next.js 16+ (App Router)
- **Styling**: Tailwind CSS v4 with custom design tokens
- **Font**: Next.js Google Fonts (Press Start 2P)
- **Image Rendering**: Pixelated/crisp-edges for retro aesthetic
- **Components**: React 19 with TypeScript

## Project Structure

```
app/
├── page.tsx              # Main portfolio page
├── layout.tsx            # Root layout with Press Start 2P font
└── globals.css           # Tailwind configuration & RPG styling

components/
├── game-header.tsx       # Portfolio title/welcome section
├── side-menu.tsx         # Navigation menu
├── player-stats.tsx      # Character stats display
├── quest-card.tsx        # Individual project card
├── skill-grid.tsx        # Skills inventory grid
├── trophy-card.tsx       # Achievement display
└── game-footer.tsx       # Footer section

public/
└── pixel-forest-bg.jpg   # Dark pixel-art forest background
```

## Key CSS Features

### Pixel-Perfect Rendering
- `image-rendering: pixelated` for all containers
- Fixed scanline overlay effect on body
- No border-radius (all 0) for authentic 8-bit look

### Interactive Effects
- Button press animation (2px translate on hover, 4px on active)
- Quest card hover with glowing border effect
- Skill item color transition on hover
- Drop shadow adjustments based on interaction state

### Responsive Design
- Mobile-first approach
- 4-column grid layout (1 menu + 3 content on desktop)
- Adjusted font sizes for mobile screens
- Fluid spacing with Tailwind gap utilities

## Customization Guide

### Updating Projects
Edit the `quests` array in `app/page.tsx`:

```tsx
const quests: Quest[] = [
  {
    id: 'project-id',
    title: 'PROJECT NAME',
    type: 'Project Category',
    description: 'Description of your project',
    status: 'in-progress' | 'completed' | 'available',
    link: 'https://github.com/yourname/project'
  },
  // Add more quests...
];
```

### Updating Skills
Edit the `skills` array:

```tsx
const skills: Skill[] = [
  { name: 'SKILL NAME', icon: '🎮' },
  // Add more skills...
];
```

### Modifying Colors
Update CSS variables in `app/globals.css`:

```css
:root {
  --rpg-dark: #1a1a2e;
  --rpg-light: #d4d4d4;
  --rpg-accent: #ff6b35;
  /* ... other colors ... */
}
```

## Performance Considerations

- Press Start 2P font is subset to Latin for minimal load
- Pixel-art background uses fixed positioning (no repeat)
- CSS animations use `transform` and `opacity` for GPU acceleration
- No blur effects (sharp shadows only) keeps rendering lightweight

## Browser Support

- Modern browsers with CSS Grid, Flexbox, and CSS Custom Properties
- Chrome, Firefox, Safari, Edge (latest versions)
- Mobile browsers with viewport meta tag support

## Future Enhancements

Potential additions:
- Animated character sprite
- Sound effects (8-bit style)
- Keyboard navigation (arrow keys, Enter)
- Cheat codes easter eggs
- Save/load portfolio state
- Multiple character themes
- NPC dialogue system for contact info

## License

This project is open source and available under the MIT License.

---

**"Press Start to Begin Your Adventure"** - A unique, memorable way to showcase your developer portfolio!
