# GitHub User Dashboard

Search any GitHub username and read their profile, repositories and language mix in one dashboard.

<!-- Add the live demo link once the deployment is confirmed. -->
<!-- Add 1-2 screenshots here: docs/dashboard-light.png, docs/dashboard-dark.png -->

## Features

- Username search with Enter to submit and debounced fetching
- Profile card with avatar, bio, location, company, website, followers and join date
- Analytics cards for total stars, active repos and average repo size
- Repository list with name filter, sorting (updated, stars, name) and a grid/list toggle
- Three charts with Recharts: language distribution, top repos by stars, repository creation timeline
- Light and dark theme, remembered in localStorage
- Recent searches kept in localStorage
- Loading and error states, with toast notifications when the API fails
- Responsive layout

## Tech

Next.js (App Router), JavaScript, Tailwind CSS, Recharts, Framer Motion, axios, date-fns, lucide-react, react-hot-toast.

The app uses the public GitHub REST API without a token, so heavy use can hit the unauthenticated rate limit.

## Run locally

```bash
npm install
npm run dev
```

`PROJECT_DOCUMENTATION.md` has the longer write-up of the design decisions.
