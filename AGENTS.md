# CollabSphere - AI Agent Instructions

## Project Overview

CollabSphere is a volunteer collaboration platform that connects volunteers with organizations through project listings.

The repository is a Turborepo monorepo.

---

## Tech Stack

Frontend
- Next.js (App Router)
- React
- TypeScript

Backend
- Express.js
- TypeScript

Database
- Supabase

AI Service
- Express
- Future LLM integrations

Package Manager
- pnpm

---

## Architecture

Repository
↓

Service
↓

Controller
↓

Routes

The controller should never directly access Supabase.

Repositories are the only layer allowed to communicate with Supabase.

---

## Folder Structure

apps/
    api/
    web/
    ai/

packages/
    config/
    types/
    validation/
    ui/

---

## Backend Rules

Controllers

- Handle HTTP requests
- Validate request existence
- Call Services
- Return JSON responses
- Handle status codes

Services

- Contain business logic
- Call repositories only

Repositories

- Communicate with Supabase
- No HTTP logic

Routes

- Register endpoints only

---

## Frontend Rules

Pages should be thin.

Business logic belongs in services or hooks.

Never call Supabase directly inside components unless explicitly required.

---

## Coding Standards

- Use TypeScript strictly.
- Avoid duplicated code.
- Reuse existing utilities.
- Prefer async/await.
- Keep functions small.
- Use descriptive names.
- Preserve existing project structure.

---

## AI Agent Constraints

Before creating any file:

1. Search for an existing implementation.
2. Reuse existing files whenever possible.
3. Never create duplicate files.
4. Do not modify unrelated files.
5. Explain planned changes before implementing.

---

## Files That Must Not Be Changed Without Explicit Permission

- tsconfig files
- turbo.json
- pnpm-workspace.yaml
- package.json
- authentication flow

---

## Definition of Done

Every feature must:

✓ Compile successfully

✓ Pass pnpm typecheck

✓ Run without runtime errors

✓ Follow Repository → Service → Controller architecture