# Chrome Extension Policy Site

A lightweight React + TypeScript + Tailwind CSS landing page you can host on GitHub Pages to satisfy Chrome Web Store requirements for Terms of Service, Privacy Policy, and user support information.

## Getting started

```bash
npm install
npm run dev
```

The development server uses Vite. Open the printed local URL to preview updates in real time.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local development server. |
| `npm run build` | Type-check the project and build the production bundle. |
| `npm run preview` | Preview the production build locally. |
| `npm run deploy` | Build the site and publish the `dist` folder to the `gh-pages` branch using [gh-pages](https://github.com/tschaub/gh-pages). |

## Deploying to GitHub Pages

1. Push this project to a GitHub repository (e.g. `yourname/extension-policies`).
2. Run `npm run deploy`. The script builds the site and publishes `dist/` to a `gh-pages` branch.
3. In your GitHub repository settings, enable **Pages** and choose the `gh-pages` branch with the `/` root.
4. Update the Chrome Web Store listing to reference the GitHub Pages URL in the **Privacy Practices** section.

> **Note:** If your GitHub Pages site is served from a subpath (e.g. `https://yourname.github.io/extension-policies/`), the included `vite.config.ts` already uses a relative base path (`./`). No additional configuration is required.

## Customization checklist

- Update contact emails in the "Support & contact" section of `src/App.tsx`.
- Extend the Terms and Privacy policy sections with product-specific details.
- Replace the site title in `index.html` and header branding in `App.tsx`.
- Adjust the Tailwind palette inside `tailwind.config.ts` to match your brand.
- Add screenshots or marketing content in new sections if needed.

## License

This template is provided under the MIT license. You can use it for commercial Chrome extension launches without attribution.
