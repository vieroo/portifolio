# Portfolio Website — Eduardo Viero

Create a premium personal portfolio website for **Eduardo Viero**, a Fullstack Developer.

The visual direction must be a deliberate fusion of two editorial web design references:

* A brutalist/editorial developer portfolio: near-black canvas, oversized condensed typography, asymmetric magazine-like layouts, monospaced metadata, hard rectangular edges and strong visual contrast.
* A refined editorial studio portfolio: enormous typographic hero, generous whitespace, restrained composition, minimal UI chrome and a sophisticated printed-editorial feeling.

The result should feel like **an independent software engineer's personal website designed by an art director**, not a generic developer portfolio.

Do NOT create a conventional SaaS landing page.
Do NOT use gradients.
Do NOT use glassmorphism.
Do NOT use glowing neon effects.
Do NOT use excessive rounded cards.
Do NOT use stock photography of people coding.
Do NOT use generic developer illustrations.
Do NOT create a dashboard-like portfolio.

The website should communicate:

> "This is a developer who builds serious software, understands product, and has strong visual taste."

---

# Overall Art Direction

The site should feel like:

* editorial
* brutalist
* sophisticated
* technical
* minimal
* confident
* slightly experimental
* premium
* developer-focused

Think of a combination of:

**independent developer + design studio + printed magazine + modern software engineering.**

The visual hierarchy must come primarily from:

1. typography
2. scale
3. whitespace
4. asymmetric positioning
5. flat color blocks
6. photography
7. subtle motion

Not from shadows, gradients, cards or excessive UI decoration.

---

# Color Direction

Primary background:

`#0A0A0A`

Primary text:

`#FFFFFF`

Secondary text:

`#A8A8A8`

Primary accent:

`#1EF0E4`

Secondary accent:

`#E91E8C`

Optional warm accent:

`#FF3A1A`

Use the cyan and magenta extremely selectively.

The default page should remain mostly black and white.

Accent colors should appear as editorial interventions rather than as a conventional brand palette.

For example:

* project highlight
* small status indicator
* selected navigation state
* oversized project label
* small decorative element

Never turn the whole interface into a colorful UI.

---

# Typography

Use a strong monospace typeface for the system language:

**Azeret Mono**

Fallback:

`JetBrains Mono`
`IBM Plex Mono`
`Space Mono`

Use a heavy condensed/display typeface for major headlines.

Possible choices:

* Azeret Mono Display
* Bebas Neue
* Anton
* Geist Condensed
* another high-quality condensed grotesk

The hero typography should be extremely large.

Desktop:

`clamp(64px, 8vw, 128px)`

Font weight:

`700–900`

Line height:

`0.9–1.0`

Text should feel almost oversized for the viewport.

Do not make the typography comfortable.

It should feel like a poster.

---

# Navigation

Create a very minimal top navigation.

Desktop:

```text
EDUARDO VIERO                         WORK    ABOUT    CONTACT
```

Left:

`EDUARDO VIERO`

Right:

`WORK`
`ABOUT`
`CONTACT`

Use monospace typography.

No large navigation container.

No background.

No hamburger menu on desktop.

Navigation should remain visually quiet so the hero dominates.

On hover, links can transition from white to cyan.

---

# HERO

The hero is the most important section of the entire website.

Use the following conceptual structure:

```text
┌─────────────────────────────────────────────────────┐
│ EDUARDO VIERO                  WORK  ABOUT  CONTACT │
│                                                     │
│                                                     │
│ I BUILD SOFTWARE                                   │
│ THAT SOLVES                                        │
│ REAL PROBLEMS.                                     │
│                                                     │
│ Fullstack Developer                                │
│ React · Next · Node · TypeScript · Python          │
│                                                     │
│                         ↓ SCROLL TO EXPLORE         │
└─────────────────────────────────────────────────────┘
```

But make it visually editorial rather than a normal centered hero.

The headline should occupy a large portion of the viewport.

Use asymmetric line positioning.

Example:

```text
I BUILD
        SOFTWARE
THAT SOLVES
        REAL PROBLEMS.
```

The text can slightly overlap or interact with an image.

---

# Hero Photography

Use one personal portrait of Eduardo as a visual counterpoint to the typography.

The portrait should feel editorial and photographic, not corporate.

Preferred characteristics:

* dark or neutral background
* natural expression
* cinematic/editorial lighting
* slightly desaturated
* candid feeling
* medium-format photography aesthetic
* vertical crop
* hard rectangular edges
* no rounded corners

The photograph should not simply sit inside a card.

It should become part of the composition.

Example:

```text
I BUILD SOFTWARE
THAT SOLVES
REAL PROBLEMS.             ┌──────────────┐
                           │              │
                           │    PHOTO     │
                           │   EDUARDO    │
                           │              │
                           └──────────────┘
```

Allow the headline and image to have a deliberate relationship.

The image can slightly overlap the typography.

Add a tiny metadata label near the photograph:

```text
EDUARDO VIERO
FULLSTACK DEVELOPER
BRAZIL / 2026
```

The portrait should never overpower the headline.

The message is the hero.
The portrait is the human element.

---

# Hero Technical Detail

Add a small technical/status element somewhere in the hero.

For example:

```text
$ whoami

eduardo@developer

FULLSTACK DEVELOPER
BUILDING SOFTWARE
SINCE 2021
```

Or:

```text
SYSTEM STATUS
● AVAILABLE FOR SELECTED OPPORTUNITIES
```

Keep this very small.

It should feel like metadata from a developer's system rather than a traditional CTA.

---

# Hero CTA

Do not use a conventional large "Get Started" button.

Instead use editorial text links:

```text
↓ SCROLL TO EXPLORE
```

and optionally:

```text
VIEW WORK →
```

Buttons should look like typography, not SaaS buttons.

---

# SELECTED WORK

Create a large editorial project section.

Heading:

```text
SELECTED WORK
```

Use a large section number:

```text
01
```

Projects should be displayed as large visual blocks.

Example:

```text
01

WALYT

Personal finance,
without the friction.

[ LARGE PRODUCT SCREENSHOT ]

FINANCE / AI / SAAS
NEXT.JS / TYPESCRIPT / SUPABASE
```

Then:

```text
02

SIF

Enterprise software
for complex operations.

[ LARGE PRODUCT SCREENSHOT ]

ENTERPRISE / SAAS
NEXT.JS / NODE.JS / POSTGRESQL
```

Use different compositions for each project.

Avoid making every project an identical card.

One project can be wide.

Another can be offset.

Another can use a large screenshot with typography positioned outside it.

The layout should feel like a magazine spread.

---

# Project Cards

Project containers should primarily use:

* black
* white
* cyan
* occasional magenta

Use hard edges.

Border radius:

`0px` or extremely subtle only where necessary.

Do not use shadows.

Do not use glass effects.

A cyan project panel can contain magenta typography.

Example:

```text
┌──────────────────────────────────┐
│                                  │
│              WALYT               │
│                                  │
│       PERSONAL FINANCE           │
│                                  │
└──────────────────────────────────┘
```

The project image should remain the primary visual asset.

---

# ABOUT

Create a quiet editorial section after the projects.

Structure:

```text
ABOUT

I'm Eduardo Viero.

Fullstack developer focused on building
products, APIs and systems that solve
real-world problems.
```

Use a large text block with plenty of whitespace.

Include the portrait again only if necessary.

Prefer using the portrait once in the hero and allowing the About section to remain typography-driven.

Include small metadata:

```text
BASED IN
JOINVILLE, BRAZIL

FOCUS
FULLSTACK DEVELOPMENT

EXPERIENCE
3+ YEARS

CURRENTLY
BUILDING / LEARNING / SHIPPING
```

Do not make this look like a resume.

---

# STACK

Create a typography-driven technology section.

Example:

```text
STACK

FRONTEND
React
Next.js
TypeScript

BACKEND
Node.js
Python
FastAPI

DATABASE
PostgreSQL
Prisma
Drizzle

INFRASTRUCTURE
Docker
AWS
Git
```

Use large typography for category names and smaller monospace metadata for technologies.

Avoid technology logo grids.

Do not use dozens of colorful technology badges.

The section should look like an editorial specification sheet.

---

# ENGINEERING

Add a technical section to reinforce that Eduardo is an engineer, not only a visual developer.

Use code, architecture or terminal-inspired visual elements.

Example:

```text
ENGINEERING

01
PRODUCT

02
APIs

03
AUTOMATION

04
AI

05
SYSTEM DESIGN
```

A subtle terminal block can show:

```text
$ ./eduardo

> building products...
> designing APIs...
> automating workflows...
> learning AI...
> shipping software...

status: available
```

Keep it monochrome.

---

# CONTACT

End with an extremely simple editorial contact section.

Large typography:

```text
LET'S BUILD
SOMETHING.
```

Then:

```text
EMAIL
GITHUB
LINKEDIN
```

Avoid a traditional contact form unless necessary.

The contact section should feel like the final page of a magazine.

---

# FOOTER

Minimal monospace footer:

```text
© 2026 EDUARDO VIERO

FULLSTACK DEVELOPER
BRAZIL

GITHUB ↗
LINKEDIN ↗
EMAIL ↗
```

---

# Layout Principles

Use an asymmetric editorial grid.

Do not center everything.

Use:

* offset columns
* large negative space
* overlapping typography
* full-width sections
* elements touching viewport edges
* different project compositions
* occasional oversized numbers

Desktop max width:

`1400px`

However, hero typography and selected visual elements may intentionally break beyond the content grid.

Section spacing:

`96–160px`

Element spacing:

`8–24px`

Project padding:

`32–64px`

---

# Motion

Motion should be subtle and intentional.

Use:

* text reveal
* slight image movement on scroll
* project image parallax
* hover text displacement
* smooth navigation scrolling
* subtle cursor interactions

Do not use:

* excessive 3D animations
* bouncing elements
* constant floating objects
* flashy page transitions
* distracting particle systems

The animation should feel like a physical editorial page responding to interaction.

---

# Responsive Design

Mobile must preserve the editorial identity.

Do not simply stack desktop components into generic cards.

On mobile:

* reduce display typography intelligently
* maintain asymmetric alignment
* allow headline to occupy most of the screen
* move portrait below or beside the headline depending on viewport
* keep project images large
* maintain hard edges
* preserve generous whitespace

Hero example:

```text
EDUARDO
VIERO

I BUILD
SOFTWARE
THAT SOLVES
REAL
PROBLEMS.

FULLSTACK DEVELOPER
REACT / NEXT / NODE / PYTHON

[PORTRAIT]

↓ SCROLL
```

The mobile version should feel intentional, not like a collapsed desktop layout.

---

# Design Personality

The final result should communicate:

**Technical confidence**
without looking corporate.

**Design sophistication**
without looking like a designer portfolio.

**Personality**
without becoming childish.

**Minimalism**
without becoming boring.

**Brutalism**
without becoming visually chaotic.

The final aesthetic should feel like:

> A software engineer's personal manifesto turned into a website.
