# Teammate frontend architecture

Teammate is a React 19 and Vite single page application using JavaScript, React Router, Tailwind CSS 4, Lucide icons, and browser LocalStorage. It is a frontend prototype; auth, email verification, role permissions, chat, notifications, and files are mock behaviors and do not communicate with a server.

## Structure

- `src/main.jsx` mounts the app and global CSS.
- `src/App.jsx` defines public auth routes and the protected application route tree.
- `src/context/AppContext.jsx` owns the mock account, profiles, projects, collaboration requests, task board, chat messages, files, reviews, notifications, and LocalStorage persistence.
- `src/data/mockData.js` contains demo profiles and project/workspace fixtures.
- `src/utils/compatibility.js` contains the configurable, explainable compatibility model.
- `src/pages` contains auth, dashboard, profile, discovery, projects, collaboration, settings, and workspace pages.
- `src/components` contains shared layout and UI components.

## Discovery score

`scoreCandidate` applies weighted factors: domain experience 35%, skill overlap 25%, previous project relevance 15%, skill level 10%, availability 10%, and location 5%. The weights are exported from `compatibility.js` for configuration. Missing domain, skill, or location context receives a neutral or partial score; no random values or external AI are used. Current mock profiles include banking and healthcare examples to illustrate domain relevance.

## Local development limits

LocalStorage data is browser-local and is not secure authorization or shared collaboration state. Email verification flags are fixture data. Chat, task updates, notifications, and file entries are local mock interactions; they are ready for future API/WebSocket adapters but are not real-time network features. File upload does not persist file bytes. The demo does not claim exact-distance location filtering; it avoids collecting street addresses.
