---
name: Papatantan Hospitality System
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#45464d'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#76777d'
  outline-variant: '#c6c6cd'
  surface-tint: '#565e74'
  primary: '#000000'
  on-primary: '#ffffff'
  primary-container: '#131b2e'
  on-primary-container: '#7c839b'
  inverse-primary: '#bec6e0'
  secondary: '#725c00'
  on-secondary: '#ffffff'
  secondary-container: '#fdd755'
  on-secondary-container: '#735d00'
  tertiary: '#000000'
  on-tertiary: '#ffffff'
  tertiary-container: '#171c1f'
  on-tertiary-container: '#808488'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dae2fd'
  primary-fixed-dim: '#bec6e0'
  on-primary-fixed: '#131b2e'
  on-primary-fixed-variant: '#3f465c'
  secondary-fixed: '#ffe081'
  secondary-fixed-dim: '#e8c344'
  on-secondary-fixed: '#231b00'
  on-secondary-fixed-variant: '#564500'
  tertiary-fixed: '#dfe3e7'
  tertiary-fixed-dim: '#c3c7cb'
  on-tertiary-fixed: '#171c1f'
  on-tertiary-fixed-variant: '#43474b'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  headline-md:
    fontFamily: Inter
    fontSize: 24px
    fontWeight: '600'
    lineHeight: 32px
  title-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '500'
    lineHeight: 28px
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.01em
  caption:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  base: 4px
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 40px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
---

## Brand & Style

The design system is engineered for a high-end hospitality and reservation experience. It prioritizes a sense of calm, reliability, and understated luxury. The aesthetic follows a **Corporate / Modern** style with a focus on precision and airiness.

The interface should feel architectural and organized. We use significant whitespace to allow high-quality imagery of properties to remain the focal point. The emotional response is one of "effortless transition"—moving a guest from the stress of planning to the serenity of their stay. 

Key visual principles:
- **Clarity over Decoration:** Every element serves a functional purpose.
- **Precision:** Perfect alignment and consistent mathematical scaling.
- **Sophistication:** Using high-contrast navy and gold sparingly to denote premium status.

## Colors

The palette is anchored by **Deep Navy (#0F172A)**, providing a grounding, authoritative presence for primary actions and navigation. **Warm Gold (#B59410)** is reserved for moments of delight, premium status indicators, and selected interactive highlights.

- **Primary (Deep Navy):** Use for headers, primary buttons, and active navigation states.
- **Secondary (Warm Gold):** Use for ratings, "Special Offer" badges, and subtle hover accents.
- **Surface (White / Soft Gray):** Backgrounds utilize Slate 50 (#F8FAFC) for page-level depth and pure White (#FFFFFF) for cards and interactive containers.
- **Feedback:** Error states use a crisp Red for immediate recognition, while Success states use Emerald to confirm completed reservations.

## Typography

This design system utilizes **Inter** exclusively to achieve a systematic, neutral, and highly legible interface. The scale relies on tight tracking for headings to feel premium and generous line heights for body text to ensure readability during long booking flows.

- **Headlines:** Use Bold or Semi-Bold weights. Apply slight negative letter-spacing (-0.01em to -0.02em) for titles above 24px to maintain a compact, professional look.
- **Body Text:** Always use Slate 600 (#475569) for secondary descriptions to maintain hierarchy against Slate 900 primary headers.
- **Labels:** Uppercase styling can be used sparingly for small labels (like "AVAILABILITY") to create an editorial feel.

## Layout & Spacing

The layout follows a **Fixed Grid** model on desktop (12 columns, 1280px max width) and a fluid model on mobile. A 4px baseline grid ensures vertical rhythm across all components.

- **Desktop:** 24px gutters provide ample breathing room between property cards.
- **Mobile:** Margins reduce to 16px. Vertical stacks are preferred over horizontal scrolling to maintain a clean list view of available rooms.
- **Padding:** Interactive elements (buttons, inputs) should maintain a minimum of 12px vertical and 20px horizontal padding to ensure a luxurious, uncrowded feel.

## Elevation & Depth

This design system uses **Tonal Layers** and **Ambient Shadows** to define hierarchy. Depth is used to separate "action containers" from the "canvas."

- **Level 0 (Canvas):** Soft Gray (#F8FAFC) background.
- **Level 1 (Cards):** Pure White surface with a very soft, diffused shadow (0px 4px 20px rgba(15, 23, 42, 0.05)).
- **Level 2 (Modals/Dropdowns):** Pure White surface with a more pronounced shadow (0px 10px 30px rgba(15, 23, 42, 0.1)).
- **Outlines:** Use a 1px border of Slate 200 (#E2E8F0) for form fields and inactive states instead of shadows to keep the UI looking sharp and clinical.

## Shapes

The shape language is **Soft**. We avoid aggressive rounding (pills) to maintain a professional, corporate hospitality aesthetic. 

- **Standard Radius:** 0.25rem (4px) for small components like checkboxes and small buttons.
- **Large Radius:** 0.5rem (8px) for property cards and main reservation containers.
- **Buttons:** Strictly 4px corners to reflect the structured nature of high-end hotel branding.

## Components

### Buttons
- **Primary:** Deep Navy background, White text. No border.
- **Secondary:** White background, Deep Navy border (1px), Deep Navy text.
- **Tertiary:** Transparent background, Gold text, Semi-bold weight. Used for "View Details."

### Cards
- Property and Room cards must feature a 1:1 or 4:3 aspect ratio image at the top.
- Content padding within cards should be a consistent 24px (lg spacing).
- Hover state: The ambient shadow increases slightly in intensity, and the image may have a subtle 1.05x scale effect.

### Form Fields
- Labels are always positioned above the field in Slate 900, Semi-bold, 14px.
- Inputs use a 1px Slate 200 border. On focus, the border changes to Deep Navy with a 2px outer glow of Navy at 10% opacity.
- Validation: Error messages appear 4px below the input in Red (#DC2626) with a 12px font size.

### Navigation Bar
- Height: 80px. 
- Background: White with a subtle bottom border of Slate 100.
- Primary Logo: Deep Navy.
- Navigation Links: Slate 600, 14px, Medium weight. Gold underline (2px) on active state.

### Chips/Badges
- Used for amenities (e.g., "Free Wi-Fi", "Pool"). 
- Styling: Soft Gray background, Slate 600 text, 4px radius, 12px font size.