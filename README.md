# Theodore Schramm — campaign website

A one-page static site: React 19, React Router, Tailwind 4 and DaisyUI 5,
built with Vite and served by nginx.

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

## Production container

```sh
docker compose -f docker-compose.prod.yaml up --build
```

nginx serves the build on http://localhost:5174 with security headers
(`Content-Security-Policy`, `X-Content-Type-Options`, `Referrer-Policy`,
`frame-ancestors`) and long caching for hashed assets.

## Editing the site

- **Words:** `src/lib/content/site.ts` and `src/lib/content/issues.ts`.
- **Colors:** the `theodore` theme at the top of `src/app/index.css`.
- **Photos:** replace the files in `public/images/`, keeping the names, and
  update `width`/`height` in `Hero.tsx` and `AboutSection.tsx` if the size
  changes.
- **Donate button:** set `donateUrl` in `src/lib/content/site.ts`.
"# Theodoretx" 
