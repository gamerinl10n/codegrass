<h1 align="center">Codegrass</h1>

<p align="center"><strong>English</strong> · <a href="README.ko.md">한국어</a></p>

<p align="center">Your solved.ac activity, sized for your GitHub profile.</p>

<p align="center"><img width="90%" src="examples/winter-light.svg" alt="Codegrass Forest grown from problem-solving activity"></p>

<p align="center"><a href="https://codegrass.vercel.app/"><strong>Customize and copy your card →</strong></a></p>

## How to use

Replace `your_handle` with your solved.ac handle and paste this into your GitHub README.

```md
![My solved.ac forest](https://codegrass.vercel.app/api/grass?handle=your_handle&style=winter-forest)
```

## Pick a layout

### Half width · beside GitHub Stats

<p align="center">
  <img width="47%" alt="GitHub Stats for gamerinl10n" src="https://github-readme-stats.vercel.app/api?username=gamerinl10n&amp;show_icons=true&amp;hide_rank=true&amp;card_width=380&amp;title_color=0F766E&amp;text_color=234842&amp;icon_color=0F766E&amp;bg_color=F0FAF7&amp;border_color=98DDCA&amp;border_radius=12">
  <a href="https://codegrass.vercel.app/"><img width="47%" alt="Codegrass half-width card showing six months in mint" src="https://codegrass.vercel.app/api/grass?handle=gamerinl10n&amp;size=half"></a>
</p>

```md
![solved.ac activity](https://codegrass.vercel.app/api/grass?handle=your_handle&size=half)
```

### Full width · on its own row

<p align="center">
  <a href="https://codegrass.vercel.app/"><img width="94.5%" alt="Codegrass full-width card showing one year in violet" src="https://codegrass.vercel.app/api/grass?handle=shiftpsh&amp;color=violet"></a>
</p>

```md
![solved.ac activity](https://codegrass.vercel.app/api/grass?handle=your_handle&color=violet)
```

Replace `your_handle` with your solved.ac handle. The [card builder](https://codegrass.vercel.app/) previews your choices and can copy a GitHub `<picture>` embed for automatic light and dark switching.

| Setting | Options |
| --- | --- |
| Width | `size=full` (760px) or `size=half` (380px) |
| Period | `period=3m`, `period=6m`, or `period=1y`. Full defaults to one year, half to six months. |
| Color | `mint` (default), `blue`, `violet`, `rose`, `amber`, `slate` |
| Style | `classic`, `garden`, `block-garden`, `forest`, or `winter-forest` (default) |
| Theme | `theme=light` (default) or `theme=dark` |

### Garden style

Garden starts with one leaf on the first solved problem. Two to four solves grow a pair of leaves, five to nine grow a three-leaf sprout, and ten or more grow a flower.

<p align="center">
  <img width="47%" alt="Classic grid" src="examples/classic-half.svg">
  <img width="47%" alt="Garden grid with leaves, sprouts and flowers" src="examples/garden-half.svg">
</p>

Both examples show the same fictional activity. Select **Garden** in the card builder or add `&style=garden` to your card URL.

### Block Garden

Each day is a pixel tile. Empty soil turns into a grass block after the first solve, then grows a sprout, taller grass, and a flower.

![Block Garden half-width example](examples/block-garden-half.svg)

Select **Block Garden** in the card builder or add `&style=block-garden` to your card URL.

### Forest

Forest lays out the calendar as an isometric island. Each date is a tile. Open lawns, tufts of grass, and occasional wildflowers form the meadow. A day with no solves stays open. One solve grows a sprout, 2–3 a sapling, 4–6 an oak, 7–9 a pine, 10–19 a cherry blossom tree, 20–29 a maple, and 30 or more a golden tree. Hover over a tile in the card builder to see its date and exact solved count. The one-year view contains exactly 365 daily tiles.

<p align="center">
  <img width="47%" alt="Forest with one planted day" src="examples/forest-first-tree.svg">
  <img width="47%" alt="Forest with many planted days" src="examples/forest-half.svg">
</p>

Choose **Forest** in the card builder or add `&style=forest` to your card URL.

### Winter Forest

Choose **Winter Forest** or append `&style=winter-forest` to the URL. Empty days stay snowy. Daily solves grow a sprout, bare tree, birch, pine, snow-covered pine, star tree or Planetaria.

![Trees by daily solve count](examples/winter-trees.svg)

![Winter daylight](examples/winter-light.svg)
![Winter moonlight](examples/winter-dark.svg)

## Refresh in your own repository

Use this option to generate a static SVG once a day in your own repository.

1. Copy the [refresh workflow](examples/refresh-codegrass.yml) to `.github/workflows/refresh-codegrass.yml` in your profile repository.
2. Under **Settings → Secrets and variables → Actions**, add `SOLVED_HANDLE` as a repository variable and `SOLVED_CLIENT_ID` and `SOLVED_CLIENT_SECRET` as repository secrets. Get your app credentials from [solved.ac Backstage](https://backstage.solved.ac/developer/apps).
3. Go to **Actions → Refresh Codegrass → Run workflow**. Once it generates `codegrass.svg`, add this to your README:

```md
![My solved.ac forest](./codegrass.svg)
```

The workflow refreshes the SVG daily. Visitors load the saved SVG from your repository. Customize the workflow command with `--style`, `--size`, `--theme`, `--color`, or `--weeks`.

<details>
<summary>Self-hosting and CLI</summary>

## Host Codegrass on Vercel

1. Import this repository into Vercel and use the **Other** framework preset with the repository root.
2. Register a [solved.ac app](https://backstage.solved.ac/developer/apps) and set `SOLVED_CLIENT_ID` and `SOLVED_CLIENT_SECRET` as server-side project environment variables.
3. Deploy and open `/api/grass?handle=your_handle` on the deployment URL. Copy that URL into the Markdown snippet above.

The hosted API fetches only the card’s selected period. It reuses solved.ac date ranges across requests in the same Vercel region through Runtime Cache. Ranges near today are cached for one hour, and older ranges for seven days. Cards roll forward in Asia/Seoul time as caches refresh and requests arrive. A hosted instance uses the operator's solved.ac app quota. README authors only need their handle and the instance URL.

## Generate a local SVG

Requires Node.js 22 or newer. Run from the repository root.

```sh
node codegrass.mjs --input examples/activity.json --output codegrass.svg
```

Copy the generated SVG into the repository that contains your README, then reference it:

```md
![My problem-solving activity](./codegrass.svg)
```

### Use your activity

Create a JSON file with your handle and the number of problems solved on each date. Dates use `YYYY-MM-DD`. Omitted dates are shown as zero. Only include activity you intend to publish.

```json
{
  "handle": "your_handle",
  "days": {
    "2026-11-27": 2,
    "2026-11-28": 5
  }
}
```

| Flag | Values |
| --- | --- |
| `--input` | Path to your JSON file |
| `--output` | Output SVG path. Defaults to `codegrass.svg` |
| `--theme` | `light` (default) or `dark` |
| `--weeks` | 1–53 calendar columns. Defaults to 53 |
| `--end` | Last date on the card. Defaults to the JSON file's optional `end`, then today's date in Asia/Seoul |

Regenerate the SVG when your data changes. The sample uses fictional activity.

## Fetch solved.ac activity

Register a solved.ac app in [Backstage](https://backstage.solved.ac/developer/apps) and set its credentials as environment variables named `SOLVED_CLIENT_ID` and `SOLVED_CLIENT_SECRET`. Then run:

```sh
node codegrass.mjs --handle your_handle --output codegrass.svg
```

Codegrass reads daily solved counts from the [solved.ac v4 activity endpoint](https://backstage.solved.ac/developer/docs). Public activity requires app credentials. Keep the secret out of source files and README links. Only publish activity you have permission to share. Local JSON is available without credentials.

</details>

## License

Codegrass is released under the [MIT License](LICENSE).

The card builder uses the CookieRun Typeface by Devsisters under the [CookieRun font license](public/fonts/COOKIE-RUN-LICENSE.txt).
