---
name: NeuroClarity Clinical High-Tech Design System
version: 1.0.0
colors:
  clinical-white: "#FFFFFF"
  surgical-gray: "#F4F7F9"
  neuro-navy: "#0B1B3D"
  precision-teal: "#00A3B5"
  safety-green: "#10B981"
  cloud-silver: "#E2E8F0"
  teal-glow: "rgba(0, 163, 181, 0.15)"
  navy-surface: "#11244D"
typography:
  h1: { fontFamily: Inter, fontSize: 56px, fontWeight: 700, lineHeight: 1.15 }
  h2: { fontFamily: Inter, fontSize: 40px, fontWeight: 700, lineHeight: 1.2 }
  h3: { fontFamily: Inter, fontSize: 24px, fontWeight: 600, lineHeight: 1.3 }
  body-lg: { fontFamily: Inter, fontSize: 18px, fontWeight: 400, lineHeight: 1.6 }
  body-md: { fontFamily: Inter, fontSize: 16px, fontWeight: 400, lineHeight: 1.6 }
  label-sm: { fontFamily: Inter, fontSize: 14px, fontWeight: 500, lineHeight: 1.4 }
rounded:
  sm: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
  3xl: 64px
components:
  bento-card:
    backgroundColor: "{colors.clinical-white}"
    rounded: "{rounded.lg}"
    border: "1px solid {colors.cloud-silver}"
    boxShadow: "0 4px 24px rgba(11, 27, 61, 0.04)"
    padding: "32px"
  button-primary:
    backgroundColor: "{colors.precision-teal}"
    textColor: "{colors.clinical-white}"
    rounded: "{rounded.md}"
    padding: "12px 24px"
---

# NeuroClarity Clinical High-Tech Design System

## Overview
NeuroClarity operates at the intersection of advanced deep learning and pre-surgical epilepsy evaluation. The visual language is defined as **Clinical High-Tech**: sterile, high-contrast, visually uncluttered, and authoritative.

## Color Palette Rationale
- **Clinical White (`#FFFFFF`):** Primary canvas background ensuring high readability and medical hygiene.
- **Surgical Gray (`#F4F7F9`):** Secondary background providing subtle macro-section rhythm without distracting visual boundaries.
- **Neuro Navy (`#0B1B3D`):** Primary typography, dark background sections, and global footer. Evokes deep clinical trust and institutional authority.
- **Precision Teal (`#00A3B5`):** Primary interactive accent. Used exclusively for CTAs, active states, and lesion finding overlays.
- **Safety Green (`#10B981`):** Compliance, security, and precision metric highlights (`99.8% Precision`, `HIPAA Compliant`).
- **Cloud Silver (`#E2E8F0`):** Subtle 1px structural container borders.

## Bento Box Geometry
All container cards feature:
- Border radius: `16px` (`rounded-2xl`).
- Background: `#FFFFFF` set against `#F4F7F9`.
- Shadow: `0 4px 24px rgba(11, 27, 61, 0.04)`.
- Internal padding: `32px` (`p-8`).

## Do's and Don'ts
- **DO** use Precision Teal strictly for active interactive elements.
- **DON'T** use high-saturation reds or chaotic gradients.
- **DO** present metrics with high typographic contrast.
- **DON'T** rely on dense text blocks; convert into scannable Bento components.
