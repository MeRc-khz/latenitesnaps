# Research: Update Frameworks & Backend

**Feature**: Update Frameworks
**Date**: 2026-01-23

## Decisions

### 1. Database: MongoDB
- **Decision**: **Exclude** MongoDB from scope.
- **Rationale**: A codebase search for "mongo" returned zero results in the source code. The project currently relies solely on Firebase. Adding MongoDB would be a new feature, not a "reconnection".
- **Alternatives**: None. Focus on Firebase.

### 2. Build System: Vite vs Webpack
- **Decision**: Migrate from Webpack to **Vite**.
- **Rationale**: "Modern Standards Compliance" (Principle I). Vite is the industry standard for React SPAs in 2026, offering significantly faster dev server start/HMR and simpler configuration than Webpack.
- **Impact**: 
  - Remove `webpack`, `babel-loader`, etc.
  - Add `vite`, `@vitejs/plugin-react`.
  - Rename `index.js` to `main.jsx` (Vite convention) or keep and configure.
  - Move `index.html` to root.

### 3. Testing Framework: Vitest
- **Decision**: Adopt **Vitest** + **React Testing Library**.
- **Rationale**: 
  - **Vitest** is the modern standard, faster than Jest, and integrates natively with Vite.
  - **React Testing Library** encourages accessibility and user-centric testing (Principle III & IV).
- **Implementation**: Add `vitest`, `jsdom`, `@testing-library/react`.

### 4. React Version
- **Decision**: Update to **React 19** (Latest Stable).
- **Rationale**: Principle I.
- **Caveat**: Ensure `firebase` and `mui` are compatible. (MUI v6 supports React 19).

### 5. Backend: Firebase
- **Decision**: Update to **Firebase JS SDK v11**.
- **Rationale**: Latest modular SDK.
- **Action**: Refactor `src/service/firebase.js` to ensure it uses the modular import syntax (v9+) if it isn't already, and verify v11 compatibility.
