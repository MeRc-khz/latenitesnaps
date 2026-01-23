# Implementation Plan: Update Frameworks & Backend

**Branch**: `001-update-frameworks` | **Date**: 2026-01-23 | **Spec**: [specs/001-update-frameworks/spec.md](specs/001-update-frameworks/spec.md)
**Input**: Feature specification from `/specs/001-update-frameworks/spec.md`

**Note**: This template is filled in by the `/speckit.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Update the React application to use the latest stable libraries (React 19, Firebase 11), migrate the build system to Vite, and verify/restore connectivity to backend services (Firebase Auth/DB). MongoDB is excluded from scope.

## Technical Context

**Language/Version**: JavaScript (ES6+), migrating to latest ecosystem standards.
**Primary Dependencies**: React (Target: Latest), Firebase (Target: Latest), Material UI, Express.
**Storage**: Firebase (Auth, Firestore/Realtime DB). MongoDB status [NEEDS CLARIFICATION].
**Testing**: Currently missing in `package.json`. [NEEDS CLARIFICATION: Preferred test runner? Jest/Vitest?]
**Target Platform**: Modern Web Browsers.
**Project Type**: Single Page Application (SPA) with Express serving assets.
**Performance Goals**: Standard SPA performance (interactive < 1s).
**Constraints**: Must maintain existing UI/UX while updating under-the-hood libs.

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **Modern Standards Compliance**: The primary goal is to satisfy this principle.
- **Robust Backend Integration**: Will be addressed by verifying Firebase/MongoDB connections.
- **Testing & Quality**: Current project lacks tests. Constitution MANDATES tests for critical paths. **Action**: Must add a testing framework (e.g., Vitest or Jest) as part of this plan.

## Project Structure

### Documentation (this feature)

```text
specs/001-update-frameworks/
├── plan.md              # This file
├── research.md          # Phase 0 output
├── data-model.md        # Phase 1 output
├── quickstart.md        # Phase 1 output
├── contracts/           # Phase 1 output
└── tasks.md             # Phase 2 output
```

### Source Code (repository root)

```text
src/
├── components/          # React components
├── context/             # React Contexts
├── services/            # Backend services (firebase.js)
├── hoc/                 # Higher Order Components
├── routes/              # Page components
└── index.js             # Entry point

# New additions expected:
tests/                   # New testing directory
```

**Structure Decision**: Maintain existing `src/` structure but add top-level `tests/` directory to comply with Constitution Principle IV.

## Complexity Tracking

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| No Tests (Current) | **VIOLATION** | Constitution requires testing. Plan includes adding tests. |