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

## solved.ac integration status

This version reads local JSON. Automatic fetching by handle is pending confirmation of a supported daily-activity endpoint in the [official solved.ac v4 API](https://backstage.solved.ac/developer/docs). The [API launch notice](https://solved.ac/en/notices/261117-api) asks developers to migrate from the legacy v3 API.

## 한국어

날짜별 문제 풀이 건수를 GitHub README용 SVG 잔디 카드로 변환해요. 예시 명령을 실행한 뒤 생성된 SVG를 README가 있는 저장소에 넣으면 됩니다. 실제 기록을 표시하려면 본인의 날짜별 풀이 건수를 JSON으로 준비하세요. 현재 버전은 로컬 JSON을 읽으며, solved.ac 핸들로 자동 조회하는 기능은 공식 API 명세 확인 후 연결할 예정입니다.
