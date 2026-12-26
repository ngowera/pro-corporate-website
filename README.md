# ProCorporate website

The public ProCorporate product website, built with Next.js and deployed to GitHub Pages.

## Local development

```sh
npm ci
npm run dev
```

## GitHub Pages deployment

Pushes to `main` build a static export into `out/` and deploy it through GitHub Actions.

In the repository settings, make sure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions**.

## Custom domain

The site is configured for `https://procop.afrisoft.store/`.

In Namecheap **Advanced DNS**, add a CNAME record:

- Host: `procop`
- Type: `CNAME Record`
- Value: `ngowera.github.io`
- TTL: Automatic

Then add `procop.afrisoft.store` under **GitHub repository Settings → Pages → Custom domain**, and enable **Enforce HTTPS** after DNS verification completes.
