export default function About() {
  return (
    <main className="page about-page">
      <h1>About SkyCast</h1>
      <p>
        SkyCast is a multi-page, client-side weather application built to
        demonstrate modern React architecture: component-based UI, client-side
        routing, asynchronous REST API integration, and persisted user
        preferences via local storage.
      </p>

      <h2>Build Stack</h2>
      <ul className="stack-list">
        <li><strong>React 18</strong> — component-driven UI and hooks (useState, useEffect, useCallback).</li>
        <li><strong>React Router v6</strong> — client-side, single-page routing between Home, About, and Contact.</li>
        <li><strong>Vite</strong> — fast development server and production bundler.</li>
        <li><strong>Open-Meteo REST API</strong> — free, key-free weather data source (temperature, humidity, wind, conditions).</li>
        <li><strong>Browser Local Storage</strong> — persists the user's temperature-unit preference across sessions.</li>
        <li><strong>Plain CSS</strong> — responsive layout using flexbox/grid and CSS custom properties for theming.</li>
      </ul>

      <h2>Architecture Notes</h2>
      <p>
        Data fetching lives in <code>src/utils/weatherApi.js</code>, state
        persistence is abstracted into the reusable{' '}
        <code>useLocalStorage</code> hook, and each route is a self-contained
        page component under <code>src/pages</code>. The shared{' '}
        <code>Navbar</code> component renders on every route without causing a
        full page reload, thanks to React Router's <code>NavLink</code>.
      </p>
    </main>
  )
}
