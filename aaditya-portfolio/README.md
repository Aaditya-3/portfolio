# Aaditya Kothari — Portfolio

A minimalist, responsive React portfolio built with Vite. It uses the information in the supplied resume and is configured for GitHub Pages.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Build for production

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Deploy to GitHub Pages

1. Create a GitHub repository (for example, `aaditya-portfolio`).
2. Upload the contents of this folder to the repository's `main` branch. Keep the `.github/workflows/deploy.yml` file.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, set **Source** to **GitHub Actions**.
5. Open the **Actions** tab. The workflow will build the Vite app and publish it to GitHub Pages after the push.
6. Your site URL will appear in the workflow deployment and in **Settings → Pages**.

`vite.config.js` uses a relative base path, so it can be published from a project repository without editing the base URL.

## Personal details to double-check

- The resume gives the LinkedIn display name as `Aaditya Kothari`, but does not include a profile URL. The portfolio displays the name as text rather than guessing a URL.
- The phone number and email are shown exactly as they appear in the resume. Remove the phone number from `src/main.jsx` if you prefer not to publish it publicly.

## Updating content

Edit the profile, projects, skills, and achievements near the top of `src/main.jsx`. Visual styling is in `src/styles.css`.
