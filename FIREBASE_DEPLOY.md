# Firebase hosting

This project is configured for Firebase Hosting static deployment.

## Quick deploy

1. Install the Firebase CLI if you haven't already:
   ```bash
   npm install -g firebase-tools
   ```

2. Log in to Firebase:
   ```bash
   firebase login
   ```

3. Open `.firebaserc` and replace `YOUR_FIREBASE_PROJECT_ID` with your actual Firebase project ID.

4. Build and deploy:
   ```bash
   bun run build
   firebase deploy
   ```

Or use the convenience script:
```bash
bun run firebase:deploy
```

## What was added

- `firebase.json` — Firebase Hosting configuration with SPA rewrite rules and cache headers.
- `.firebaserc` — Default Firebase project placeholder.
- `scripts/postbuild.mjs` — After `vite build`, this script uses the SSR server output to render every route to a static HTML file (`dist/client/index.html`, `dist/client/admin/index.html`, etc.) so the TanStack Start app can hydrate correctly on Firebase Hosting.
- `package.json` — New `firebase:deploy` script and `postbuild` step.

## Important limitations

- **Public pages** (home, sections, gallery) will render and work on Firebase Hosting because they are generated as static HTML.
- **Admin panel / server functions** (password check, image upload, custom-section edits) require a running backend. Firebase Hosting serves only static files, so those features will not work unless you also deploy the SSR server to **Firebase Cloud Functions** or keep using Lovable's built-in deployment.
- For a fully-featured Firebase deployment, deploy the `dist/server` output to Cloud Functions and proxy requests to it from Firebase Hosting.

## Build output

After `bun run build`:
- `dist/client/` — static assets and pre-rendered HTML files (this is what Firebase Hosting serves).
- `dist/server/` — SSR server bundle (used by the postbuild script; needed for Cloud Functions if you add them later).

Do not commit the `dist/` folder to git.
