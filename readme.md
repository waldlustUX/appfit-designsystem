# Waldlust Design System

A mobile-first component & token system for **Waldlust (발트루스트)** — a Korean café ordering, gifting, coupon, stamp and prepaid-card app (with kiosk / table-order / PC / tablet responsive modes). Rebuilt from the attached Figma file **“[디자인시스템] 모바일_웹 Component.fig”**.

> **Source:** the Figma file was mounted read-only and materialized here. Token values, component specs and icon geometry were extracted directly from it — they win over any resemblance to a public library. The file’s own copy (kakao channel “발트루스트”, café menu, gifting flows) identifies the brand; the reader is not assumed to have Figma access.

---

## What’s inside

- `styles.css` — the single entry point consumers link. It only `@import`s the token + font files below.
- `tokens/` — `fonts.css` (webfont loading + family aliases), `fig-tokens.css` (204 Figma Variables, all theme modes), `typography.css` (type-ramp helper classes), `fig-typography.css` (empty — the source defines no named text styles).
- `components/` — 40 React UI primitives grouped by concern (see index below). Each has `<Name>.jsx` + `<Name>.d.ts` + a `@dsCard` demo HTML per directory.
- `assets/icons/` — `Icon.jsx` + `icon-data.js`: 64 stroke icons rendered via `<Icon name="…" size={24} />`.
- `assets/images/` — sample café photography / banners copied from the source (generic, not brand marks).
- `guidelines/` — foundation specimen cards (Colors / Type / Spacing / Brand).
- `ui_kits/mobile-app/` — interactive click-through of the café app (home → order sheet → wallet).
- `thumbnail.html` — homepage tile. `SKILL.md` — Agent-Skill wrapper.

## Component index (40)

**Actions** — `Button`, `PaymentButton`, `FloatingActionButton`
**Forms** — `TextField`, `TextArea`, `SearchField`, `Selectbox`, `Checkbox`, `RadioButton`, `Switch`, `AmountCtrl`
**Data display** — `Badge`, `SquareBadge`, `Chip`, `Progress`, `Divider`
**Navigation** — `Header`, `Tab`, `Accordion`, `BottomNavigation`, `Footer`, `Pagination`, `StatusBarIPhone`
**Feedback** — `Toast`, `Snackbar`, `Tooltip`, `Banner`, `Dialog`, `BottomSheet`, `Dim`
**Content** — `ProductCard`, `ListRow`, `Thumbnail`, `CouponCard`, `GiftCard`, `Barcode`, `Bill`
**Date** — `DatePicker`, `Calendar24`
**Iconography** — `Icon` (64-glyph set)

Consume via `const { Button } = window.MobileWebComponentDesignSystem_3953c8` after loading `_ds_bundle.js`.

### Intentional additions
- **`Icon`** — a thin wrapper over the extracted glyph data (the source ships icons as individual Figma components; one `<Icon>` API is easier to consume). No other components were invented — the inventory mirrors the Figma component sets.
- **`GiftCard` / `Barcode`** are clean rebuilds of the source’s prepaid-card face and membership-barcode blocks; the barcode bars are generated (the source used a bitmap).

---

## CONTENT FUNDAMENTALS

Copy is **Korean, polite-formal (합니다/해요체)**, concise and transactional. It speaks *to* the user about their orders, points and gifts without a strong first-person brand voice.

- **Tone:** calm, warm, service-oriented. Short noun phrases for labels (`주문내역`, `내 쿠폰`, `스탬프`), full polite sentences for guidance (`매장에서 픽업 시 알림을 보내드립니다.`).
- **Casing:** Korean has no case; Latin/among UI uses Title or UPPER for tags (`BEST`, `NEW`, `Take-Out`). Numerals are grouped with commas and suffixed with `원`, `P`, `개` (`4,500원`, `1,250P`, `7/10`).
- **Person:** addresses the user as an implied “you”; brand rarely says “we”. Errors are neutral and instructive (`유효하지 않은 코드입니다`), not apologetic.
- **Emoji:** none. Status is carried by semantic color + icons, never emoji.
- **Vibe:** a neighbourhood café that is quietly premium — earthy, unhurried, trustworthy.

Examples from the file: `본 상품권은 현금과 교환되지 않습니다.` · `오늘 하루 열지 않기` · `포인트/스탬프 소멸 예정!` · `새 선물 등록`.

---

## VISUAL FOUNDATIONS

**Color.** The identity is a **warm mocha** primary `rgb(196,131,114)` (`--color-core-primary-002`) with a pressed/darker `rgb(132,102,94)` and soft tints `rgb(240,224,220)` / `rgb(243,230,227)`. Neutrals are a **warm gray ramp** (000 `#fff` → 001 `252,250,248` → … → 007 `80,74,70` → 009 `17,15,13`); a parallel **cool gray ramp** powers the optional cool theme. Semantics: red `232,18,18`, green `22,151,63`, blue `35,121,212`, each with a pale surface tint. Backgrounds layer three warm off-whites: `pure` (#fff), `base` (`252,250,248`), `raised` (`243,240,237`). **Max one accent** — the mocha does the heavy lifting; everything else is neutral.

**Type.** `Pretendard` for all UI (Regular 400 / Medium 500 / SemiBold 600 / Bold 700), `Spoqa Han Sans Neo` for prices & numerals, `Inter` for mono/barcode strings. Ramp (mobile): display 22, headline 20, title 16, body 16, body-long 14, label 12, label-s 9 — each scales up under `[data-mode="pc"]` / `kiosk`. Tight tracking on large text (−0.01 to −0.02em), line-height 1.4–1.6.

**Spacing.** 4 / 8 / 16 / 20 / 24 / 40 / 64 scale (`--spacing-*`). Screen frame padding 16 (mobile) → 40 (PC/kiosk). Component internal padding is mostly 8 and 16.

**Radius.** 4 (xs, badges) · 8 (s, fields/toasts) · 12 (m, cards/FAB/sheets) · 16 (l, gift card) · 20 (xl, buttons) · 1000 (full, chips/switch/stepper). Buttons are notably round (20px on a 56px tall control).

**Borders & shadows.** Hairlines use `1px` inset (`box-shadow: inset 0 0 0 1px var(--border-default)`) rather than CSS borders on interactive fills. Elevation is soft and low: `0 0 4px rgba(0,0,0,0.14)` (FAB, product tile), `0 2px 16px rgba(0,0,0,0.14)` (toast), `0 4px 4px rgba(0,0,0,0.25)` (tooltip). No hard/large drop shadows.

**Surfaces & cards.** Cards are white on the `base` off-white page, radius 12, a faint inset hairline + soft shadow. Product thumbnails sit on white rounded-12 tiles. Section breaks use an 8px filled `base` band (`Divider variant="block"`) between major blocks and 1px hairlines between rows.

**Backgrounds / imagery.** Photography is warm and appetite-forward (coffee, pastries) — no cool/B&W treatment, no grain. Promo banners are full-bleed rounded-8 images with a translucent pagination pill. No gradients as backgrounds (flat fills only); the prepaid card is a flat mocha field.

**Transparency & blur.** Sparse: a 50% black scrim (`--surface-background-dim`) behind modals/sheets; translucent dark pills over imagery. No glassmorphism/backdrop-blur.

**Motion.** Restrained and quick — 120–160ms ease on background/opacity/transform (button press, switch knob, chevron rotate, tab underline, progress fill 240ms). No bounces, no long fades. Overlays anchor to bottom (sheets) or center (dialog).

**Interaction states.** Hover/press darken the mocha toward `--surface-button-pressed`; disabled drops to a warm-gray fill with muted text. Selection is expressed by a **dark fill** (checkbox/radio use `--icon-default`, not the accent) or the soft mocha tint + mocha text (chips, selected tab is dark underline). Unselected icons are warm-gray `005`, disabled `003/004`.

**Layout rules.** Mobile canvas 360–390px. Fixed `Header` (56px) on top, fixed `BottomNavigation` (with 8px safe-area pad) on bottom, scrolling content between. Full-width `PaymentButton` bars pin to the bottom of sheets/checkout.

---

## ICONOGRAPHY

- **System:** a bespoke 64-glyph **stroke** set (not an off-the-shelf library). PascalCase names with a size suffix — `Home24`, `Search24`, `ArrowRight16`. 24px and 16px frames, 2px inner padding, **stroke weight 2px @24 / 1.4px @16**, centered.
- **Delivery:** extracted to `assets/icons/icon-data.js` and rendered with `<Icon name="…" size={24} />`. Single-color, painted with `currentColor` — recolor via CSS `color`.
- **Coverage:** navigation & chevrons, commerce (Cart, Coupon, Stamp, Gift, Coin, Barcode), account/util (Bell, Setting, Location, Calendar, CustomerService, Filter, Refresh), status (Sucess16, Error16, Notice16, Information), and social (Naver, Instagram, Youtube, Facebook).
- **Emoji / unicode:** never used as icons.
- **Notes:** two source glyphs had no decodable vector geometry — `Pin24` (boolean union) is approximate and `Null24` was omitted. Flag if you need them refined.

---

## Caveats

- **Fonts** (Pretendard, Spoqa Han Sans Neo, Inter) load from public CDNs — no binaries ship in the project. If you need offline/self-hosted fonts, upload the files and swap the `@import`s in `tokens/fonts.css`.
- **No logo/brand mark** exists in the source, so the wordmark renders in type (`WALDLUST` / `발트루스트`). Provide a real logo to replace it.
- Component specs (radii, paddings, colors, type sizes) are copied verbatim from the Figma; nothing snapped to a grid.
