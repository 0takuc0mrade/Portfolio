# Dev Quest RPG - Visual Reference Guide

A visual walkthrough of your portfolio structure and design.

---

## 📐 Layout Structure

```
┌─────────────────────────────────────────────────────────┐
│                    GAME HEADER                          │
│           ★ DEV QUEST RPG PORTFOLIO ★                  │
│                  WELCOME HERO                           │
│   Enter the realm of blockchain game development        │
└─────────────────────────────────────────────────────────┘

┌──────────────┬───────────────────────────────────────────┐
│              │                                           │
│    MENU      │      CONTENT AREA                         │
│              │      (Changes based on selection)         │
│  ▶ STATS     │                                           │
│  ▶ QUESTS    │  ┌─────────────────────────────────────┐ │
│  ▶ INVENTORY │  │  PLAYER 1 STATS                     │ │
│  ▶ TROPHIES  │  │  NAME: SMART CONTRACT WARRIOR      │ │
│  ▶ GITHUB    │  │  CLASS: SMART CONTRACT DEV         │ │
│              │  │  LEVEL: 99                         │ │
│              │  │  ...                                │ │
│              │  └─────────────────────────────────────┘ │
│              │                                           │
└──────────────┴───────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────┐
│               FOOTER SECTION                            │
│   ★ ★ ★ PRESS START TO BEGIN YOUR ADVENTURE ★ ★ ★    │
└─────────────────────────────────────────────────────────┘
```

---

## 🎨 Color System

### Primary Colors
```
Dark Navy       #1a1a2e
████████████████████  Main background

Orange Accent   #ff6b35
████████████████████  Interactive elements

Light Gray      #d4d4d4
████████████████████  Primary text
```

### Supporting Colors
```
Border Purple   #4a4a6a  Borders & dividers
████████████████████

Button Green    #2d5a3d  Button backgrounds
████████████████████

Neon Yellow     #ffff00  Active/highlighted text
████████████████████

Muted Gray      #888888  Secondary text
████████████████████
```

---

## 📝 Typography Hierarchy

```
┌─────────────────────────────────────┐
│    DEV QUEST RPG PORTFOLIO          │  0.75rem | Press Start 2P
│       (Main Section Title)          │  Letter-spacing: 0.1em
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│  ▶ QUEST TITLE                      │  0.5rem | Press Start 2P
│  [Quest Type]                       │  0.35rem
└─────────────────────────────────────┘

This is body text describing your project  0.4rem | Press Start 2P
in more detail and giving context...

Small footer text                         0.35rem | Press Start 2P
```

---

## 🎮 Component Breakdown

### Menu Button States

```
INACTIVE STATE:
┌─────────────────┐
│ ▶ STATS        │  bg: #2d5a3d
│ border: 4px    │  color: #d4d4d4
└─────────────────┘  shadow: 4px 4px

HOVER STATE:
┌─────────────────┐
│ ▶ STATS        │  bg: #ff6b35
│ border: 4px    │  color: #1a1a2e
└─────────────────┘  shadow: 2px 2px
                    (translate: 2px 2px)

ACTIVE STATE:
┌─────────────────┐
│ ▶ STATS        │  bg: #ff6b35
│ border: 4px    │  color: #1a1a2e
└─────────────────┘  shadow: 0px 0px
                    (translate: 4px 4px)
```

### Quest Card Layout

```
┌──────────────────────────────────────────────┐
│ ▶ QUEST TITLE              ⏳ ACTIVE        │
│ [Quest Type]                                 │
├──────────────────────────────────────────────┤
│ Quest description text goes here and can    │
│ span multiple lines explaining what the     │
│ project is about and its importance.        │
├──────────────────────────────────────────────┤
│        [START QUEST]                         │
│     (Links to GitHub)                        │
└──────────────────────────────────────────────┘

Status Indicators:
⏳ ACTIVE     = in-progress
✓ DONE        = completed
◈ READY       = available
```

### Stat Display Format

```
┌──────────────────────────────┐
│ NAME:                        │  0.5rem label
│ SMART CONTRACT WARRIOR       │  0.5rem value (yellow)
├──────────────────────────────┤  Row bg alternates
│ CLASS:                       │  Darkens on even rows
│ SMART CONTRACT DEV           │
├──────────────────────────────┤
│ LEVEL:                       │
│ 99                           │
├──────────────────────────────┤
│ STATUS:                      │
│ ACTIVE                       │  (Orange text)
└──────────────────────────────┘
```

### Skill Grid (3 columns on desktop)

```
MOBILE (1-2 columns)          DESKTOP (3 columns)

┌─────────────┐              ┌─────────────┬─────────────┬─────────────┐
│   ⚡        │              │   ⚡        │   🔷        │   🦀        │
│  SOLIDITY   │              │  SOLIDITY   │   CAIRO     │    RUST     │
└─────────────┘              │             │             │             │
                             └─────────────┴─────────────┴─────────────┘
┌─────────────┐              
│   🔷        │              ┌─────────────┬─────────────┬─────────────┐
│   CAIRO     │              │   🎮        │   🔨        │    ⛓️       │
└─────────────┘              │   DOJO      │  FOUNDRY    │   WEB3.JS   │
                             │             │             │             │
                             └─────────────┴─────────────┴─────────────┘
```

### Trophy Card Rarity Levels

```
LEGENDARY (Yellow)              EPIC (Orange)                RARE (Orange)
┌─────────────────────────────┐ ┌──────────────────────────┐ ┌──────────────────────────┐
│ 🏆 ACHIEVEMENT TITLE        │ │ ⭐ ACHIEVEMENT TITLE   │ │ 🎮 ACHIEVEMENT TITLE   │
│ FIRST PLACE VICTORY          │ │ DEPLOYMENT MILESTONE    │ │ TOURNAMENT VICTORIES    │
├─────────────────────────────┤ ├──────────────────────────┤ ├──────────────────────────┤
│ ★ LEGENDARY                 │ │ ★ EPIC                 │ │ ★ RARE                 │
│                              │ │                        │ │                        │
│ Description of achievement   │ │ Description text...    │ │ Description text...    │
│ and why it matters...        │ │                        │ │                        │
└─────────────────────────────┘ └──────────────────────────┘ └──────────────────────────┘
```

---

## 📱 Responsive Breakpoints

### Mobile (< 768px)

```
┌─────────────────┐
│   HEADER        │
├─────────────────┤
│     MENU        │
│  ▶ STATS       │
│  ▶ QUESTS      │
│  ▶ INVENTORY   │
│  ▶ TROPHIES    │
│  ▶ GITHUB      │
├─────────────────┤
│   CONTENT       │
│   (Full width)  │
│                 │
├─────────────────┤
│     FOOTER      │
└─────────────────┘

Single column layout, stacked vertically
```

### Tablet (768px - 1024px)

```
┌──────────────────────────────┐
│         HEADER               │
├──────┬───────────────────────┤
│ MENU │      CONTENT          │
│      │     (2-3 cols)        │
├──────┴───────────────────────┤
│           FOOTER             │
└──────────────────────────────┘

Menu on left, content on right
```

### Desktop (> 1024px)

```
┌─────────────────────────────────────┐
│            HEADER                   │
├─────────┬──────────────────────────┤
│  MENU   │      CONTENT (3 cols)    │
│ (1 col) │    + Sidebar Effects     │
├─────────┴──────────────────────────┤
│              FOOTER                 │
└─────────────────────────────────────┘

Optimal layout with proper spacing
```

---

## 🎬 Animation Effects

### Button Press Animation

```
NORMAL           HOVER            PRESSED
Position: 0,0    Position: 2,2    Position: 4,4
Shadow: 4px      Shadow: 2px      Shadow: 0px

Visual Effect: Simulates physical button press
Timing: 75ms (snappy response)
```

### Hover Effects

```
QUEST CARD:
- Border changes to orange glow
- Shadow increases
- Inset shadow appears

SKILL ITEM:
- Color transitions to orange
- Text color changes
- Subtle glow effect

SCANLINE EFFECT:
- Constant subtle horizontal/vertical lines
- Creates CRT monitor feel
- Very light opacity (8%)
```

---

## 🔤 Font Sizing Reference

```
Display Size | CSS Class        | Use Case
─────────────┼──────────────────┼──────────────────────
0.75rem      | .rpg-title       | Section headers
0.5rem       | .rpg-stat-label  | Stat labels
0.5rem       | Quest card title | Project names
0.45rem      | .rpg-skill-item  | Skill names
0.4rem       | Body text        | Descriptions
0.35rem      | Body text        | Small details
0.3rem       | Footer text      | Footer message
0.25rem      | Footer           | Tagline
```

---

## 🖼️ Background Effect Layers

```
Layer 1: Base Color
#1a1a2e (Dark navy solid)

Layer 2: Background Image
/public/pixel-forest-bg.jpg (Dark forest)
Position: Fixed, no repeat

Layer 3: Overlay
rgba(26, 26, 46, 0.85) (Semi-transparent dark)
Maintains text readability while keeping mood

Layer 4: Scanlines
Repeating pattern (2px + 2px) 
Horizontal + Vertical (2px lines)
Opacity: 8%
Effect: CRT monitor scanlines
```

---

## 🎯 Spacing System

```
Button Padding:       py-2 px-4  (Tailwind units)
Container Padding:    p-4        (Standard boxes)
Gap Between Items:    gap-2, gap-3, gap-4
Card Padding:         p-3, p-4
Border Width:         border-4   (RPG boxes)
                      border-3   (Skill items)
                      border-2   (Stats)
                      border-t-4 (Section dividers)

Max Width Container:  max-w-5xl  (Standard 80ch width)
Breakpoint:           md:        (768px)
```

---

## 🎨 Visual Consistency Rules

### All Borders
- No border-radius (all 0)
- Solid colors only
- Dark purple (#4a4a6a) primary
- Orange (#ff6b35) for active/hover

### All Shadows
- Format: `4px 4px 0px rgba(0,0,0,0.8)`
- No blur (0px blur value)
- Sharp drop shadow effect
- Adjusts on interaction (2px, 0px)

### All Text
- Press Start 2P font only
- All caps for titles/labels
- Color from palette only
- No custom colors

### All Interactions
- Translate on hover/press
- Color shift (green → orange)
- Shadow adjustment
- Smooth transitions (75ms)

---

## 📊 Design Token Quick Reference

```
--rpg-dark:           #1a1a2e
--rpg-light:          #d4d4d4
--rpg-border:         #4a4a6a
--rpg-button:         #2d5a3d
--rpg-button-dark:    #1a3d2a
--rpg-accent:         #ff6b35
--rpg-accent-light:   #ffa500
--rpg-text-muted:     #888888
--rpg-text-active:    #ffff00
```

---

## 🚀 Asset Management

### Images
- Located: `/public/pixel-forest-bg.jpg`
- Format: JPG (optimized)
- Rendering: `pixelated` + `crisp-edges`
- Size: Full viewport
- Position: Fixed (no scroll)

### Fonts
- Source: Google Fonts
- Font: Press Start 2P
- Subset: Latin only
- Weight: 400 (bold not available)
- Fallback: None (monospace base)

### Icons
- Type: Emoji only
- No image icons
- Consistent sizing
- Meaningful choices

---

## ✅ Quality Checklist

Visual Design:
- ✅ All borders are 4px+ thick
- ✅ All shadows are sharp (0px blur)
- ✅ All text is Press Start 2P
- ✅ All colors from palette
- ✅ All interactions have animations
- ✅ Scanline effect visible
- ✅ Responsive layout works
- ✅ Mobile view optimized

User Experience:
- ✅ Buttons clearly clickable
- ✅ Menu navigation intuitive
- ✅ Status indicators clear
- ✅ Text is legible
- ✅ Hover states obvious
- ✅ Active states highlighted
- ✅ Loading states handled
- ✅ Links open correctly

---

**Use this guide as a reference when customizing your portfolio!**

For more details, see:
- DESIGN_OVERVIEW.md - Philosophy & decisions
- SETUP_GUIDE.md - Customization instructions
- README.md - General overview
