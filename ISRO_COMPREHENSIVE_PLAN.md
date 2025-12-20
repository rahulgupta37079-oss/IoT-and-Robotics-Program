# ISRO Comprehensive Page Implementation Plan

## Current Status
- **File**: src/index.tsx
- **ISRO Route**: Lines 7039-7592 (~555 lines)
- **Missing Sections**: 5 critical sections

## Implementation Strategy

### Phase 1: Add Missing Sections (Insert after Hero, before Pricing)
**Insert Location**: After line 7154 (end of Hero section)

#### Section 1: Trusted Universities (150 lines)
- 12 university logos/names
- Grid layout with hover effects
- Orange/blue theme

#### Section 2: Benefits Section (200 lines)
- 6 benefit cards
- Icons, titles, descriptions
- Hover animations

#### Section 3: Mentors Section (250 lines)
- 4 ISRO expert profiles
- Photos (icon-based), names, titles
- Expertise areas
- LinkedIn-style cards

#### Section 4: Testimonials Section (400 lines)
- 15 WhatsApp-style testimonials
- Student names, courses, ratings
- Green WhatsApp bubble design
- Grid layout

#### Section 5: FAQ Section (300 lines)
- 15 common questions
- Expandable accordion style
- Orange/blue theme
- JavaScript for toggle

### Phase 2: Update Theme Colors (Entire Page)
**Change from**: Black/Yellow/White
**Change to**: Orange/Blue/White/Black

**Updates needed**:
- Hero section: Orange/blue gradients
- Pricing cards: Orange borders, blue accents
- Curriculum cards: Orange/blue alternating
- Objectives: Orange/blue cards
- CTA buttons: Orange background
- All passion-yellow → isro-orange where primary
- Add blue accents throughout

### Phase 3: Enhance Existing Sections
- Add more details to curriculum
- Expand pricing features
- Better mobile responsiveness

## Total Additional Lines: ~1300 lines

## Color Theme Reference
```
ISRO Orange: #ff6600 (primary accent, buttons, borders)
ISRO Blue: #0d47a1 (secondary accent, icons, highlights)  
White: #ffffff (backgrounds, cards)
Black: #000000 (text, dark backgrounds)
Gray: #6b7280 (subtle text)
```

## Implementation Order
1. Create all 5 new sections
2. Insert after Hero section
3. Update all existing sections with new theme
4. Test responsive design
5. Build and deploy
