# Spec: Dynamic Chord Detail Pages

## Summary
Create individual detail pages for each chord in the library, showing comprehensive information including full fingering diagrams, notes in the chord, and usage contexts.

## Why
The current modal provides basic fingering, but users need more detailed information to effectively learn and use chords. Dedicated pages allow for richer content and better learning experience.

## Requested outcome
Each chord in the library links to a detailed page with fingering, notes, and usage information.

## Users affected
- Beginner guitarists learning chord theory
- Intermediate players wanting to understand chord construction
- Users who need guidance on when to use specific chords

## Functional expectations
- Each chord card links to a dedicated detail page
- Detail pages show full fingering diagrams
- Pages display the notes that make up each chord
- Pages explain common usage contexts
- Pages are dynamically generated or use individual routes
- Clean, educational layout with good visual hierarchy

## Acceptance criteria
- Clicking any chord card navigates to its detail page
- Detail pages load at `/chord/[chord-name]` routes
- Each page displays fingering, notes, and usage information
- Pages are mobile-friendly and well-formatted
- Navigation back to chord library is clear

## Answered Questions
- Route approach: static routes (simpler for homework assignment)
- Additional information: chord type, common alternative fingerings, related chords
- Diagram display: both ASCII and SVG
- Audio/tab: tab notation