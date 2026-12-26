# Teammate

**Find the Right People. Build Better Projects.**

Teammate is a JavaScript frontend prototype for skill-based teammate discovery and project collaboration. It supports students, freelancers, developers, and working professionals with optional student email verification.

## Run locally

```sh
npm install
npm run dev
```

Create a production bundle with `npm run build`.

## Frontend architecture

- React 19, Vite, JavaScript, Tailwind CSS 4, React Router, and Lucide React.
- React Context and LocalStorage provide browser-local demo persistence.
- Teammate compatibility is calculated in `src/utils/compatibility.js` with configurable weights and visible score reasons.
- Mock accounts, project data, portfolio examples, and workspace activity live in `src/data/mockData.js`.

Authentication, email verification, authorization, collaboration messages, notifications, and file sharing are frontend demonstrations. No backend or external AI, maps, or storage service is used. See [PROJECT_STATUS.md](PROJECT_STATUS.md) for architecture and prototype limitations.
