# SkyCast — Multi-Page Weather App

A responsive, client-side weather application built with React, React Router,
and the Open-Meteo REST API. Built as a course project demonstrating
multi-page routing, asynchronous data fetching, and local storage
persistence.

## Features

- **Three routed pages** (`/`, `/about`, `/contact`) navigated client-side
  with React Router — no full page reloads.
- **Live weather dashboard**: fetches temperature, humidity, wind speed, and
  conditions for a default city on mount, and re-fetches automatically when
  a new city is selected from a dropdown of six global cities.
- **Persistent preferences**: temperature unit (°C/°F) and light/dark theme
  are stored in `localStorage` and restored automatically on reload.
- **Accessible contact form** with paired `<label>`/`<input>` elements,
  client-side validation, and ARIA error messaging.
- Loading and error states, a manual refresh button, and a fully responsive
  layout (mobile → desktop).

## Why Open-Meteo?

This project uses the [Open-Meteo](https://open-meteo.com) REST API instead
of OpenWeatherMap because Open-Meteo's current-weather endpoint is free,
requires **no API key or account signup**, and has no request-count
restrictions for non-commercial use. This keeps the project immediately
runnable for grading/review without any secret configuration. Swapping in
OpenWeatherMap (or another provider) only requires editing
`src/utils/weatherApi.js`.

## Tech Stack

- React 18
- React Router v6
- Vite (dev server & bundler)
- Plain CSS (CSS custom properties for theming, flexbox/grid for layout)

## Project Structure

```
src/
  components/
    Navbar.jsx        # shared nav bar rendered on every route
  pages/
    Home.jsx           # weather dashboard (default route)
    About.jsx           # static build-stack info
    Contact.jsx         # accessible contact form
  hooks/
    useLocalStorage.js # generic localStorage-synced state hook
  utils/
    weatherApi.js       # city list + Open-Meteo fetch helper
  App.jsx               # route definitions + theme state
  main.jsx               # app entry point (BrowserRouter)
  index.css              # global responsive styles
```

## Local Setup

Requirements: Node.js 18+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the printed local URL (default: http://localhost:5173)
```

To build a production bundle:

```bash
npm run build
npm run preview
```

## Environment Variables / API Keys

**None required.** Open-Meteo's current-weather endpoint is public and
key-free. If you later switch to a provider that requires a key (e.g.
OpenWeatherMap), create a `.env` file at the project root:

```
VITE_WEATHER_API_KEY=your_key_here
```

and reference it in `weatherApi.js` via `import.meta.env.VITE_WEATHER_API_KEY`.

## Deploying / Submitting

1. Push this folder to a new **public** GitHub repository.
2. Confirm the repo is publicly visible (e.g. open it in a private/incognito
   browser window while logged out).
3. Include the repository URL in your project report.
