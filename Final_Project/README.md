# Solar System Explorer — React (Final Project)

Kaiden Holman. Project 5 rebuilt with React, React Router, and the same Firebase project.

## Run it

```bash
npm install
npm run dev      # open the URL Vite prints, usually http://localhost:5173
npm run build    # production build in dist/
```

## Deploying to GitHub Pages

`vite.config.js` sets `base: './'` and the app uses `HashRouter`, so the build runs from
any subfolder (URLs look like `.../10/#/explore`) and refreshing a page never 404s.

1. `npm run build` → copy everything inside `dist/` into the `10` folder of the github.io repo.
2. Add a "Project 6" link to `10/` on the github.io landing page.
3. Push this source code (without `node_modules` or `dist`, which `.gitignore` already skips)
   to its own repository.

## Routes (8)

| Path | Page | Login required |
| --- | --- | --- |
| `/` | Home: log in / create account, or welcome panel | No |
| `/explore` | Step 1 — choose a category (data from Firebase) | Yes |
| `/explore/:categoryId` | Step 2 — choose a world | Yes |
| `/explore/:categoryId/:worldId` | World details | Yes |
| `/data` | Data tables | Yes |
| `/contact` | Contact Us (saves to Firebase `/contacts`) | Yes |
| `/account` | Change password, log out | Yes |
| `*` | Not found | No |

## Structure

```
src/
  main.jsx                 attaches React to #root, wraps App in router + auth
  App.jsx                  route map
  firebase/                config + friendly error messages
  context/                 AuthProvider (onAuthStateChanged) + useAuth()
  hooks/                   useAsyncAction (spinner/success/error), useSolarSystem (loads data)
  components/              Layout, Header, Footer, ProtectedRoute, StatusMessage, PageIntro,
                           Breadcrumb, ChoiceCard, StepIndicator, WorldFigure, InfoSection,
                           StatsTable, FormField, auth/{LoginForm, SignupForm,
                           ChangePasswordForm, LogoutButton}
  pages/                   Home, ExploreLayout, Categories, Worlds, WorldDetail, Data,
                           Contact, Account, NotFound
  data/worldStats.js       numbers for the Data page
public/img/                planet images (database paths like "img/mars.jpg" load from here)
```

External libraries: `react-router-dom` (routing), `firebase` (auth + Realtime Database),
`react-spinners` (loading spinner). No jQuery, no `document`/`$` in any component.

## Project 5 issues fixed in this version

- `firebase.js` exported `emailAuthProvider` (lowercase) while `auth.js` imported
  `EmailAuthProvider`, so the module failed to load and login/sign-up/change password broke.
- Exploration read the database path `solarSystem`, but the imported JSON's key is
  `solar-system`. Both are now checked.
- `exploration.js` called `document.getElementbyId` (typo) and used ids that didn't exist in the
  HTML (`detail-view`, `detail-heading`, `detail-content`, `world-list`).
- Duplicate `id="status"` on the Exploration page; "Back to Categories>" typo.
- HTML files in `html-files/` linked `css/` and `js/` as if they were siblings, so styles and
  scripts didn't load; Project 5's `img/` folder had only the favicon.
- Every page's `<title>` still said "Project 3".
- CSS: a rule nested inside `.card h3 button:focus-visible` did nothing; `textarea` was unstyled.

## Firebase checklist

- Authentication → Sign-in method: Email/Password enabled.
- Realtime Database contains the `solar-system` data (import `solar-system-firebase.json` from
  Project 5 if it's missing). If the console shows a database URL other than
  `https://project-5-f2aba-default-rtdb.firebaseio.com`, update `databaseURL` in
  `src/firebase/config.js`.
- Rules should let signed-in users read the data and write contacts, for example:

```json
{
  "rules": {
    "solar-system": { ".read": "auth != null" },
    "contacts": { ".write": "auth != null" }
  }
}
```
