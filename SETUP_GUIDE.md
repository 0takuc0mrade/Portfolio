# Dev Quest RPG - Setup & Customization Guide

## Quick Start

### 1. Installation

Using the shadcn CLI:
```bash
npx shadcn-cli@latest init my-portfolio
# When prompted, use settings from components.json
```

Or clone and install:
```bash
git clone <your-repo>
cd my-portfolio
pnpm install
```

### 2. Run Development Server

```bash
pnpm dev
```

Visit `http://localhost:3000` to see your portfolio in action!

### 3. Deploy to Vercel

```bash
vercel
```

The site will be live on Vercel's infrastructure instantly.

---

## Customizing Your Portfolio

### Step 1: Update Player Stats

Edit `/app/page.tsx` and modify the stats that display in the "PLAYER 1 STATS" section:

```typescript
// In PlayerStats component (components/player-stats.tsx)
<div className="rpg-stat">
  <span className="rpg-stat-label">NAME:</span>
  <span className="rpg-stat-value">YOUR NAME HERE</span>
</div>

<div className="rpg-stat">
  <span className="rpg-stat-label">CLASS:</span>
  <span className="rpg-stat-value">YOUR TITLE/CLASS</span>
</div>
```

Update the abilities and biography sections:

```typescript
// ABILITIES section
▪ YOUR ABILITY - Description<br/>
▪ ANOTHER ABILITY - Description<br/>
...

// BIOGRAPHY section
Your career summary and what makes you unique
```

### Step 2: Add Your Projects

Edit `/app/page.tsx` in the `quests` array:

```typescript
const quests: Quest[] = [
  {
    id: 'my-project-1',
    title: 'PROJECT TITLE',
    type: 'Project Type (e.g., Smart Contract, Game, Web App)',
    description: 'A brief description of what this project does and its importance',
    status: 'in-progress', // or 'completed' or 'available'
    link: 'https://github.com/yourname/project-repo'
  },
  {
    id: 'my-project-2',
    title: 'ANOTHER PROJECT',
    type: 'Project Category',
    description: 'Description of this amazing project...',
    status: 'completed',
    link: 'https://github.com/yourname/another-project'
  },
  // Add more projects here!
];
```

**Status Meanings:**
- `'in-progress'` → Shows "⏳ ACTIVE" - current projects
- `'completed'` → Shows "✓ DONE" - finished projects
- `'available'` → Shows "◈ READY" - projects you're ready to discuss

### Step 3: Update Your Skills

Edit the `skills` array in `/app/page.tsx`:

```typescript
const skills: Skill[] = [
  { name: 'SKILL NAME', icon: '⚡' },
  { name: 'ANOTHER SKILL', icon: '🔷' },
  { name: 'RUST', icon: '🦀' },
  // ... more skills
];
```

**Tips for Icons:**
- Use emoji that represent the technology
- Keep icons consistent in size perception
- Mix visual variety (symbols, letters, objects)
- Examples:
  - JavaScript: ⚡ or 🔶
  - Python: 🐍 or 🐉
  - Rust: 🦀
  - Dojo: 🎮
  - Tools: 🔨

### Step 4: Add Your Achievements

Edit `/app/page.tsx` in the trophies section. Find the `TrophyCard` components:

```typescript
<TrophyCard
  icon="🏆"
  title="YOUR ACHIEVEMENT TITLE"
  rarity="legendary" // legendary, epic, or rare
  details="Achievement Subtitle"
  description="Detailed description of what you achieved and why it matters"
/>
```

**Rarity Levels:**
- `'legendary'` → Yellow (★ LEGENDARY) - Major achievements
- `'epic'` → Orange (★ EPIC) - Significant milestones
- `'rare'` → Orange (★ RARE) - Notable accomplishments

### Step 5: Update Links

Change the GitHub link in `components/side-menu.tsx`:

```typescript
<a
  href="https://github.com/YOUR_USERNAME"
  target="_blank"
  rel="noopener noreferrer"
  className="rpg-button w-full text-left block"
>
  ▶ GITHUB
</a>
```

---

## Styling Customization

### Changing Colors

Edit `/app/globals.css` in the `:root` section:

```css
:root {
  /* RPG Retro Color Palette */
  --rpg-dark: #1a1a2e;      /* Main background */
  --rpg-light: #d4d4d4;     /* Primary text */
  --rpg-border: #4a4a6a;    /* Borders */
  --rpg-button: #2d5a3d;    /* Button background */
  --rpg-accent: #ff6b35;    /* Highlight color */
  --rpg-text-active: #ffff00; /* Active text */
  /* ... etc ... */
}
```

**To create a themed variant:**
1. Change the main 3 colors (dark, light, accent)
2. Adjust borders and buttons to match
3. Keep text contrasts high for readability

### Font Size Adjustments

In the component CSS classes (globals.css):

```css
.rpg-button {
  font-size: 0.5rem; /* Change this */
}

.rpg-stat {
  font-size: 0.5rem; /* Or this */
}

/* Responsive adjustment */
@media (max-width: 768px) {
  .rpg-button { font-size: 0.4rem; } /* Smaller on mobile */
}
```

### Button Size Changes

```css
.rpg-button {
  @apply ... py-2 px-4 ... /* Adjust padding */
}
```

---

## Advanced Customizations

### Adding New Sections

Create a new component in `/components`:

```typescript
// components/my-section.tsx
export function MySection() {
  return (
    <div className="rpg-section">
      <div className="rpg-title">MY NEW SECTION</div>
      {/* Your content here */}
    </div>
  );
}
```

Import and use in `/app/page.tsx`:

```typescript
import { MySection } from '@/components/my-section';

// Add to section logic
{currentSection === 'my-section' && <MySection />}

// Add to menu
{ id: 'my-section', label: 'MY SECTION' }
```

### Creating Custom Animations

Add keyframes to `/app/globals.css`:

```css
@keyframes my-effect {
  0% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
  100% {
    opacity: 1;
  }
}

.my-animated-class {
  animation: my-effect 2s infinite;
}
```

### Changing Background Image

1. Generate or download a new pixel-art image
2. Save to `/public/new-bg.jpg`
3. Update `/app/globals.css`:

```css
body {
  background-image: 
    linear-gradient(...),
    url('/new-bg.jpg'); /* Change here */
}
```

---

## Content Best Practices

### Project Descriptions
- **Length**: 1-3 short sentences (fits in the card)
- **Format**: Be specific about what the project does
- **Focus**: Highlight technologies or achievements

Good:
> "Full-featured RPG built with Dojo framework. Implements real-time multiplayer using Cairo smart contracts. Deployed on Starknet."

Bad:
> "A cool project I made"

### Achievement Descriptions
- **Impact**: What was the outcome?
- **Process**: How did you accomplish it?
- **Learning**: What did you gain?

Good:
> "Hackathon Champion - Developed and deployed an innovative blockchain solution that impressed judges and community."

Bad:
> "Won a hackathon"

### Skill Names
- **All CAPS**: Matches RPG aesthetic
- **Technology**: Use official names (Solidity, not "Solidity Programming")
- **Meaningful icons**: Choose icons that represent the skill

---

## Testing & QA

### Browser Testing
1. Chrome/Edge (Desktop & Mobile)
2. Firefox (Desktop & Mobile)
3. Safari (Desktop & iOS)

### Checklist
- [ ] All projects display correctly
- [ ] Skills icons show properly
- [ ] Buttons are clickable
- [ ] Links open in new tab
- [ ] Responsive design works on mobile
- [ ] Font loads (Press Start 2P)
- [ ] Colors render accurately
- [ ] No console errors

### Performance Check
```bash
pnpm build
# Should complete without errors
```

---

## Common Issues & Solutions

### Font Not Loading
**Problem**: Press Start 2P doesn't appear
**Solution**: Check `app/layout.tsx` has the font import and `globals.css` has `@theme inline`

### Colors Look Wrong
**Problem**: Colors appear different than expected
**Solution**: 
- Clear browser cache (Ctrl+Shift+Delete)
- Check CSS variables in `:root`
- Ensure no conflicting CSS

### Layout Breaks on Mobile
**Problem**: Content overlaps or doesn't stack
**Solution**:
- Check `md:` responsive prefixes
- Verify grid columns (grid-cols-1 md:grid-cols-4)
- Test with Chrome DevTools mobile view

### Images Not Showing
**Problem**: Background or generated images don't appear
**Solution**:
- Verify image path in CSS matches `/public/` folder
- Check image file permissions
- Try clearing Next.js cache: `rm -rf .next`

---

## Deployment Checklist

Before deploying to production:

- [ ] Update all personal information
- [ ] Check all GitHub links work
- [ ] Test all buttons and navigation
- [ ] Verify responsive design
- [ ] Check accessibility (tab navigation)
- [ ] Update metadata in `layout.tsx`:
  ```typescript
  export const metadata: Metadata = {
    title: 'YOUR NAME - Developer Portfolio',
    description: 'Your professional description',
  };
  ```
- [ ] Test on production domain
- [ ] Set up analytics (optional)

---

## Tips & Tricks

### Quick Content Update
All content lives in `/app/page.tsx`. You can update quests, skills, and sections without touching components.

### Maintaining the Aesthetic
- Keep text short and impactful
- Use ALL CAPS for section titles (matches font)
- Avoid colored text (stick to theme colors)
- Keep icon choices consistent

### Adding Easter Eggs
The RPG theme is perfect for hidden content:
- Cheat code listeners (Konami code)
- Hidden sections
- Secret messages in stats
- Retro game references

### SEO Optimization
Update these in `/app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  title: 'Your Name - Developer Portfolio | Blockchain Dev',
  description: 'Explore my Web3 projects and blockchain development skills',
  // ... add more metadata
};
```

---

## Getting Help

### Resources
- Tailwind CSS Docs: https://tailwindcss.com
- Next.js Docs: https://nextjs.org
- Press Start 2P: https://fonts.google.com/specimen/Press+Start+2P

### Common Questions

**Q: Can I change the font?**
A: Yes, update it in `layout.tsx` and `globals.css`

**Q: How do I add more menu items?**
A: Edit `SideMenu` component in `components/side-menu.tsx`

**Q: Can I use it as a blog?**
A: Yes! Consider adding a "Lore" section for blog posts

**Q: How do I make it multilingual?**
A: Use Next.js i18n library or create content arrays for each language

---

## Conclusion

Your Dev Quest RPG portfolio is ready to customize! Follow these steps, and you'll have a unique, memorable way to showcase your skills. Good luck, and happy questing! 🎮

**"Press Start to Begin Your Adventure"**
