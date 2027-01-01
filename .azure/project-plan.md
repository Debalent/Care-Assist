# Customer Care Workspace — Project Plan

**Status**: Approved for scaffolding
**Created**: 2026-12-31
**Mode**: NEW
**Execution Mode**: Guided
**App Type**: Static single-page application
**Repository**: Debalent/Care-Assist

---

## 1. Project Goal

Build a disconnected Customer Care workspace prototype for fictional customers, call notes, reusable call templates, and clearly labeled sample rates/procedures.

The tool is intended to help a customer-care representative practice, demonstrate, or prepare a customer conversation without connecting to live customer systems. It is not a production customer database, not an official rate/procedure source, and not a replacement for approved operational guidance.

The prototype must:

- Run entirely in the browser.
- Use fictional customer examples and sample content.
- Work without sign-in, a server API, Azure services, or a database.
- Support browser-only persistence when desired.
- Provide clipboard-based handoff for a call summary.
- Clearly identify rates and procedures as sample-only placeholders until approved source material is supplied.
- Include a detailed README that explains the tool's purpose, boundaries, data behavior, usage, and limitations without naming the city of Tulsa.

---

## 2. Approved Requirements

| Requirement | Approved Decision |
|-------------|-------------------|
| Frontend language | TypeScript |
| Frontend framework | React |
| Component library | Fluent UI v9 |
| Build tool | Vite |
| Package manager | npm |
| Test runner | Vitest |
| Data store | No datastore required |
| Sign-in | No |
| Persistence | Browser-only persistence if desired |
| Customer examples | Fictional |
| Notes and edits | Browser-only persistence if desired; refresh reset is acceptable if persistence is not enabled |
| Rates/procedures | Explicitly sample-only until approved source material is supplied |
| Live systems | No live customer systems, accounts, APIs, or databases |
| Clipboard handoff | Copy a prepared handoff summary to the clipboard |
| README | Detailed, clear, and must not mention the city of Tulsa |
| GitHub workflow | Push to GitHub after each scaffold |

The requirements file confirms TypeScript, React, no datastore, no sign-in, and browser-only persistence/sample-only reference content. The plan preserves those decisions.

---

## 3. Scope

### In Scope

- A responsive React single-page application.
- A call workspace for starting/resuming a fictional call.
- Fictional customer search and customer selection.
- Call note editing and call-stage tracking.
- Reusable call templates with ready/draft status.
- A reference library for sample rates/procedures.
- Browser-only local storage for notes, edits, and selected prototype state.
- Clipboard copy for a handoff summary.
- Clear sample-only labels and warnings.
- Basic accessibility, keyboard navigation, and responsive layout.
- Automated tests for core interactions and persistence behavior.
- A detailed root README.
- A GitHub push gate after each scaffold execution.

### Out of Scope

- Live customer or account systems.
- Live identity or sign-in.
- Server APIs or backend services.
- Azure resources or deployment infrastructure.
- Production database persistence.
- Official or approved rates/procedures.
- Automated dialing, telephony, or call recording.
- Real customer personal information.
- Email/SMS delivery.
- Production security/compliance certification.
- Any city-specific name in the README.

---

## 4. User Experience

### Primary User

A customer-care representative or prototype reviewer who needs a safe, disconnected workspace to practice or demonstrate a customer conversation.

### Primary Jobs

1. Find a fictional customer.
2. Open a fictional customer call context.
3. Follow a call stage and capture notes.
4. Use a reusable template to structure the conversation.
5. Review sample-only reference content.
6. Copy a handoff summary to the clipboard.
7. Understand the prototype boundaries without mistaking sample content for official guidance.

### Core Workflow

1. Open the call workspace.
2. Select a fictional customer or search for one.
3. Review the fictional account context.
4. Move through call stages.
5. Add/edit call notes.
6. Select a call template if useful.
7. Review sample reference content only when needed.
8. Generate and copy a handoff summary.
9. Continue or reset the browser-only prototype state.

---

## 5. Application Architecture

### Runtime

- React 18+.
- TypeScript.
- Vite development/build tooling.
- Fluent UI v9 components.
- Browser APIs for clipboard and local storage.
- No server runtime.

### State

- React component state for transient UI behavior.
- A small local store abstraction for browser-only persistence.
- Optional localStorage persistence for:
  - Current call selection.
  - Call notes.
  - Call stage.
  - Edited templates.
  - Reference review acknowledgement.
  - Prototype reset/version metadata.

### Data

- Fictional in-app TypeScript data only.
- No database.
- No network requests for application data.
- No real customer personal information.
- Sample rates/procedures are clearly labeled placeholders.

### Handoff

- Build a plain-text handoff summary from the current fictional customer, call stage, notes, template, and reference warning.
- Copy the summary with the browser Clipboard API.
- Provide a visible success/error message.
- Provide a fallback selection/copy path if Clipboard API access is unavailable.

---

## 6. Frontend Technology

| Area | Decision |
|------|----------|
| Language | TypeScript |
| Framework | React + Vite |
| UI library | Fluent UI v9 |
| Package manager | npm |
| Test runner | Vitest |
| Test environment | jsdom |
| Component test utilities | React Testing Library |
| Mocking | Vitest `vi` |
| Routing | React Router or a small route abstraction if the scaffold already supports it |
| Styling | Fluent tokens plus a small project theme CSS file |
| Persistence | Browser localStorage behind an injectable local store |
| Clipboard | Browser Clipboard API with fallback |
| Accessibility | Semantic HTML, labels, focus management, keyboard support, contrast |

No Azure service is required.

---

## 7. Pages and Features

| Page | Route | Purpose | Required Behavior |
|------|-------|---------|-------------------|
| Call Workspace | `/` | Start/resume a fictional call | Select customer, see context, move stages, edit notes, select template, copy handoff |
| Customer Search | `/customers` | Find a fictional customer | Search/filter fictional customers, open customer context |
| Call Templates | `/templates` | Manage reusable templates | View ready/draft templates, select template, edit text, save locally |
| Reference Library | `/reference` | Review sample rates/procedures | Show sample-only warning, filter topics, avoid official-source language |

### Call Workspace

- Current fictional customer name and account identifier.
- Fictional call reason.
- Call stage indicator.
- Editable notes.
- Template picker.
- Copy handoff action.
- Clear prototype/sample-only badge.
- Local persistence status.
- Reset prototype state action.

### Customer Search

- Search by fictional customer name/account.
- Filter by call reason or neighborhood.
- Open a selected customer.
- Never imply a live account lookup.

### Call Templates

- Ready and draft template tabs.
- Template title/use case.
- Editable template body.
- Save locally.
- Clear sample template status.
- Use template in the active call.

### Reference Library

- Sample rate/procedure records.
- Explicit "sample only" label on every record.
- Warning that content is not approved guidance.
- Source status and review status.
- No official-source claims.
- Empty/error states for filter behavior.

---

## 8. Fictional Data and Sample Content

Use only fictional examples.

### Fictional Customers

| Customer | Account | Neighborhood | Last Interaction |
|----------|---------|--------------|------------------|
| Jordan Rivera | Water 104-882 | North Harbor | 2026-12-28 |
| Morgan Chen | Parking P-4410 | East Market | 2026-12-26 |
| Avery Brooks | Permit 903-17 | South Ridge | 2026-12-19 |

### Call Examples

| Customer | Context | Stage | Status |
|----------|---------|-------|--------|
| Jordan Rivera | Water account inquiry | Verify account | In progress |
| Morgan Chen | Parking citation question | Explain options | Ready to note |
| Avery Brooks | Permit renewal request | Confirm documents | Waiting for customer |

### Sample Reference Records

| Topic | Sample Value | Label |
|-------|--------------|-------|
| Quarterly water adjustment | $48.00 sample | Sample only; approved source needed |
| Parking citation payment | $125.00 sample | Sample only; approved source needed |
| Permit renewal procedure | 3 documents sample | Sample only; approved source needed |

All reference records must display a visible warning that they are placeholders and not official guidance.

---

## 9. Persistence and Reset Behavior

The prototype may use browser-only localStorage.

### Persisted

- Current fictional customer.
- Current call stage.
- Call notes.
- Selected template.
- Edited template text.
- Reference acknowledgement.
- Prototype schema/version.

### Not Persisted

- Real customer data.
- Authentication data.
- Live system responses.
- Clipboard contents.

### Reset

- Provide a visible reset action.
- Reset must remove prototype localStorage keys.
- Reset must restore fictional seed data.
- Reset must not affect unrelated localStorage keys.
- Use a versioned storage key/schema to allow safe future changes.

---

## 10. README Deliverable

A detailed root `README.md` is required. It must make the tool's purpose unmistakable and must not mention the city of Tulsa.

The README must include:

1. Project name and one-sentence purpose.
2. A clear statement that this is a disconnected browser prototype.
3. The intended user and primary workflow.
4. What the tool is for.
5. What the tool is not for.
6. Current feature list.
7. Fictional/sample data boundaries.
8. Browser-only persistence behavior.
9. Rate/procedure sample-only warning.
10. No sign-in, server API, database, Azure service, or live system integration.
11. No real customer personal information.
12. Setup instructions.
13. Run/test/build commands.
14. Project structure.
15. Main routes.
16. Clipboard behavior and fallback.
17. Reset behavior.
18. Accessibility expectations.
19. Testing guidance.
20. Known limitations.
21. Future production path, explicitly requiring approved source material and live-system design decisions.
22. Contribution/repository workflow.
23. GitHub push-after-scaffold requirement.
24. A note that the README intentionally avoids city-specific naming.

The README must use neutral customer-care language. It must not include the city of Tulsa or any city-specific name.

---

## 11. GitHub Push-After-Scaffold Requirement

Every scaffold execution must end with a GitHub push gate.

### Workflow

1. Run the scaffold.
2. Review generated files and verify the scaffold completed.
3. Run the smallest relevant build/test command.
4. Stage the scaffold changes.
5. Commit with a clear scaffold-specific message.
6. Push the current branch to the `origin` GitHub remote.
7. Confirm the push succeeded.
8. Record the commit/push result in the scaffold handoff.

### Rules

- Do not push an incomplete scaffold.
- Do not push a failing build/test result.
- Do not use a force push.
- Do not overwrite unrelated user changes.
- If push authentication or remote access fails, stop and report the blocker rather than claiming success.
- If multiple scaffold phases occur, each phase gets its own commit/push gate.
- If the current branch has no upstream, push with an explicit `-u origin <branch>` command.
- The repository remote is `https://github.com/Debalent/Care-Assist.git`.

This requirement applies to each scaffold phase, including frontend scaffold, integration scaffold, and any later scaffold that creates a separate generated phase.

---

## 12. Project Structure

```text
project-root/
├── .azure/
│   ├── requirements.json
│   └── project-plan.md
├── .github/
│   └── workflows/                 # optional CI only if approved
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   ├── components/
│   │   ├── AppHeader.tsx
│   │   ├── AppNav.tsx
│   │   ├── CustomerSearch.tsx
│   │   ├── CallNoteEditor.tsx
│   │   └── TemplatePicker.tsx
│   ├── pages/
│   │   ├── CallWorkspace.tsx
│   │   ├── CustomerSearch.tsx
│   │   ├── CallTemplates.tsx
│   │   └── ReferenceLibrary.tsx
│   ├── data/
│   │   └── fictionalData.ts
│   ├── state/
│   │   └── localStore.ts
│   ├── services/
│   │   └── clipboard.ts
│   ├── styles/
│   │   └── theme.css
│   └── tests/
│       ├── CallWorkspace.test.tsx
│       ├── CustomerSearch.test.tsx
│       ├── CallTemplates.test.tsx
│       ├── ReferenceLibrary.test.tsx
│       ├── clipboard.test.ts
│       └── localStore.test.ts
├── .gitignore
├── index.html
├── package.json
├── README.md
├── tsconfig.json
├── vite.config.ts
└── vitest.config.ts
```

The scaffold may adjust names to match existing repository patterns. The README and push gate remain required.

---

## 13. Implementation Sequence

### Scaffold 1 — Frontend Foundation

1. Create the React + TypeScript + Vite project.
2. Add Fluent UI v9.
3. Configure Vitest/jsdom/React Testing Library.
4. Create the application shell, navigation, theme, and routes.
5. Add fictional seed data.
6. Add the local store abstraction.
7. Build the call workspace.
8. Build customer search.
9. Build call templates.
10. Build the reference library.
11. Add clipboard handoff and fallback.
12. Add reset behavior.
13. Add a detailed root README.
14. Run build/tests.
15. Commit and push to GitHub.

### Scaffold 2 — Integration/Hardening, if Needed

This prototype does not require an integration scaffold. If a later scaffold is added for integration, testing, or deployment:

1. Preserve the disconnected browser-only boundary.
2. Add only the approved integration.
3. Run relevant tests/build.
4. Commit and push to GitHub.

No backend/database integration should be added without a new approved requirement.

---

## 14. Test Strategy

### Unit/Component Tests

- Fictional customer search filters correctly.
- Selecting a customer updates the active call.
- Call stage transitions update the UI.
- Notes can be edited and saved.
- Template selection inserts/uses template content.
- Template edits save locally.
- Reference records show sample-only warnings.
- Clipboard success shows a success message.
- Clipboard failure shows a fallback path/error.
- Reset restores seed data and removes prototype keys.
- Unrelated localStorage keys are preserved.
- Storage schema/version handling is safe.

### Integration Tests

- Navigate between all four routes.
- Start a call, edit notes, save locally, refresh, and restore.
- Generate and copy a handoff summary.
- Reset the prototype and verify seed state.
- Ensure no network request is made for application data.
- Ensure no real customer data appears.
- Ensure every reference record carries sample-only labeling.

### Accessibility Tests

- Keyboard navigation reaches primary actions.
- Form fields have labels.
- Status messages are announced.
- Focus moves appropriately after route/action changes.
- Text contrast meets reasonable WCAG expectations.
- Responsive layout remains usable at narrow widths.

### Build Verification

- `npm run build` succeeds.
- `npm test` succeeds.
- No unresolved TypeScript errors.
- No live API/database/environment configuration is required.

---

## 15. Acceptance Criteria

The prototype is complete when:

- A user can open the application without sign-in.
- A user can search/select a fictional customer.
- A user can start/resume a fictional call.
- A user can edit notes and move call stages.
- A user can select/edit reusable templates.
- A user can review sample rates/procedures with visible sample-only warnings.
- A user can copy a handoff summary to the clipboard.
- A user can reset the prototype.
- Browser-only persistence works when enabled.
- Refresh behavior is clear and predictable.
- No live system/API/database/sign-in dependency exists.
- No real customer personal information is used.
- The README clearly explains purpose, usage, boundaries, setup, testing, limitations, and GitHub workflow.
- The README does not mention the city of Tulsa.
- Build and tests pass.
- Each scaffold phase is committed and pushed to GitHub after successful verification.

---

## 16. Known Limitations

- This is a prototype, not a production customer-care system.
- Data is fictional and stored in the browser only.
- Rates/procedures are placeholders, not official guidance.
- Clipboard access depends on browser permissions/security context.
- localStorage can be cleared by the browser/user.
- No multi-user collaboration or synchronization exists.
- No live account lookup exists.
- No production security/compliance controls are implied.
- No city-specific naming appears in the README.

---

## 17. Future Production Path

A production version would require separate approved decisions for:

- Approved rates/procedure source material.
- Live customer-system/API contracts.
- Authentication and authorization.
- Data retention/privacy/compliance.
- Persistent database design.
- Audit logging and monitoring.
- Telephony integration if required.
- Hosting and deployment.
- Accessibility/security review.
- Operational support and incident response.

No production integration should be inferred from this prototype.

---

## 18. Next Steps

1. Run `azure-project-scaffold` to execute the frontend foundation.
2. Verify build/tests.
3. Commit and push the scaffold to GitHub.
4. Run `azure-project-integrate` only if a later approved requirement adds a live backend or persistence integration.
5. Run `azure-debug-plan` → `azure-debug-generate` for optional VS Code debugging.
6. Run `azure-deploy` only if hosting is later approved.
