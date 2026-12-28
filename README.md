# Green Plate — Recipe Finder

A responsive React recipe finder using TheMealDB public API.

## Features
- Home, recipe categories, category recipe lists and recipe detail routes.
- API loading and error states.
- `AbortController` cleanup in `useEffect` to cancel stale requests.
- Responsive layout and mobile navigation.
- Demo login/signup UI and logout using localStorage.

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open Terminal and run:

   ```bash
   npm install
   npm run dev
   ```

4. Open the local URL printed in the terminal (usually `http://localhost:5173`).

## Build
```bash
npm run build
npm run preview
```

## Deploy
### Netlify
- Push this project to a GitHub repository.
- In Netlify, choose **Add new site → Import an existing project**.
- Select your repository.
- Build command: `npm run build`
- Publish directory: `dist`
- Deploy the site.

### Vercel
- Import the GitHub repository in Vercel.
- Framework preset: Vite
- Build command: `npm run build`
- Output directory: `dist`
- Deploy.

## Routes
- `/` — Home
- `/recipes` — Categories from TheMealDB
- `/recipes/:category` — Meals in a category
- `/recipes/:category/:id` — Meal details
- `/login` — Demo login
- `/signup` — Demo signup

## Important note about authentication
Login and signup are frontend demonstrations only. They do not create secure accounts or connect to a backend. Do not enter a real password. A real authentication system requires a backend and secure password handling.
