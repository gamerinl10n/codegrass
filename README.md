# Codegrass

Turn daily problem-solving counts into a GitHub README heatmap.

![Codegrass sample heatmap with fictional activity](examples/codegrass.svg)

## Quick start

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

Copy `codegrass.mjs`, `render.mjs`, and `solved.mjs` into the root of the repository that contains your README. Copy [the example workflow](examples/refresh-codegrass.yml) to `.github/workflows/refresh-codegrass.yml` in that repository.

1. Add `SOLVED_HANDLE` as an Actions repository variable and `SOLVED_CLIENT_ID` and `SOLVED_CLIENT_SECRET` as Actions repository secrets.
2. From the default branch, run **Refresh Codegrass** once in the Actions tab. The workflow commits `codegrass.svg` only when the generated file changes. The target branch must allow pushes by the workflow token.
3. Reference `./codegrass.svg` in your README. Scheduled runs refresh the card daily.

## 한국어

solved.ac 앱의 ID와 시크릿을 환경 변수로 설정한 뒤 `--handle 내아이디`로 GitHub README용 SVG 잔디 카드를 만들 수 있어요. 자동 갱신은 위의 GitHub Actions 예시를 사용하세요. 앱 등록 없이 사용하려면 날짜별 풀이 건수를 JSON으로 준비하고 `--input`으로 불러오면 됩니다.
