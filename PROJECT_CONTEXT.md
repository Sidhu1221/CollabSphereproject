# CollabSphere Project Context

## Current Sprint

Sprint 1

Status:

- Infrastructure ✅
- Authentication ✅
- Database ✅
- Backend Foundation ✅

Current Objective:

Complete the Projects Module.

---

## Database

Tables

profiles

- id
- full_name
- email
- role
- avatar_url

organizations

- id
- profile_id
- organization_name
- description
- website
- location
- verified

projects

- id
- organization_id
- title
- description
- category
- location
- required_volunteers
- start_date
- end_date
- status

applications

- id
- project_id
- volunteer_id
- status
- applied_at

---

## Current Backend Structure

src/

controllers/

services/

repositories/

routes/

types/

middleware/

lib/

config/

---

## Current Frontend Structure

app/

auth/

login/

register/

dashboard/

volunteer/

organization/

admin/

---

## Completed Features

- User Authentication
- Register
- Login
- Supabase Integration
- Profiles
- Organizations
- Database Tables

---

## Current Task

Implement complete Projects CRUD.

Required Endpoints

POST /projects

GET /projects

GET /projects/:id

PUT /projects/:id

DELETE /projects/:id

---

## Future Modules

Organizations

Applications

Volunteer Dashboard

Organization Dashboard

Admin Dashboard

AI Recommendation Engine

Notifications

Deployment

Testing