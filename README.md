# Sahytrex Technologies

The organization website uses React, Vite, Tailwind CSS and D3. The customized shadcn-style controls live in `src/components/ui/` and use Radix primitives. The site serves its fonts locally.

## Run locally

Use Node.js 24 LTS or 26 and npm. From the website repository, run `npm ci` followed by `npm run dev`. Open the local URL printed by Vite.

## Verify changes

- `npm run build` produces the static site in `dist/`.
- `npm test` checks that build in installed Google Chrome with Playwright at four viewport sizes. It covers navigation, dialogs, reduced motion and the animation controls.
- `npm run preview` serves the production build locally.

## Edit the site

Edit sections and links in `src/main.jsx`, colors and responsive styles in `src/styles.css`, and the particle animation in `src/Field.jsx`. Keep the reduced-motion fallback and keyboard controls intact.

## Publish to GitHub Pages

Use short-lived branches such as `feat/module-catalog` or `fix/navigation`. Open a pull request into `main`. GitHub Actions builds the site and runs Chrome smoke tests on pull requests and pushes to main. Wait for checks to pass before starting the separate manual deployment.

Create the public repository `Sahytrex/sahytrex.github.io` without starter files if it doesn't exist. The site assumes the organization domain root. In repository Settings → Pages, choose GitHub Actions as the source. Push the local main branch manually.

Pushing commits does not deploy the site. Choose Actions → Deploy website → Run workflow and select main. The workflow builds and publishes `dist/`. After it completes, check https://sahytrex.github.io/ and confirm the logo, navigation and animation load.
