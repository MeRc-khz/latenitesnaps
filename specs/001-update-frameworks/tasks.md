---
description: "Task list for upgrading frameworks and backend connection"
---

# Tasks: Update Frameworks & Backend

**Input**: Design documents from `/specs/001-update-frameworks/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md

**Organization**: Tasks are grouped by user story (Framework Upgrade vs Backend Connection) to enable independent testing.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and migration preparation

- [X] T001 Remove Webpack and legacy build dependencies in package.json
- [X] T002 Install Vite and React 19 dependencies in package.json
- [X] T003 Create vite.config.js for React support in project root
- [X] T004 Move index.html to root and update script references to src/index.js
- [X] T005 [P] Install Vitest and React Testing Library dependencies in package.json
- [X] T006 [P] Configure Vitest in vite.config.js (or vitest.config.js)

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Ensure the application can run and build with the new stack

- [X] T007 Fix imports in src/index.js (ensure it uses createRoot for React 18/19)
- [X] T008 [P] Update src/App.jsx to ensure React 19 compatibility
- [X] T009 Verify application starts with `npm run dev` (Vite)
- [X] T010 Fix any immediate linting or build errors from React 19 upgrade

## Phase 3: User Story 1 - Framework Update (Priority: P1)

**Goal**: Application uses latest React/Firebase/Vite and builds successfully.
**Independent Test**: `npm install` works, `npm run build` succeeds, app renders.

### Tests for User Story 1

- [X] T011 [P] [US1] Create basic App.test.jsx to verify app rendering in tests/unit/

### Implementation for User Story 1

- [X] T012 [P] [US1] Upgrade Material UI dependencies to v6 (compatible with React 19)
- [X] T013 [P] [US1] Update global styles/SASS usage for Vite compatibility in src/base.scss
- [X] T014 [US1] Verify and fix image asset handling in Vite (assets folder)
- [X] T015 [US1] Run full production build `npm run build` and fix errors

**Checkpoint**: App runs locally with Vite, tests pass, and builds for production.

## Phase 4: User Story 2 - Backend Connection (Priority: P1)

**Goal**: User can login and send messages using Firebase v11 (Modular SDK).
**Independent Test**: Login successful, Message appears in UI and persists.

### Tests for User Story 2

- [X] T016 [P] [US2] Create test for AuthContext (mocked Firebase) in tests/unit/AuthContext.test.jsx
- [X] T017 [P] [US2] Create test for ChatContext (mocked Firebase) in tests/unit/ChatContext.test.jsx

### Implementation for User Story 2

- [X] T018 [US2] Refactor src/service/firebase.js to use Firebase v11 Modular SDK
- [X] T019 [US2] Refactor src/context/AuthContext.js to use modular auth methods (signIn, signOut, etc.)
- [X] T020 [US2] Refactor src/context/ChatContext.js to use modular RTDB methods (ref, onValue, push, etc.)
- [X] T021 [US2] Refactor src/context/UserContext.js to use modular RTDB methods
- [X] T022 [US2] Refactor src/context/MsgContext.js to use modular Messaging methods (if supported)
- [X] T023 [US2] Verify manual login flow in the UI

**Checkpoint**: Authentication and Chat functionality fully restored with new SDK.

## Phase 5: Polish & Cross-Cutting Concerns

- [X] T024 Remove unused legacy files (e.g. babel.config.js)
- [X] T025 Update README.md with new start/build/test commands
- [X] T026 Add Git hook for pre-commit linting (optional)

## Dependencies & Execution Order

1. **Setup (Phase 1)**: Must be done first to switch to Vite.
2. **Foundational (Phase 2)**: Ensures the app boots. Blocks everything else.
3. **User Story 1 (Phase 3)**: Stabilizes the UI libraries (MUI, React).
4. **User Story 2 (Phase 4)**: Migrates the logic (Firebase). Depends on a running app.
   - *Note*: You could technically do US2 logic refactoring in parallel with US1 UI work if files don't overlap, but sequential is safer for a major migration.

## Parallel Execution Opportunities

- **Setup**: Installing dependencies (T002, T005) can be done while writing config files (T003).
- **US1**: MUI upgrade (T012) and SASS fixes (T013) affect different files.
- **US2**: Context refactoring (T019, T020, T021) can be done in parallel by different developers (or agents) as they touch distinct files.
