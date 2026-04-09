# Project: Guitar Layer Generator

## What this is
A web app for guitarists who want to know what to play on top of an existing 
chord progression. You enter chords, and the app suggests a second guitar layer — 
including capo position, scales to use, and simple tab ideas.

## Product principles
- Simple and practical for real guitarists
- No login, no backend, no friction
- Static data for MVP — hardcode common progressions
- Mobile friendly

## Stack
- Astro (framework)
- Tailwind CSS (styling)
- Vanilla JS for interactivity
- No external API needed — use static data maps

## Pages
- Home: landing page, explains the concept
- Generator: input a chord progression, see a second guitar layer
- Chord Library: browse chords with fingering details
- About: what is guitar layering and why it matters

## What NOT to do
- Do not use React
- Do not add a database or backend
- Do not fetch from an external API for MVP
- Do not build all pages at once — one at a time