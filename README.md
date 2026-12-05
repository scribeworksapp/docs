# ScribeWorks documentation

The source for [docs.scribeworks.app](https://docs.scribeworks.app). Public pages explain how to set up and run ScribeWorks. This README is for documentation maintainers. Docs are run-and-use only: building from source stays in the product repo.

## Local preview

Use the Node version in `.node-version` and the pnpm version in `package.json`.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

`pnpm build` generates `dist/`, builds the Pagefind search index, and fails on broken internal Markdown or MDX links. `pnpm check` checks Astro and TypeScript files. The build workflow runs on pull requests and pushes to `main`.

## Pages and links

Pages live in `src/content/docs/` as MDX. `src/sidebar.ts` declares the sections and their order. Use root-relative links with trailing slashes, such as `/start/quickstart/`. In MDX, import the image name from `@/config/site` instead of writing it out again.

## Deploy

Merging to `main` builds the site and uploads `dist/` to the Cloudflare Pages project `scribeworks-docs`, which serves `docs.scribeworks.app`. The workflow needs `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, set on the repository or the `scribeworksapp` organisation; until both exist the upload is skipped with a notice. [`docs/hosting.md`](docs/hosting.md) is the one-time setup checklist.
