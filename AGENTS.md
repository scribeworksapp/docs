# AGENTS.md

The ScribeWorks documentation site (Starlight), published at docs.scribeworks.app. The product lives in [scribeworksapp/scribeworks](https://github.com/scribeworksapp/scribeworks), and its `docs/` folder, `AGENTS.md` and `design/` READMEs are the source of truth. These pages explain the product to the people who run and use it.

## Layout

| Path | What |
|---|---|
| `src/content/docs/<section>/<page>.mdx` | One page each. Front matter needs `title` and `description` |
| `src/sidebar.ts` | The sidebar. Add every new page here |
| `src/config/site.ts` | Shared values (the image name) |
| `src/assets/pictures/` | Pictures of the app, a light and a dark WebP each |
| `src/components/Shot.astro`, `ShotRow.astro` | Put a picture, or a row of phone pictures, on a page |
| `src/components/Video.astro` | The ScribeWorks video on YouTube; the player loads only after a click |

## Build

```bash
pnpm install --frozen-lockfile
pnpm run build   # also checks every internal link (starlight-links-validator)
```

## Rules

- Describe a shipped feature only as it works on `main` in the product repo. A feature that is not built yet gets a page in the nav with a Planned badge, saying what is planned and linking its ShipLean item, and nothing more (SCR-11 D4).
- Internal links are absolute with a trailing slash: `/admin/webhooks/`.
- Write for someone running or using ScribeWorks, not for someone working on its code.

## Pictures

Pictures are drawn by the product repo from the app's own screens with made-up sample data, so they can be redrawn when a screen changes. Don't crop or edit them by hand.

1. In the product repo, add or change the scene in `src/ScribeWorks.Client/pictures/` (web) or `src/ScribeWorks.Mobile/design-parity/pictures/` (phone). The README in each folder says how to draw it. The PNGs land in `src/pictures-out/web` and `src/pictures-out/phone`, which git ignores.
2. Here, run `node tools/import-pictures.mjs <that folder> <name prefix>`. It writes the WebP files to `src/assets/pictures/`.
3. Put the picture on the page, after the text it illustrates:

```mdx
import Shot from '../../../components/Shot.astro';
import ShotRow from '../../../components/ShotRow.astro';

<Shot name="web-recording" alt="A finished recording with its summary above the transcript." />

<ShotRow>
  <Shot phone name="setup-languages" alt="The Languages step with English and Thai turned on." />
  <Shot phone name="setup-speech-model" alt="The Speech model step offering a download." />
</ShotRow>
```

- A name is `<page>-<what it shows>`, in lower case with dashes. Every picture has a light and a dark file, and the build fails when one is missing.
- A web picture is the app's window with the top bar, 1280 wide and as tall as its subject needs, drawn at 2x. On the page it links to itself at full size. A phone picture is the whole screen, 412 by 892, drawn at 2x.
- Alt text says in one sentence what the reader should see in it. A caption is only for something the text doesn't say.
- No real names, email addresses, company names, recorder brands or test server names. The people are Alex Morgan, Priya Nair, Sam Lee and Lena Fischer, at `example.com`.
- The lock-screen cards, the Quick Settings tile, iPhone widgets and the watch can only be photographed on a device. Use one with no personal notifications showing.

## Words

Before you finish any prose people read, run the `humanizer` skill (`.claude/skills/humanizer/`) on it. That covers every page, the README and PR descriptions.
