# Quickstart: Latenitesnaps (Vite Migration)

## Prerequisites
- Node.js (Latest LTS recommended, v18+)
- NPM or Yarn

## Setup
1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Environment Variables**
   Ensure you have a `.env` file (or use hardcoded config for dev if safe, but `.env` is preferred).
   *Note: Original project had hardcoded Firebase config in `firebase.js`. Future improvements should move this to `.env`.*

## Development
Start the Vite development server:
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) (default Vite port) or the port shown in terminal.

## Testing
Run the test suite (Vitest):
```bash
npm test
```

## Production Build
Build the application for production:
```bash
npm run build
```
Preview the production build locally:
```bash
npm run preview
```

## Migration Notes (Webpack -> Vite)
- `index.html` is now in the project root.
- Entry point is `src/index.js` (or `src/main.jsx`).
- Imports are strictly ESM.
- `require` is not supported (use `import`).
