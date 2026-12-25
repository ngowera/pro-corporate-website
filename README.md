# ProCorporate website

The public ProCorporate product website, built with Next.js and deployed to GitHub Pages.

## Local development

```sh
npm ci
npm run dev
```

## GitHub Pages deployment

Pushes to `main` build a static export into `out/` and deploy it through GitHub Actions. The workflow expects the repository name `pro-corporate-website`, which is used as the Pages base path.

In the repository settings, make sure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**. The first successful workflow run publishes the site at `https://ngowera.github.io/pro-corporate-website/`.
