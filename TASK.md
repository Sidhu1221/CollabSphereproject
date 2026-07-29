# TASK

## Feature

Projects CRUD

---

## Goal

Implement a complete CRUD API for Projects.

---

## Architecture

Repository

↓

Service

↓

Controller

↓

Routes

---

## Repository Methods

createProject()

getAllProjects()

getProjectById()

updateProject()

deleteProject()

---

## Service Methods

Wrap repository methods.

No database logic.

---

## Controller

Return JSON.

Use proper HTTP status codes.

Handle errors with try/catch.

---

## Routes

POST /

GET /

GET /:id

PUT /:id

DELETE /:id

---

## Constraints

Do not create duplicate files.

Reuse existing files.

Use existing Supabase client.

Do not modify authentication.

Do not modify tsconfig.

---

## Definition of Done

Project compiles.

CRUD endpoints work.

TypeScript passes.

No duplicated code.