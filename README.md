# Monetunes hero: React + Tailwind concept

```powershell
npm install
npm run dev          # local dev server
npm run lint         # ESLint + react-hooks + jsx-a11y
npm run format:check # Prettier formatting check
npm run build        # single self-contained dist/index.html
```

## Project structure

```text
public/                       # static favicons (32x32, 192x192)
src/
  App.tsx                     # top-level app shell, query wiring & MotionConfig
  main.tsx                    # React root mount
  index.css                   # Tailwind v4 tokens & CSS keyframes
  types/
    index.ts                  # shared TypeScript interfaces & union types
  assets/                     # bundled Monetunes & society PNG logos
  data/
    navigation.ts             # typed nav, useCases, calculator & version options
    societies.ts              # typed society lists, captions & radar blip configs
    mapData.json              # precomputed world-map dot path & 66 pins
  hooks/
    useBodyScrollLock.ts      # locks body scroll for open mobile drawer
    useClickOutside.ts        # outside-pointer dismissal
    useCycle.ts               # reduced-motion-aware interval stepper
    useDocumentVisible.ts     # tracks active browser tab (!document.hidden)
    useEscapeKey.ts           # Escape key listener
    useVisible.ts             # viewport + browser-tab visibility hook
    useVisualVariant.ts       # hero tab state & URL query/popstate sync
  utils/
    cn.ts                     # clsx + tailwind-merge class utility
    utility.ts                # polarToPercent, toPercent, statusFor, buildLoginUrl, lit
  pages/
    HomePage.tsx              # main landing page composition
  components/
    common/
      BrandMark.tsx           # white Monetunes emblem
      StatusPill.tsx          # animated scanning status pill
      VisualFrame.tsx         # shared entrance frame, caption & footer slot
    layout/
      Header.tsx              # navigation bar
      UseCasesDropdown.tsx    # click-triggered Use Cases dropdown menu
      MobileMenu.tsx          # responsive mobile drawer
      VersionSwitcher.tsx     # bottom-left tab switcher
    sections/
      Hero.tsx                # headline, copy, search, visual switcher host
      SearchForm.tsx          # artist / Spotify search input with ?q= login handoff
      SocietyMarquee.tsx      # 200+ societies marquee strip
    concepts/
      RoyaltyNetwork.tsx      # Original hub-and-spoke visual (default)
      WorldMap.tsx            # Map concept visual (mobile-friendly pin details)
      Radar.tsx               # Radar concept visual
index.html                    # Vite HTML entry shell
```

## Visual variants

Use the bottom-left [`VersionSwitcher`](src/components/layout/VersionSwitcher.tsx) or query/env overrides (`?v=network|map|b` or `VITE_VARIANT`) to switch between:

- **Original** (`RoyaltyNetwork`) — default
- **Map concept** (`WorldMap`)
- **Radar concept** (`Radar`)
