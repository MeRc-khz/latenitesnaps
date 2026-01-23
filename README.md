# Latenitesnaps (React Video Chat)

A modern React Video Chat application using Firebase for authentication and real-time data, and WebRTC for video calls.

## Tech Stack
- **Frontend**: React 18/19, Vite
- **UI Library**: Material UI v6
- **Styles**: SCSS
- **Backend**: Firebase (Auth, Realtime Database, Messaging)
- **Testing**: Vitest, React Testing Library

## Prerequisites
- Node.js (v18+)
- npm

## Getting Started

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Start Development Server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173).

3. **Build for Production**
   ```bash
   npm run build
   npm run preview
   ```

4. **Run Tests**
   ```bash
   npm test
   ```

## Firebase Configuration
Configuration is located in `src/service/firebase.js`. Ensure you have valid credentials.