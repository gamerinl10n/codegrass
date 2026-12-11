<h1 align="center">Codegrass</h1>

<p align="center"><strong>English</strong> · <a href="README.ko.md">한국어</a> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a></p>

<p align="center">Grow a tree on your GitHub profile for every day you solve a problem on Baekjoon.<br>Show your solved.ac activity in five styles, from Winter Forest to a classic heatmap.</p>

<p align="center">
  <a href="https://codegrass.vercel.app/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="examples/winter-dark.svg">
      <img width="94%" src="examples/winter-light.svg" alt="Winter Forest with one tile per day">
    </picture>
  </a>
</p>

<p align="center"><strong><a href="https://codegrass.vercel.app/">Build your card →</a></strong> · <a href="examples/winter-trees.svg">Compare all seven trees</a></p>

## Add it to your profile

Replace `your_handle` with your **solved.ac handle** and paste this line into your GitHub profile README. The hosted card needs no API key or workflow on your side.

```md
![My solved.ac forest](https://codegrass.vercel.app/api/grass?handle=your_handle)
```

For automatic light and dark themes, open the [builder](https://codegrass.vercel.app/?theme=auto), enter your handle, choose **Update preview**, then **Copy README code**. The share link opens the editor.

## Read your forest

Each tile represents one day. Snow marks a day with no solves. The default card covers 365 days. Hover over a tile in the builder to see the date and count.

![Winter trees in daylight and moonlight](examples/winter-trees.svg)

| Daily solves | 1 | 2–3 | 4–6 | 7–9 | 10–19 | 20–29 | 30+ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Winter Forest | Sprout | Bare tree | Birch | Pine | Snow pine | Star tree | Planetaria |
| Forest | Sprout | Sapling | Oak | Pine | Cherry | Maple | Golden tree |

## More styles

<a href="https://codegrass.vercel.app/?style=forest"><img width="48%" src="examples/forest-half.svg" alt="Forest"></a>
<a href="https://codegrass.vercel.app/?style=classic"><img width="48%" src="examples/classic-half.svg" alt="Classic"></a>

<a href="https://codegrass.vercel.app/?style=garden"><img width="48%" src="examples/garden-half.svg" alt="Garden"></a>
<a href="https://codegrass.vercel.app/?style=block-garden"><img width="48%" src="examples/block-garden-half.svg" alt="Block Garden"></a>

Select an image to try its style, or append options to the image URL, e.g. `&style=garden&size=half&color=violet`.

| Option | Default | Values |
| --- | --- | --- |
| `style` | `winter-forest` | `winter-forest`, `forest`, `classic`, `garden`, `block-garden` |
| `size` | `full` | `full` (760px), `half` (380px) |
| `period` | Full `1y` · Half `6m` | `3m`, `6m`, `1y` |
| `theme` | `light` | `light`, `dark` |
| `color` | `mint` | `mint`, `blue`, `violet`, `rose`, `amber`, `slate` |

Forest palettes change the frame and text. Trees keep their seasonal colors. The hosted card caches recent data for an hour, so new solves may take time to appear.

## Run it yourself

<details>
<summary>Generate a daily SVG with GitHub Actions</summary>

The example pins Codegrass to a reviewed commit. Update `ref` when upgrading.

Use this option to generate a static SVG once a day in your own repository.

1. Copy the [refresh workflow](examples/refresh-codegrass.yml) to `.github/workflows/refresh-codegrass.yml` in your profile repository.
2. Under **Settings → Secrets and variables → Actions**, add `SOLVED_HANDLE` as a repository variable and `SOLVED_CLIENT_ID` and `SOLVED_CLIENT_SECRET` as repository secrets. Get your app credentials from [solved.ac Backstage](https://backstage.solved.ac/developer/apps).
3. Go to **Actions → Refresh Codegrass → Run workflow**. Once it generates `codegrass.svg`, add this to your README:

```md
![My solved.ac forest](./codegrass.svg)
```

The workflow refreshes the SVG daily. Visitors load the saved SVG from your repository. Customize the workflow command with `--style`, `--size`, `--theme`, `--color`, or `--weeks`.

</details>

<details>
<summary>Self-hosting, local SVGs and CLI options</summary>

## Host Codegrass on Vercel

1. Import this repository into Vercel and use the **Other** framework preset with the repository root.
2. Register a [solved.ac app](https://backstage.solved.ac/developer/apps) and set `SOLVED_CLIENT_ID` and `SOLVED_CLIENT_SECRET` as server-side project environment variables.
   Each environment that fetches activity needs credentials. If only Preview returns 503 with `Codegrass is awaiting server configuration.`, check Preview variables and redeploy. Keep secrets out of untrusted pull requests.
3. Deploy and open `/api/grass?handle=your_handle` on the deployment URL. Copy that URL into the Markdown snippet above.

The hosted API fetches only the card’s selected period. It reuses solved.ac date ranges across requests in the same Vercel region through Runtime Cache. Ranges near today are cached for one hour, and older ranges for seven days. Cards roll forward in Asia/Seoul time as caches refresh and requests arrive. A hosted instance uses the operator's solved.ac app quota. README authors only need their handle and the instance URL.

## Generate a local SVG

Requires Node.js 22.x. Run from the repository root.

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
| `--handle` | Fetch a handle instead of using a JSON file |
| `--style` | `winter-forest`, `forest`, `classic`, `garden`, `block-garden` |
| `--size` | `full`, `half` |
| `--color` | `mint`, `blue`, `violet`, `rose`, `amber`, `slate` |
| `--input` | Path to your JSON file |
| `--output` | Output SVG path. Defaults to `codegrass.svg` |
| `--theme` | `light` (default) or `dark` |
| `--weeks` | 1–53 calendar columns. Defaults to 26 for half width and 53 otherwise |
| `--end` | Last date on the card. Defaults to the JSON file's optional `end`, then today's date in Asia/Seoul |

Regenerate the SVG when your data changes. The sample uses fictional activity.

## Fetch solved.ac activity

Register a solved.ac app in [Backstage](https://backstage.solved.ac/developer/apps) and set its credentials as environment variables named `SOLVED_CLIENT_ID` and `SOLVED_CLIENT_SECRET`. Then run:

```sh
node codegrass.mjs --handle your_handle --output codegrass.svg
```

Codegrass reads daily solved counts from the [solved.ac v4 activity endpoint](https://backstage.solved.ac/developer/docs). Public activity requires app credentials. Keep the secret out of source files and README links. Only publish activity you have permission to share. Local JSON is available without credentials.

Run `npm test` on Node.js 22.x to check the renderer.

</details>

## License

Codegrass is released under the [MIT License](LICENSE).

The card builder uses the CookieRun Typeface by Devsisters under the [CookieRun font license](public/fonts/COOKIE-RUN-LICENSE.txt).
