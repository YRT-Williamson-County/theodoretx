# Theodore Schramm campaign site

A one-page static React site for Theodore Schramm, built to plain static
files. No backend, no runtime data fetching. Read the root
`CLAUDE.md` and `CONTRIBUTING.md` first: branch off master, open a pull request,
never commit to master.

## Deployment

The site is meant to be compiled into a bundle (`yarn build`, output in
`dist/`) and served as static files. To keep costs minimal, don't add Docker,
containers, an application server, server-side rendering, serverless functions
or a database unless the user asks for it.

## Layout

```
theodore/
  index.html              # Static head: lang, charset, viewport, Open Graph
  public/                 # favicon, robots.txt, sitemap.xml, images/ (WebP)
  src/
    main.tsx              # Renders <RootProvider /> only
    app/                  # UI
      App.tsx             # Layout shell: header, <Outlet />, footer
      index.css           # The only stylesheet: Tailwind, DaisyUI "theodore" theme
      components/
        HomePage.tsx      # The page, assembled from home/
        NotFound.tsx      # Catch-all route (lazy-loaded)
        home/             # One file per page section
        layout/           # SiteHeader, SiteFooter
        shared/           # Seo, ButtonLink, SectionHeader
    lib/                  # Not UI
      content/            # All copy: site.ts, issues.ts — edit text here
      context/            # RootProvider, RouterProvider
      seo/meta.ts         # pageTitle(), canonicalUrl()
      types/content.ts    # Content types (T suffix)
    tests/                # Vitest
```

## Rules

- Runtime dependencies are React, React Router and Tailwind. Adding one needs
  a stated reason.
- Copy lives in `lib/content/`, not in components.
- Colors come from the DaisyUI theme in `index.css` (`primary` navy,
  `secondary` red, `accent` blush, `neutral` deep navy). Never hardcode them.
- Every route renders `<Seo>` with a title and description.
- Every `<img>` has `width`, `height` and real `alt` text, and is WebP.
- Files stay under 150 lines. Prettier and the import-group order from
  `app/CLAUDE.md` apply.
- Before a pull request: `yarn lint`, `yarn test --run`, `yarn build`, then
  Lighthouse against `yarn preview`.
