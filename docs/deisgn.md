# DESIGN.md

# Eduardo Viero — Portfolio Design System

## 01. Design Direction

The portfolio combines two distinct editorial approaches:

1. **Brutalist developer editorial**
2. **Minimal premium editorial studio**

The first provides personality, technical identity and visual tension.

The second provides refinement, whitespace and visual restraint.

The resulting design should feel like a **digital editorial publication created around a software engineer**.

The portfolio is not intended to resemble:

* a SaaS landing page
* a traditional developer portfolio
* a resume website
* a design agency template
* a dashboard
* a generic AI-generated website

---

# 02. Core Principles

## Typography is the interface

Typography should create most of the visual hierarchy.

Large headlines are visual objects.

Do not rely on cards, shadows or gradients to create hierarchy.

---

## Whitespace is structural

Empty space is intentional.

Do not fill empty areas simply because they exist.

Large gaps should separate ideas and create rhythm.

---

## Hard edges

The design uses a printed-editorial visual language.

Default border radius:

```css
0px
```

Avoid rounded cards, pills and excessive UI chrome.

---

## Flat visual hierarchy

Do not use:

* box shadows
* drop shadows
* glassmorphism
* blurred surfaces
* gradient backgrounds
* artificial depth

Hierarchy should come from:

* size
* position
* typography
* contrast
* whitespace
* color blocks

---

# 03. Color Tokens

```css
:root {
  --color-carbon: #0A0A0A;
  --color-bone: #FFFFFF;

  --color-muted: #A8A8A8;

  --color-voltage-cyan: #1EF0E4;
  --color-plasma-magenta: #E91E8C;
  --color-ember: #FF3A1A;

  --color-image-surface: #161616;
}
```

## Carbon

`#0A0A0A`

Primary page background.

Used for:

* body
* hero
* sections
* footer

---

## Bone

`#FFFFFF`

Primary typography and borders.

Used for:

* headlines
* navigation
* project titles
* metadata
* links

---

## Muted

`#A8A8A8`

Secondary information only.

Use sparingly.

Do not make primary content low contrast.

---

## Voltage Cyan

`#1EF0E4`

Primary visual accent.

Use for:

* featured project surfaces
* small interactive states
* visual highlights
* selected elements

Never use as a gradient.

---

## Plasma Magenta

`#E91E8C`

Secondary editorial accent.

Best used as typography over cyan.

Avoid using it for body text on black.

---

## Ember

`#FF3A1A`

Rare decorative accent.

Use only for small editorial moments.

---

# 04. Typography

## Primary System Font

```text
Azeret Mono
```

Fallback:

```text
JetBrains Mono
IBM Plex Mono
Space Mono
monospace
```

Used for:

* navigation
* metadata
* technology names
* labels
* terminal UI
* footer
* technical information

---

## Display Font

Use a heavy condensed display face.

Preferred:

```text
Azeret Mono Display
```

Possible fallback:

```text
Bebas Neue
Anton
Geist Condensed
```

Used for:

* hero
* major section titles
* project titles
* large statements

---

# 05. Type Scale

```css
--text-caption: 12px;
--text-small: 14px;
--text-body: 16px;
--text-large: 20px;

--text-heading: 56px;
--text-heading-lg: 72px;

--text-display: clamp(64px, 8vw, 128px);
```

## Caption

12px

Monospace.

Used for metadata and technical labels.

---

## Body

16px

Used for descriptions and paragraphs.

---

## Heading

56–72px

Used for secondary section headings.

---

## Display

64–128px

Used for hero and major editorial statements.

The display scale should feel intentionally oversized.

---

# 06. Grid

Desktop maximum width:

```text
1400px
```

Base spacing unit:

```text
8px
```

Preferred spacing:

```text
8
16
24
32
48
64
96
128
160
```

The grid should support asymmetric compositions.

Do not force every section into the same centered container.

---

# 07. Navigation

Structure:

```text
EDUARDO VIERO                 WORK   ABOUT   CONTACT
```

Typography:

```text
Azeret Mono
14–16px
400
```

Characteristics:

* no navigation background
* no pills
* no borders
* no shadows
* generous spacing

Hover:

```text
white → cyan
```

---

# 08. Hero

The hero is the visual identity of the website.

Minimum height:

```text
100svh
```

The hero should contain:

1. navigation
2. oversized statement
3. developer metadata
4. portrait
5. scroll indicator

Primary statement:

```text
I BUILD SOFTWARE
THAT SOLVES
REAL PROBLEMS.
```

Alternative layout:

```text
I BUILD
        SOFTWARE
THAT SOLVES
        REAL PROBLEMS.
```

Typography should dominate the viewport.

---

# 09. Hero Image

Use a single editorial portrait.

Recommended characteristics:

* vertical orientation
* natural expression
* dark or neutral environment
* cinematic lighting
* slightly desaturated
* documentary/editorial feel
* no corporate headshot aesthetic

Image treatment:

```css
border-radius: 0;
object-fit: cover;
```

No shadows.

No decorative frame.

The image can overlap typography.

The photograph should feel like part of a printed composition.

---

# 10. Editorial Metadata

Small metadata should resemble technical specifications.

Example:

```text
EDUARDO VIERO
FULLSTACK DEVELOPER
BRAZIL / 2026
```

or:

```text
SYSTEM STATUS
● AVAILABLE
```

Typography:

```text
Azeret Mono
12–14px
uppercase
```

---

# 11. Selected Work

Projects are the primary proof of engineering ability.

Heading:

```text
SELECTED WORK
```

Each project should contain:

```text
NUMBER
TITLE
DESCRIPTION
IMAGE
CATEGORY
TECHNOLOGIES
LINK
```

Example:

```text
01

WALYT

Personal finance,
without the friction.

[PROJECT IMAGE]

FINANCE / AI / SAAS
NEXT.JS / TYPESCRIPT / SUPABASE
```

---

# 12. Project Composition

Never make every project identical.

Possible layouts:

### Layout A — Wide

```text
┌─────────────────────────────────────┐
│                                     │
│             PROJECT IMAGE           │
│                                     │
└─────────────────────────────────────┘
```

### Layout B — Offset

```text
TITLE

                  ┌─────────────────┐
                  │                 │
                  │      IMAGE      │
                  │                 │
                  └─────────────────┘
```

### Layout C — Editorial Panel

```text
┌─────────────────────────┐
│                         │
│         WALYT           │
│                         │
│     FINANCE / AI        │
│                         │
└─────────────────────────┘
```

Use composition to create rhythm.

---

# 13. Project Colors

Featured projects may use:

```text
Carbon
Bone
Voltage Cyan
Plasma Magenta
```

A cyan project panel may use magenta typography.

Example:

```text
background: #1EF0E4;
color: #E91E8C;
```

Do not use gradients.

---

# 14. About

The About section should feel like a personal editorial statement.

Primary copy:

```text
I'm Eduardo Viero.

Fullstack developer focused on building
products, APIs and systems that solve
real-world problems.
```

Keep the copy short.

Avoid generic phrases such as:

* passionate about technology
* coding enthusiast
* problem solver
* technology lover

Prefer concrete language.

---

# 15. Stack

Organize technologies by discipline.

```text
FRONTEND

React
Next.js
TypeScript


BACKEND

Node.js
Python
FastAPI


DATA

PostgreSQL
Prisma
Drizzle


INFRASTRUCTURE

Docker
AWS
Git
```

Do not use colorful badges.

Do not display technology logos everywhere.

Typography is enough.

---

# 16. Engineering Section

Purpose:

Show technical depth.

Possible content:

```text
PRODUCT
APIs
AUTOMATION
AI
SYSTEM DESIGN
```

Can be accompanied by:

* terminal
* code
* architecture diagram
* system metadata

The visuals should remain monochrome and editorial.

---

# 17. Terminal Component

Example:

```text
$ ./eduardo

> building products...
> designing APIs...
> automating workflows...
> learning AI...
> shipping software...

status: available
```

Style:

```text
Azeret Mono
14–16px
#FFFFFF
background: #0A0A0A
border: 1px solid #FFFFFF
```

No shadow.

No rounded corners.

---

# 18. Links

Links should feel like editorial annotations.

Preferred:

```text
VIEW PROJECT →
READ CASE →
GITHUB ↗
LINKEDIN ↗
```

Avoid large CTA buttons.

---

# 19. Motion

Animation should support hierarchy.

Recommended:

* fade/reveal typography
* vertical text reveal
* image parallax
* subtle hover displacement
* smooth scroll
* project image movement

Animation duration:

```text
200–700ms
```

Use easing curves that feel physical.

Avoid:

* particle backgrounds
* excessive 3D
* constant floating animation
* bouncing objects
* flashy page transitions

---

# 20. Accessibility

Maintain strong contrast.

Do not use color as the only way to communicate information.

All images require meaningful alt text.

Navigation must work with keyboard.

Respect:

```css
prefers-reduced-motion
```

---

# 21. Responsive Design

Mobile is not a collapsed desktop.

It is a separate editorial composition.

Hero:

```text
EDUARDO
VIERO

I BUILD
SOFTWARE
THAT SOLVES
REAL
PROBLEMS.
```

Follow with:

```text
FULLSTACK DEVELOPER

REACT / NEXT / NODE / PYTHON
```

Then portrait.

Maintain large typography and whitespace.

Project images remain visually prominent.

---

# 22. Things We Explicitly Avoid

Never introduce:

* gradient backgrounds
* glassmorphism
* excessive border-radius
* generic SaaS cards
* floating blobs
* AI-generated abstract illustrations
* stock photos of developers
* laptop mockups everywhere
* excessive icons
* technology badge walls
* excessive purple gradients
* glowing neon effects
* excessive shadows
* generic "Hello, I'm Eduardo" hero
* giant social media button groups
* excessive animations

---

# 23. Visual Personality

The website should feel:

```text
70% editorial
20% engineering
10% experimentation
```

Not:

```text
50% SaaS
30% developer template
20% decoration
```

The goal is to make the viewer think:

> "This person builds software, but clearly cares about how software is presented."

---

# 24. Final Design Statement

The portfolio should behave less like a résumé and more like a **visual manifesto for Eduardo's work as a software engineer**.

The design should be confident enough to leave large areas empty.

The typography should be large enough to become imagery.

The projects should be treated as editorial pieces.

The photograph should provide humanity.

The technical details should provide credibility.

The result should be **minimal, brutalist, editorial, technical and unmistakably personal**.
