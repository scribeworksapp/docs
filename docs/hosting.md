# Hosting owner checklist

A note for the repository operator, not part of the public documentation. SCR-1 tracks it.

- [x] Cloudflare Pages project `scribeworks-docs` (Direct Upload, production branch `main`), custom domain `docs.scribeworks.app` with a proxied CNAME to the project's `pages.dev` name.
- [ ] A Cloudflare API token with **Account → Cloudflare Pages: Edit**, and the account ID, as `scribeworksapp` organisation secrets:

  ```sh
  gh secret set CLOUDFLARE_API_TOKEN --org scribeworksapp --repos docs
  gh secret set CLOUDFLARE_ACCOUNT_ID --org scribeworksapp --repos docs
  ```

- [ ] Re-run the deploy: `gh workflow run deploy.yml --repo scribeworksapp/docs --ref main`.
- [ ] `curl --fail --location --head https://docs.scribeworks.app/` returns 200.
