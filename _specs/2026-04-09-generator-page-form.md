# Spec: Generator Page Form

## Summary
Build the generator page with a form that lets users type or select a chord progression.

## Why
The generator is the core feature of the app. Users need a simple way to input their chords so the app can suggest a second guitar layer.

## Requested outcome
A clear generator page is added with a chord progression input form and options for selecting or typing chords.

## Users affected
- Guitarists looking for second guitar layer ideas
- Visitors who want to experiment with chord progressions

## Functional expectations
- Generator page exists at `/generator`
- The page includes a form for chord progression input
- Users can type a chord progression manually
- Users can choose from a list of common progressions
- The form should be easy to scan and use on mobile
- The form is styled with clean, minimal Tailwind design

## Acceptance criteria
- `/generator` loads successfully
- The page displays a chord input field
- The page displays a selection of common progressions
- Users can submit the form
- The form is responsive and readable on mobile
- The page uses shared Layout and navigation

## Open questions
- Should the user select progressions using a dropdown, buttons, or both?
- What specific common progressions should be included initially?
- Should the form submit to a real layer suggestion feature now, or just collect input for later?

## Answered Questions
- Selection method: buttons
- Common progressions: I–V–vi–IV, vi–IV–I–V, I–IV–V, ii–V–I, i–VII–VI–VII
- Form submission: collect input for later (no real layer suggestion feature yet)