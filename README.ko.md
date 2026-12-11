<h1 align="center">Codegrass</h1>

<p align="center"><a href="README.md">English</a> · <strong>한국어</strong> · <a href="README.zh-CN.md">简体中文</a> · <a href="README.ja.md">日本語</a></p>

<p align="center">백준에서 문제를 푼 날마다 GitHub 프로필에 나무가 한 그루씩 자라요.<br>solved.ac 풀이 기록을 겨울 숲, 정원, 히트맵 등 다섯 가지 스타일로 보여주세요.</p>

<p align="center">
  <a href="https://codegrass.vercel.app/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="examples/winter-dark.svg">
      <img width="94%" src="examples/winter-light.svg" alt="하루를 한 칸으로 표현한 겨울 숲">
    </picture>
  </a>
</p>

<p align="center"><strong><a href="https://codegrass.vercel.app/">내 카드 만들기 →</a></strong> · <a href="examples/winter-trees.svg">나무 7종 비교</a></p>

## 프로필에 넣기

아래 `your_handle`을 **solved.ac 아이디**로 바꾼 뒤 GitHub 프로필 README에 붙여 넣으세요. 기본 카드는 API 키 발급이나 워크플로 설정 없이 쓸 수 있어요.

```md
![내 풀이 숲](https://codegrass.vercel.app/api/grass?handle=your_handle)
```

GitHub 테마에 맞춰 낮과 밤이 바뀌게 하려면 [자동 테마로 열기](https://codegrass.vercel.app/?theme=auto)에서 아이디를 입력하고 **미리보기 갱신 → README 코드 복사**를 누르세요. 공유 링크는 편집 화면을 열 때 사용해요.

## 숲 읽는 법

한 칸은 하루, 눈밭은 풀이가 없는 날이에요. 기본 카드는 최근 365일을 보여줘요. 편집 화면에서 칸에 마우스를 올리면 날짜와 풀이 수가 표시돼요.

![낮과 밤의 겨울 나무](examples/winter-trees.svg)

| 하루 풀이 수 | 1 | 2–3 | 4–6 | 7–9 | 10–19 | 20–29 | 30+ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 겨울 숲 | 새싹 | 앙상한 나무 | 자작나무 | 소나무 | 설송 | 별빛 나무 | 플라네타리아 |
| 숲 | 새싹 | 묘목 | 참나무 | 소나무 | 벚나무 | 단풍나무 | 황금 거목 |

## 다른 스타일

<a href="https://codegrass.vercel.app/?style=forest"><img width="48%" src="examples/forest-half.svg" alt="숲"></a>
<a href="https://codegrass.vercel.app/?style=classic"><img width="48%" src="examples/classic-half.svg" alt="클래식"></a>

<a href="https://codegrass.vercel.app/?style=garden"><img width="48%" src="examples/garden-half.svg" alt="정원"></a>
<a href="https://codegrass.vercel.app/?style=block-garden"><img width="48%" src="examples/block-garden-half.svg" alt="블록 정원"></a>

이미지를 누르면 해당 스타일로 편집할 수 있어요. 이미지 주소 끝에 `&style=garden&size=half&color=violet`처럼 옵션을 붙여도 돼요.

| 옵션 | 기본값 | 선택값 |
| --- | --- | --- |
| `style` | `winter-forest` | `winter-forest`, `forest`, `classic`, `garden`, `block-garden` |
| `size` | `full` | `full` (760px), `half` (380px) |
| `period` | 전체 폭 `1y` · 반폭 `6m` | `3m`, `6m`, `1y` |
| `theme` | `light` | `light`, `dark` |
| `color` | `mint` | `mint`, `blue`, `violet`, `rose`, `amber`, `slate` |

숲에서는 색상 옵션을 바꿔도 나무의 계절색은 유지되고 테두리와 글자색이 바뀌어요. 최근 기록은 서버에서 한 시간 동안 재사용하므로 새 풀이가 바로 보이지 않을 수 있어요.

## 직접 운영하기

<details>
<summary>GitHub Actions로 매일 SVG 갱신하기</summary>

예제는 특정 커밋을 사용해요. 버전을 올릴 때 워크플로의 `ref`를 변경하세요.

내 저장소에서 하루 한 번 SVG를 만들어 표시하려면 아래 워크플로를 사용하세요.

1. [자동 갱신 워크플로](examples/refresh-codegrass.yml)를 복사해 프로필 저장소의 `.github/workflows/refresh-codegrass.yml`에 넣으세요.
2. **Settings → Secrets and variables → Actions**에서 `SOLVED_HANDLE`을 저장소 변수로, `SOLVED_CLIENT_ID`와 `SOLVED_CLIENT_SECRET`을 저장소 시크릿으로 추가하세요. 앱 키는 [solved.ac Backstage](https://backstage.solved.ac/developer/apps)에서 발급받을 수 있어요.
3. **Actions → Refresh Codegrass → Run workflow**를 실행하세요. `codegrass.svg`가 생성되면 README에 아래 한 줄을 붙이세요.

```md
![내 풀이 숲](./codegrass.svg)
```

워크플로가 매일 SVG를 갱신해요. 방문자에게는 저장소에 있는 SVG가 표시돼요. 워크플로의 실행 명령에서 `--style`, `--size`, `--theme`, `--color`, `--weeks`를 바꿀 수 있어요.

</details>

<details>
<summary>직접 배포, 로컬 SVG 생성 및 CLI 옵션</summary>

## Vercel에 직접 배포하기

1. 이 저장소를 Vercel로 가져오세요. 프로젝트 루트를 저장소 루트로 두고 프레임워크는 **Other**를 선택하세요.
2. [solved.ac 앱](https://backstage.solved.ac/developer/apps)을 등록하고 `SOLVED_CLIENT_ID`와 `SOLVED_CLIENT_SECRET`을 서버 환경 변수로 설정하세요.
   실제 풀이를 조회하는 각 배포 환경에 키가 필요해요. 미리보기에서만 503과 `Codegrass is awaiting server configuration.`이 보이면 Preview 환경 변수 설정을 확인한 뒤 다시 배포하세요. 신뢰하지 않는 PR에는 키를 노출하지 마세요.
3. 배포 후 `/api/grass?handle=your_handle`을 열고, 배포 주소를 위 마크다운 예시에 적용하세요.

호스팅 API는 선택한 기간의 기록을 조회해요. 같은 Vercel 리전에서는 Runtime Cache로 조회 결과를 공유해요. 오늘과 가까운 구간은 1시간, 이전 구간은 7일 동안 재사용해요. 날짜는 한국 시간 기준으로 넘어가고, 캐시 갱신 후 요청이 들어오면 카드에 반영돼요. solved.ac API 호출은 해당 서버 운영자의 앱 쿼터를 사용해요.

## 로컬에서 SVG 만들기

Node.js 22.x이 필요해요. 저장소 루트에서 실행하세요.

```sh
node codegrass.mjs --input examples/activity.json --output codegrass.svg
```

생성된 SVG를 README가 있는 저장소에 복사한 뒤 아래처럼 연결하세요.

```md
![내 풀이 기록](./codegrass.svg)
```

### 내 풀이 기록 사용하기

아이디와 날짜별 풀이 건수를 담은 JSON 파일을 만드세요. 날짜 형식은 `YYYY-MM-DD`이고, 빠진 날짜는 0으로 표시해요. 공개하려는 기록만 넣으세요.

```json
{
  "handle": "your_handle",
  "days": {
    "2026-11-27": 2,
    "2026-11-28": 5
  }
}
```

| 옵션 | 값 |
| --- | --- |
| `--handle` | JSON 파일 대신 조회할 solved.ac 아이디 |
| `--style` | `winter-forest`, `forest`, `classic`, `garden`, `block-garden` |
| `--size` | `full`, `half` |
| `--color` | `mint`, `blue`, `violet`, `rose`, `amber`, `slate` |
| `--input` | JSON 파일 경로 |
| `--output` | SVG 저장 경로. 기본값은 `codegrass.svg` |
| `--theme` | `light`(기본값), `dark` |
| `--weeks` | 달력 열 1~53개. 반폭은 기본 26주, 그 외에는 53주 |
| `--end` | 카드의 마지막 날짜. 생략하면 JSON의 `end` 또는 한국 시간 기준 오늘 |

예시는 가상 기록이에요. 기록을 수정하면 SVG를 다시 생성하세요.

## solved.ac 기록 직접 조회하기

[Backstage](https://backstage.solved.ac/developer/apps)에서 앱을 등록한 후 `SOLVED_CLIENT_ID`와 `SOLVED_CLIENT_SECRET`을 환경 변수로 설정하고 아래 명령을 실행하세요.

```sh
node codegrass.mjs --handle your_handle --output codegrass.svg
```

[solved.ac v4 활동 API](https://backstage.solved.ac/developer/docs)는 공개 기록을 조회할 때도 앱 자격 증명이 필요해요. 시크릿은 소스나 README에 넣지 마세요. 공개할 권한이 있는 기록만 사용하세요. 로컬 JSON에는 자격 증명이 필요 없어요.

Node.js 22.x에서 `npm test`로 렌더러를 검사할 수 있어요.

</details>

## 라이선스

Codegrass는 [MIT 라이선스](LICENSE)로 배포해요.

카드 생성 페이지는 [쿠키런 글꼴 라이선스](public/fonts/COOKIE-RUN-LICENSE.txt)에 따라 데브시스터즈의 쿠키런 글꼴을 사용해요.
