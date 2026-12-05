# Theodore Schramm — campaign website

A one-page static site: React 19, React Router, Tailwind 4 and DaisyUI 5,
built with Vite into plain static files.

## Run it

```sh
yarn          # install
yarn dev      # http://localhost:5173 with hot reload
```

## Check it before a pull request

```sh
yarn lint
yarn test --run
yarn build && yarn preview   # then run Lighthouse on the preview URL
```

## Build

```sh
yarn build    # writes the bundled site to dist/
```

Upload the contents of `dist/` to any static host, and configure the host to:

- serve `index.html` for paths that match no file, so the app's routes work;
- cache `assets/` long-term (the file names are hashed) but not `index.html`;
- send security headers: `Content-Security-Policy` (including
  `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff` and
  `Referrer-Policy: strict-origin-when-cross-origin`.

## Editing the site

- **Words:** `src/lib/content/site.ts` and `src/lib/content/issues.ts`.
- **Colors:** the `theodore` theme at the top of `src/app/index.css`.
- **Photos:** replace the files in `public/images/`, keeping the names, and
  update `width`/`height` in `Hero.tsx` and `AboutSection.tsx` if the size
  changes.
- **Donate button:** set `donateUrl` in `src/lib/content/site.ts`.
