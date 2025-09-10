# Copilot Instructions for AI Coding Agents

## Project Overview
This is a simple React-based frontend project, likely for the "Adopt Me!" app. The codebase is minimal and consists of static files in the `src/` directory:
- `index.html`: Loads React via CDN and mounts the app to the `#root` div.
- `App.js`: Main React component file (entry point for custom logic).
- `style.css`: Project styles.

## Architecture & Data Flow
- The app is a single-page React application rendered into the `#root` div in `index.html`.
- React and ReactDOM are loaded via CDN in development; no build tooling (Webpack, Vite, etc.) is present.
- All custom React code should be placed in `src/App.js` and imported into `index.html` via a script tag if needed.

## Developer Workflows
- **Development:** Open `index.html` directly in a browser. No build step required.
- **Adding Components:** Create new `.js` files in `src/` and use UMD-style React (no imports/exports unless using a bundler).
- **Styling:** Edit `src/style.css` and link in `index.html`.
- **No automated tests or build scripts** are present; all changes are manual and visible via browser refresh.

## Project-Specific Conventions
- React components are written using UMD style (function components, no JSX unless using Babel).
- If using JSX, ensure Babel is loaded via CDN in `index.html`.
- All scripts should be referenced in `index.html` using `<script>` tags.
- No state management libraries or routing are present; keep logic simple and local to components.

## Integration Points & External Dependencies
- React and ReactDOM are loaded from CDN (see `index.html`).
- No backend/API integration is present in the current codebase.
- All assets and logic are local to the `src/` directory.

## Examples & Patterns
- Main entry point:
  ```html
  <div id="root"></div>
  <script>
    const App = () => React.createElement('h1', null, 'Hi');
    ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
  </script>
  ```
- For new components, define them as functions and use `React.createElement`.

## Key Files
- `src/index.html`: App shell, CDN scripts, root div
- `src/App.js`: Main React component logic
- `src/style.css`: Styles

---

If any conventions or workflows are unclear, please provide feedback so this guide can be improved.
