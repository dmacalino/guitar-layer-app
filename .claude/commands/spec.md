---
description: Create a feature spec file and branch from a short idea
argument-hint: "[Short feature description, optionally: 'branch: current']"
allowed-tools: Read, Write, Edit, Glob, AskUserQuestion, Bash(git switch:*), Bash(git branch:*), Bash(git rev-parse:*)
---

## Commands

### /spec [short request]
Create a new markdown spec in `/_specs`.

When the user runs `/spec`:
1. Read this file and the project's `CLAUDE.md` first.
2. Convert the short user request into a simple spec file in `/_specs`.
3. Write in language suitable for non-technical profiles.
4. Focus on what and why, not implementation.
5. Always include open questions if something is unclear.
6. Check whether the request impacts a functional domain.
7. If it does, propose the relevant functional spec file or create it in `/_functional-specs`.
8. If no functional spec is needed, continue with the feature spec only.
9. After creating the spec, walk through each open question one at a time interactively.
10. After all questions are answered, update the spec file with the answers.

Rules:
- include: Summary, Why, Requested outcome, Users affected, Functional expectations, Acceptance criteria, Open questions
- do not include code
- do not include implementation details unless explicitly requested
- use simple language
- filename should be date + short slug
- ask only one question per message
- if the user says "skip" or "I don't know", move on
- after Q&A, update the spec to reflect the answers

## Spec template

# Spec: [Title]

## Summary
[Short explanation]

## Why
[Reason this matters]

## Requested outcome
[What should change]

## Users affected
- [user type]

## Functional expectations
- [behavior]
- [behavior]

## Acceptance criteria
- [result]
- [result]

## Open questions
- [question]

## Functional impact
- [none / domain name]