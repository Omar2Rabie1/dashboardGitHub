# GitHub User Dashboard - Project Documentation

## Project Overview
This project is a production-style GitHub User Dashboard built with Next.js App Router, focused on premium aesthetics, polished motion, and modular architecture.  
Users can search any GitHub username, fetch profile/repository data from the public GitHub API, and review repository insights through responsive charts.

## Features Implemented
- GitHub username search with Enter submit + debounced fetch behavior.
- API integration for user profile and repositories.
- Profile card with avatar, bio, location, company, website, followers, and account date.
- Repository analytics cards (stars, active repos, average size).
- Repositories section with:
  - name filter
  - sorting (updated, stars, name)
  - grid/list view toggle
- Recharts visualizations:
  - language distribution pie chart
  - top repositories by stars bar chart
  - repository creation timeline area chart
- Dark/light mode toggle with localStorage persistence.
- Recent user search history (stored in localStorage).
- Loading and error states.
- Toast notifications for API failures.
- Fully responsive dashboard layout with premium glassmorphism styling and gradients.

## UI/UX Design Philosophy
The interface is designed to feel like a polished SaaS analytics product:
- **Visual hierarchy:** high-contrast titles, soft muted support text, structured card grouping.
- **Premium surfaces:** translucent glass cards, subtle blur, smooth corner radii, soft shadows.
- **Motion discipline:** hover lift, content fade-in, icon transitions, no noisy over-animation.
- **Readable density:** concise metadata patterns and spacing consistency across all sections.
- **Adaptive layout:** desktop sidebar experience with elegant stacked mobile composition.

## Libraries and Why They Were Chosen
- `next` + `react`: modern app platform and component model.
- `tailwindcss`: rapid, consistent utility-driven design system implementation.
- `framer-motion`: premium interaction and entrance animations.
- `recharts`: responsive chart primitives with tooltips/legends.
- `axios`: clean API client abstraction with simple response handling.
- `lucide-react`: modern iconography aligned with SaaS visual language.
- `react-hot-toast`: polished async feedback for failures/actions.
- `date-fns`: reliable, lightweight date formatting utilities.
- `clsx` (installed): conditional class composition support for future extension.

## Folder Structure Explanation
```txt
src/
  app/
    globals.css
    layout.js
    page.js
  components/
    dashboard/
      DashboardPage.jsx
    layout/
      Header.jsx
      Sidebar.jsx
    ui/
      LoadingSpinner.jsx
      SearchBar.jsx
      StatCard.jsx
      ThemeProvider.jsx
      ThemeToggle.jsx
    profile/
      ProfileCard.jsx
    repos/
      RepoCard.jsx
      RepoFilters.jsx
      RepoList.jsx
    charts/
      ChartCard.jsx
      LanguagesPieChart.jsx
      StarsBarChart.jsx
      RepoTimelineChart.jsx
  hooks/
    useGitHubUser.js
    useTheme.js
  services/
    githubService.js
  utils/
    chartHelpers.js
    formatters.js
    repoHelpers.js
PROJECT_DOCUMENTATION.md
```

## Component-by-Component Explanation
- `DashboardPage`: orchestration layer for dashboard state, sections, and feature composition.
- `Sidebar`: premium navigation shell and sticky desktop context panel.
- `Header`: dashboard heading, search, recent searches, and theme toggle.
- `ThemeProvider` / `ThemeToggle`: theme context management and UI control.
- `ProfileCard`: rich user profile summary surface.
- `StatCard`: reusable KPI card component.
- `RepoFilters`: repository filter/sort/view controls.
- `RepoCard` + `RepoList`: reusable repository rendering with grid/list behavior.
- `ChartCard`: consistent chart container styling and layout.
- `LanguagesPieChart`, `StarsBarChart`, `RepoTimelineChart`: focused analytics visualizations.
- `LoadingSpinner`: user-friendly loading placeholder.

## State Management Approach
State is managed with React hooks and scoped locally by concern:
- `useGitHubUser` owns remote data lifecycle (loading/error/user/repos), query state, and search history.
- Dashboard-level UI state (repo filter text, sort mode, list/grid mode) is held in `DashboardPage`.
- Theme is globally managed via `ThemeProvider` context and consumed through `useTheme`.

This keeps concerns separated, testable, and easy to evolve.

## API Integration Details
`services/githubService.js` centralizes all GitHub API calls:
- `GET /users/{username}`
- `GET /users/{username}/repos?per_page=100&sort=updated`

The hook `useGitHubUser` calls `fetchGithubDashboardData` with `Promise.all` for efficient parallel loading.  
Errors are normalized into user-friendly messages and surfaced in both inline UI and toast notifications.

## Data Transformation Logic for Charts
`utils/chartHelpers.js` contains transformation functions:
- `buildLanguageData`: counts repositories by primary language (with `Unknown` fallback).
- `buildTopStarsData`: sorts repos by stars and keeps top N for bar chart.
- `buildRepoTimelineData`: groups repositories by month-year for trend analysis.

These transformations are memoized in `useGitHubUser` to avoid unnecessary recalculation.

## Filtering and Sorting Implementation
`utils/repoHelpers.js`:
- `filterAndSortRepos`:
  - text filter by repo name (case-insensitive)
  - sort by stars, updated timestamp, or alphabetical name
- `getRepoInsights`:
  - total stars
  - total forks
  - average repo size
  - active repository count

This keeps UI components simple while preserving reusable business logic.

## Dark Mode Implementation
- Theme state (`light`/`dark`) is persisted in `localStorage` as `dashboard-theme`.
- `ThemeProvider` sets `data-theme` on `<html>`.
- `globals.css` defines theme tokens using CSS variables and theme-aware card styles.
- Toggle transitions are animated for smooth perception.

## Animation Implementation Details
Framer Motion is used for:
- card hover lift effects (`StatCard`, `RepoCard`)
- icon transition in theme toggle
- sidebar nav interaction
- content fade-in transitions after data loads

Animations are subtle, short-duration, and interaction-driven to preserve clarity and performance.

## Responsive Design Strategy
- Main layout uses a desktop-first split (`Sidebar` + `main`) and collapses naturally on smaller screens.
- Grid sections use responsive breakpoints (`sm`, `md`, `xl`) to avoid overcrowding.
- Cards and chart wrappers maintain consistent spacing and readable vertical stacking on mobile.

## Loading and Error Handling Strategy
- Loading state renders a centered animated loader card.
- API failures trigger:
  - inline contextual error panel
  - toast notification feedback
- Empty repository filter results render an explicit empty state card.

## How to Run the Project
1. Install dependencies:
   ```bash
   npm install
   ```
2. Start development server:
   ```bash
   npm run dev
   ```
3. Open:
   [http://localhost:3000](http://localhost:3000)

## Assumptions Made
- Public GitHub API rate limits are acceptable for normal development usage.
- Repositories list is capped by GitHub endpoint pagination to first 100 repos (intentional for speed).
- Authentication/token support is not required for the initial version.

## Possible Future Improvements
- Add authenticated mode with GitHub token for higher rate limits.
- Add server-side caching via Next.js route handlers and revalidation.
- Add pagination support for repositories beyond 100.
- Add downloadable PDF report or CSV export.
- Add richer KPI trends (weekly activity, star growth, fork growth).
- Add accessibility pass for keyboard navigation shortcuts and reduced-motion preferences.

## Optimization Ideas
- Move API fetch to route handlers with edge caching.
- Add SWR or React Query for stale-while-revalidate behavior.
- Lazy-load chart components with dynamic imports.
- Add skeleton loaders per section for finer-grained perceived performance.
- Add unit tests for utility transformers and integration tests for search flows.
