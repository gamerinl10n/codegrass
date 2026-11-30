# Codegrass

Show your solved.ac problem-solving activity on GitHub with a single Markdown image.

![Codegrass sample heatmap with fictional activity](examples/codegrass.svg)

## Add a card to your README

Open the [Codegrass card builder](https://codegrass.vercel.app/) to preview your card and copy Markdown or a GitHub light/dark `<picture>` embed.

Replace `your_handle` with your solved.ac handle.

```md
![solved.ac activity](https://codegrass.vercel.app/api/grass?handle=your_handle)
```

Choose a palette with `&color=blue`. Available colors are `mint`, `blue`, `violet`, `rose`, `amber`, `slate`. The default is `mint`.

Add `&theme=dark` to use a dark background with any palette.

```md
![solved.ac activity](https://codegrass.vercel.app/api/grass?handle=your_handle&color=violet&theme=dark)
```

Use `&size=half` for a 380px card next to a GitHub Stats card. Full width is 760px. Half width defaults to six months (26 calendar columns), and full width defaults to one year (53 columns). Set `&period=3m`, `&period=6m`, or `&period=1y` to choose a period for either width.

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

Forest lays out the calendar as an isometric island. Each date is a tile. Open lawns, tufts of grass, and occasional wildflowers form the meadow. Each day with a solve plants a pine, with larger trees for higher daily counts. The one-year view contains exactly 365 daily tiles.

<p align="center">
  <img width="47%" alt="Forest with one planted day" src="examples/forest-first-tree.svg">
  <img width="47%" alt="Forest with many planted days" src="examples/forest-half.svg">
</p>

Choose **Forest** in the card builder or add `&style=forest` to your card URL.

### Host Codegrass on Vercel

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

### Refresh the README card daily

Copy `codegrass.mjs`, `render.mjs`, `forest.mjs`, and `solved.mjs` into the root of the repository that contains your README. Copy [the example workflow](examples/refresh-codegrass.yml) to `.github/workflows/refresh-codegrass.yml` in that repository.

1. Add `SOLVED_HANDLE` as an Actions repository variable and `SOLVED_CLIENT_ID` and `SOLVED_CLIENT_SECRET` as Actions repository secrets.
2. From the default branch, run **Refresh Codegrass** once in the Actions tab. The workflow commits `codegrass.svg` only when the generated file changes. The target branch must allow pushes by the workflow token.
3. Reference `./codegrass.svg` in your README. Scheduled runs refresh the card daily.

## 한국어

위 마크다운에서 `your_handle`을 본인 solved.ac 아이디로 바꾸고 GitHub README에 붙이면 돼요. 직접 SVG 파일을 만들려면 solved.ac 앱의 ID와 시크릿을 환경 변수로 설정한 뒤 `--handle 내아이디`로 GitHub README용 SVG 잔디 카드를 만들 수 있어요. 자동 갱신은 위의 GitHub Actions 예시를 사용하세요. 앱 등록 없이 사용하려면 날짜별 풀이 건수를 JSON으로 준비하고 `--input`으로 불러오면 됩니다.
