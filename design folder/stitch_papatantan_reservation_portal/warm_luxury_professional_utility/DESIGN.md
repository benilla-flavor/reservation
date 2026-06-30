---
name: Warm Luxury & Professional Utility
colors:
  surface: '#fdf7ff'
  surface-dim: '#ded8e0'
  surface-bright: '#fdf7ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f8f2fa'
  surface-container: '#f2ecf4'
  surface-container-high: '#ece6ee'
  surface-container-highest: '#e6e0e9'
  on-surface: '#1d1b20'
  on-surface-variant: '#494551'
  inverse-surface: '#322f35'
  inverse-on-surface: '#f5eff7'
  outline: '#7a7582'
  outline-variant: '#cbc4d2'
  surface-tint: '#6750a4'
  primary: '#4f378a'
  on-primary: '#ffffff'
  primary-container: '#6750a4'
  on-primary-container: '#e0d2ff'
  inverse-primary: '#cfbcff'
  secondary: '#63597c'
  on-secondary: '#ffffff'
  secondary-container: '#e1d4fd'
  on-secondary-container: '#645a7d'
  tertiary: '#765b00'
  on-tertiary: '#ffffff'
  tertiary-container: '#c9a74d'
  on-tertiary-container: '#503d00'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#e9ddff'
  primary-fixed-dim: '#cfbcff'
  on-primary-fixed: '#22005d'
  on-primary-fixed-variant: '#4f378a'
  secondary-fixed: '#e9ddff'
  secondary-fixed-dim: '#cdc0e9'
  on-secondary-fixed: '#1f1635'
  on-secondary-fixed-variant: '#4b4263'
  tertiary-fixed: '#ffdf93'
  tertiary-fixed-dim: '#e7c365'
  on-tertiary-fixed: '#241a00'
  on-tertiary-fixed-variant: '#594400'
  background: '#fdf7ff'
  on-background: '#1d1b20'
  surface-variant: '#e6e0e9'
typography:
  display-luxury:
    fontFamily: Playfair Display
    fontSize: 48px
    fontWeight: '600'
    lineHeight: '1.2'
  headline-lg:
    fontFamily: Playfair Display
    fontSize: 32px
    fontWeight: '500'
    lineHeight: '1.3'
  headline-lg-mobile:
    fontFamily: Playfair Display
    fontSize: 28px
    fontWeight: '500'
    lineHeight: '1.3'
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: '1.6'
  admin-data:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '500'
    lineHeight: '1.4'
    letterSpacing: -0.01em
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.0'
    letterSpacing: 0.08em
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  client: '{''margin'': ''2.5rem'', ''gutter'': ''1.5rem'', ''stack'': ''4rem''}'
  admin: '{''margin'': ''1rem'', ''gutter'': ''0.75rem'', ''stack'': ''1.5rem''}'
---

## Brand & Style

This design system establishes a dual-mode visual language tailored for high-end hospitality. 

**Client-Facing (Warm Luxury):** The guest experience is rooted in a "Modern Organic" aesthetic. It prioritizes emotional resonance through tactile metaphors, generous negative space, and a high-contrast editorial feel. The mood is serene, exclusive, and welcoming, mimicking the physical experience of a luxury boutique hotel.

**Admin/Management (Professional Utility):** The staff experience shifts to "Corporate Minimalist." It focuses on operational efficiency, data density, and rapid cognitive processing. The aesthetic is clean, systematic, and reliable, ensuring that critical information is never obscured by stylistic flourishes.

## Colors

The palette is bifurcated to serve the distinct psychological needs of guests versus staff.

### Client-Facing
- **Creamy White (#FDFCF8):** Used for primary backgrounds to create a warm, breathable atmosphere.
- **Deep Charcoal (#1A1A1A):** Used for primary text and high-impact structural elements.
- **Refined Gold (#D4AF37):** Reserved for interactive cues, call-to-action highlights, and premium signifiers.

### Admin/Management
- **Slate 900 (#0F172A):** Provides high-contrast legibility for data-heavy views.
- **Cool Gray (#F8FAFC):** Applied to sidebars and secondary containers to reduce visual fatigue.
- **Functional Accents:** Vibrant Green, Amber, and Red are used strictly for status indicators (Occupied, Maintenance, Overdue) to guide the eye toward action.

## Typography

The typographic system balances editorial elegance with functional clarity.

- **Guest Experience:** Utilizes **Playfair Display** for all headlines and display text. The high stroke contrast of the serif evokes a sense of heritage and luxury. This is paired with **Inter** for body copy to ensure effortless readability on mobile devices.
- **Admin Experience:** Relies exclusively on **Inter**. Font sizes are stepped down (14px base) to allow for dense table layouts and dashboard widgets without sacrificing legibility. 
- **Hierarchy:** Use `label-caps` for room categories (e.g., DELUXE SUITE) and `admin-data` for status-critical information like check-in times or guest counts.

## Layout & Spacing

This design system uses a dual spacing rhythm to dictate the "pace" of the user interaction.

**Client-Facing (Relaxed Rhythm):**
- **Fluid Grid:** 12-column layout with expansive margins (40px+) to frame content like art in a gallery.
- **Padding:** Vertical spacing is generous to create a sense of calm. Sections should be separated by `stack-luxury` (64px+) tokens.

**Admin/Management (Efficient Rhythm):**
- **Fixed Sidebar / Fluid Content:** A 280px navigation rail stays fixed while data tables expand to fill the viewport.
- **Density:** Spacing is tightened by 50% compared to the client view. Grids use narrow gutters to keep related data points physically close for rapid scanning.

## Elevation & Depth

Visual hierarchy is managed through atmospheric depth rather than traditional shadows.

- **Client-Facing:** Uses **Tonal Layers**. Elements sit on the Creamy White background with subtle, extra-diffused shadows (e.g., `0 20px 40px rgba(26,26,26,0.04)`). Large images of property amenities should appear slightly recessed or inset to feel integrated into the "walls" of the digital space.
- **Admin/Management:** Uses **Low-Contrast Outlines**. Depth is created using 1px borders in `Slate 200` rather than shadows. This minimizes visual noise in data-heavy environments. Background blurs are used sparingly for modal overlays to keep the staff focused on the task at hand.

## Shapes

The shape language reflects the contrast between comfort and precision.

- **Client-Facing:** Features large, sweeping radii (16px and up). Buttons and card containers should feel soft and inviting. Image containers for rooms should use the maximum `rounded-xl` token to mimic organic, architectural curves.
- **Admin/Management:** Utilizes a standard 8px radius. This "Soft" setting maintains a modern feel but allows for more efficient tiling of cards and table rows without excessive dead space in the corners.

## Components

### Room Types & Amenities
- **Guest Cards:** Feature full-bleed photography with a gold accent border on hover. Amenities (WiFi, AC, Pool) are represented by thin-stroke (1.5px) minimalist icons in Deep Charcoal.
- **Admin Badges:** Status badges use a "pill" shape with a light tinted background and dark text (e.g., Success-Green at 10% opacity for "Cleaned").

### Buttons
- **Primary (Client):** Deep Charcoal background with Gold text. High-padding, large radius.
- **Primary (Admin):** Slate 900 background with White text. Tighter padding, 8px radius.

### Input Fields
- **Search (Admin):** Compact height (36px) with a persistent Slate-400 icon.
- **Booking (Client):** Large, airy fields with Gold bottom-borders on focus and serif labels.

### Amenities Icons
- Use a consistent 24px bounding box.
- Client view: Thin-weight (200) icons to match Playfair's elegance.
- Admin view: Regular-weight (400) icons for maximum visibility in tables.