# Dev Quest RPG - Quick Start Guide

Get your retro RPG portfolio running in 3 minutes! ⚡

---

## 1️⃣ Install & Run (2 minutes)

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev
```

Visit `http://localhost:3000` 🎮

---

## 2️⃣ Customize Your Content (3 minutes)

Open `app/page.tsx` and update these 3 arrays:

### Update Your Quests (Projects)
```typescript
const quests: Quest[] = [
  {
    id: 'my-project',
    title: 'PROJECT NAME',
    type: 'Your Project Type',
    description: 'What your project does',
    status: 'in-progress', // or 'completed'
    link: 'https://github.com/yourname/repo'
  }
];
```

### Update Your Skills
```typescript
const skills: Skill[] = [
  { name: 'SKILL NAME', icon: '⚡' },
  { name: 'ANOTHER', icon: '🔷' }
];
```

### Update Player Stats
In `components/player-stats.tsx`, change:
- NAME
- CLASS
- GUILD
- ABILITIES (4 bullet points)
- BIOGRAPHY

### Update Achievements
In `app/page.tsx`, modify the `TrophyCard` components:
```typescript
<TrophyCard
  icon="🏆"
  title="YOUR ACHIEVEMENT"
  rarity="legendary"
  details="Details"
  description="Description of your win"
/>
```

---

## 3️⃣ Deploy to Vercel (30 seconds)

```bash
vercel
```

Your portfolio is now live! Get your unique URL. 🚀

---

## 🎮 That's It!

Your retro RPG portfolio is ready to impress. The design is complete, just customize the content.

### What You Have
✅ Authentic 16-bit SNES/GBA aesthetic
✅ Press Start 2P pixel font
✅ Full RPG menu interface
✅ 4 portfolio sections
✅ Responsive design
✅ Interactive buttons
✅ Dark pixel-art background
✅ Professional documentation

### Next Steps
1. Update your info in `app/page.tsx`
2. Run locally to preview: `pnpm dev`
3. Deploy: `vercel`
4. Share your unique URL!

---

## 📖 Want More Details?

- **Customization**: See `SETUP_GUIDE.md`
- **Design Philosophy**: See `DESIGN_OVERVIEW.md`
- **Complete Overview**: See `README.md`
- **What Was Built**: See `IMPLEMENTATION_SUMMARY.md`

---

## 🆘 Quick Troubleshooting

**Font doesn't look pixelated?**
- Clear browser cache: Ctrl+Shift+Delete
- Refresh page: Ctrl+F5

**Colors don't match?**
- Check your browser's color profile
- Clear cache again
- Try a different browser

**Mobile layout broken?**
- Check responsive design in Chrome DevTools
- Width should be 100% at 320px width

**GitHub links not working?**
- Update URLs in `app/page.tsx`
- Make sure links start with `https://`

---

## 💡 Pro Tips

1. **Use ALL CAPS** for skill names and project titles (matches the font)
2. **Keep descriptions short** (1-3 sentences max)
3. **Choose meaningful icons** for skills (emoji only)
4. **Status indicators matter**:
   - `in-progress` = Current work
   - `completed` = Finished projects
   - `available` = Ready to discuss

---

## 🎯 Content Tips

### Killer Quests (Projects)
```
GOOD:
"Built Starknet RPG with Dojo framework. Real-time multiplayer mechanics. 
Deployed on mainnet with 50+ concurrent players."

BAD:
"A cool project I made"
```

### Amazing Skills
```
GOOD:
SOLIDITY ⚡  (with matching icon)
CAIRO 🔷     (purple for Starknet)
DOJO 🎮      (game icon for game engine)

BAD:
Solidity     (wrong case, no icon)
smart-contracts  (too generic)
```

### Legendary Achievements
```
GOOD:
Icon: 🏆
Title: SOLANA STUDENTS AFRICA HACKATHON
Rarity: legendary
Description: "Won first place for innovative blockchain solution that 
impressed judges and enabled my career transition into Web3."

BAD:
Title: Hackathon
Description: "Won a hackathon"
```

---

## 🚀 Deployment Checklist

Before going live, verify:

- [ ] All project links work
- [ ] Skills list is complete
- [ ] Achievements are impressive
- [ ] Stats are accurate
- [ ] No typos in descriptions
- [ ] Images load locally (`pnpm dev`)
- [ ] Mobile view looks good
- [ ] Colors look right
- [ ] GitHub link points to your profile

---

## 📊 File You'll Edit

**Main file for content**: `app/page.tsx`

This file contains:
- `quests` array - Your projects
- `skills` array - Your technologies
- Menu navigation logic
- Section display logic

**Additional edits**: 
- `components/player-stats.tsx` - Your character stats
- `app/globals.css` - Colors/fonts (optional)

---

## 🎮 You're Ready!

```bash
pnpm dev          # See it locally
pnpm build        # Verify it builds
vercel            # Deploy it
```

**Share your portfolio and get noticed!** 🌟

---

**"Press Start to Begin Your Adventure!"** 🎮✨

*Your unique RPG portfolio is waiting. Go customize it and show the world what you've built!*
