# CollabSphere AI Instructions

## Project

CollabSphere is a volunteer collaboration platform built using:

- Turborepo
- pnpm
- Express
- TypeScript
- Supabase
- Next.js

---

# Backend Architecture

Every feature MUST follow this flow:

Route
→ Controller
→ Service
→ Repository
→ Supabase

Never bypass a layer.

---

# Responsibilities

## Routes

- Register endpoints only.
- No business logic.
- No database access.

---

## Controllers

Responsible for:

- Reading request data
- Validating input
- Calling services
- Returning HTTP responses

Controllers MUST NOT:

- Access Supabase
- Write business logic

---

## Services

Responsible for:

- Business rules
- Authorization checks
- Ownership validation
- Workflow decisions

Services MUST NOT:

- Return HTTP responses
- Access req or res
- Query Supabase directly

---

## Repositories

Responsible for:

- Supabase queries only

Repositories MUST:

- Never contain business logic
- Never perform authorization

---

# Authentication

Authentication middleware attaches:

req.user

Never trust client-provided IDs.

Always use:

req.user.id

for ownership.

---

# Authorization

Role checks use:

requireRole()

Ownership checks belong in services.

---

# Database Rules

Never trust:

owner_id

organization_id

volunteer_id

from the request body.

Always derive ownership from the authenticated user.

---

# Error Handling

Throw meaningful errors.

Example:

Unauthorized

Forbidden

Not Found

Duplicate Application

Project Closed

Controllers convert errors into HTTP responses.

---

# Coding Style

- TypeScript strict mode
- Prefer async/await
- No any
- Small functions
- Reuse existing repositories
- No duplicated code
- No large refactors

---

# Modification Rules

When asked to modify a file:

- Modify ONLY that file.
- Do not rewrite unrelated code.
- Preserve formatting.
- Preserve exports.
- Preserve architecture.

---

# Current Features

Completed:

✓ Authentication
✓ Organizations CRUD
✓ Projects CRUD
✓ Applications CRUD
✓ Role-based authorization

Current Task:

Implement ownership authorization.

Future Tasks:

- Volunteer Dashboard
- Organization Dashboard
- Search
- Matching
- AI Recommendations
- Notifications