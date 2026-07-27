---
name: waldlust-design
description: Use this skill to generate well-branded interfaces and assets for Waldlust (발트루스트), a Korean café ordering / gifting / coupon / stamp app, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Quick map:
- `styles.css` → the one stylesheet to link; it @imports everything in `tokens/`.
- `tokens/` → colors, spacing, radius, type sizes (all Figma Variables + theme modes) and the webfont setup.
- `components/` → 34 React primitives (Button, TextField, ProductCard, CouponCard, GiftCard, BottomNavigation, …). `<Name>.d.ts` documents props; `<Name>.prompt.md` gives a one-line usage.
- `assets/icons/` → `<Icon name="Home24" size={24} />`, 64 stroke glyphs.
- `guidelines/` → foundation specimen cards. `ui_kits/mobile-app/` → a full interactive app example to copy patterns from.
