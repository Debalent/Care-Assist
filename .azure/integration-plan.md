# Care Assist Integration Handoff

## Backend
- None. The approved plan is a disconnected static SPA.
- Run command: none
- Port: none
- Health endpoint: none

## Frontend
- Project folder: repository root
- Build: `npm run build`
- Dev: `npm run dev`
- API seam: none; there is no API client or live backend.
- Mock files: `src/data/fictionalData.ts` supplies fictional browser-only records.
- Browser persistence: `src/state/localStore.ts` uses localStorage.

## API routes
- GET `/` - call workspace
- GET `/customers` - fictional customer search
- GET `/templates` - call template selection/editing
- GET `/reference` - sample rates/procedures reference

## Database
- None.
- Migration tool: none.
- Migration directory: none.
- Connection variables: none.
- NO seed data is to be created.

## Shared types
- None.

## Services
- None.
- No Azure services required.

## Integration status
- This prototype intentionally remains disconnected.
- Do not introduce live City systems, accounts, databases, server APIs, or real customer data.
