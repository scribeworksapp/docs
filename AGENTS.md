# AGENTS.md

The ScribeWorks documentation site (Starlight), published at docs.scribeworks.app. The product lives in [scribeworksapp/scribeworks](https://github.com/scribeworksapp/scribeworks), and its `docs/` folder, `AGENTS.md` and `design/` READMEs are the source of truth. These pages explain the product to the people who run and use it.

## Layout

| Path | What |
|---|---|
| `src/content/docs/<section>/<page>.mdx` | One page each. Front matter needs `title` and `description` |
| `src/sidebar.ts` | The sidebar. Add every new page here |
| `src/config/site.ts` | Shared values (the image name) |

## Build

```bash
pnpm install --frozen-lockfile
pnpm run build   # also checks every internal link (starlight-links-validator)
```

## Rules

- Describe a shipped feature only as it works on `main` in the product repo. A feature that is not built yet gets a page in the nav with a Planned badge, saying what is planned and linking its ShipLean item, and nothing more (SCR-11 D4).
- Internal links are absolute with a trailing slash: `/admin/webhooks/`.
- Write for someone running or using ScribeWorks, not for someone working on its code.

## Words

Before you finish any prose people read, run the `humanizer` skill (`.claude/skills/humanizer/`) on it. That covers every page, the README and PR descriptions.
