<h1 align="center">Codegrass</h1>

<p align="center"><a href="README.md">English</a> · <strong>한국어</strong></p>

<p align="center">GitHub 프로필에 맞춰 solved.ac 풀이 기록을 카드로 보여줘요.</p>

<p align="center">
  <a href="https://codegrass.vercel.app/"><strong>카드 만들기 →</strong></a>
</p>

## 카드 배치 고르기

### 반폭 카드 · GitHub Stats 옆에

<p align="center">
  <img width="47%" alt="gamerinl10n의 GitHub 통계" src="https://github-readme-stats.vercel.app/api?username=gamerinl10n&amp;show_icons=true&amp;hide_rank=true&amp;card_width=380&amp;title_color=0F766E&amp;text_color=234842&amp;icon_color=0F766E&amp;bg_color=F0FAF7&amp;border_color=98DDCA&amp;border_radius=12">
  <a href="https://codegrass.vercel.app/"><img width="47%" alt="민트색 반폭 6개월 카드" src="https://codegrass.vercel.app/api/grass?handle=gamerinl10n&amp;size=half"></a>
</p>

```md
![solved.ac 풀이 기록](https://codegrass.vercel.app/api/grass?handle=your_handle&size=half)
```

### 전체 폭 카드 · 한 줄에

<p align="center">
  <a href="https://codegrass.vercel.app/"><img width="94.5%" alt="보라색 전체 폭 1년 카드" src="https://codegrass.vercel.app/api/grass?handle=shiftpsh&amp;color=violet"></a>
</p>

```md
![solved.ac 풀이 기록](https://codegrass.vercel.app/api/grass?handle=your_handle&color=violet)
```

`your_handle`을 본인의 solved.ac 아이디로 바꿔 README에 붙여 넣으세요. [카드 생성 페이지](https://codegrass.vercel.app/)에서는 미리보기를 확인하고 라이트·다크 자동 전환용 `<picture>` 코드도 복사할 수 있어요.

| 설정 | 옵션 |
| --- | --- |
| 폭 | `size=full` (760px), `size=half` (380px) |
| 기간 | `period=3m`, `period=6m`, `period=1y`. 기본값은 전체 폭 1년, 반폭 6개월이에요. |
| 색상 | `mint` (기본값), `blue`, `violet`, `rose`, `amber`, `slate` |
| 스타일 | `classic`, `garden`, `block-garden`, `forest` |
| 테마 | `theme=light` (기본값), `theme=dark` |

### 정원

한 문제를 풀면 잎 하나가 자라요. 2~4문제는 쌍잎, 5~9문제는 세 잎 새싹, 10문제 이상은 꽃으로 표시해요.

<p align="center">
  <img width="47%" alt="클래식 카드" src="examples/classic-half.svg">
  <img width="47%" alt="잎과 새싹, 꽃으로 표시한 정원 카드" src="examples/garden-half.svg">
</p>

두 예시는 같은 가상 기록을 보여줘요. 카드 생성 페이지에서 **정원**을 고르거나 URL에 `&style=garden`을 추가하세요.

### 블록 정원

하루가 픽셀 타일 하나예요. 첫 문제를 풀면 흙 위로 잔디가 돋고, 더 풀면 새싹과 풀, 꽃이 자라요.

![블록 정원 반폭 예시](examples/block-garden-half.svg)

카드 생성 페이지에서 **블록 정원**을 고르거나 URL에 `&style=block-garden`을 추가하세요.

### 숲

날짜별 타일이 이어져 잔디와 야생화가 있는 작은 섬을 이루어요. 문제를 푼 날에는 소나무가 한 그루 자라고, 많이 푼 날일수록 나무가 커져요. 1년 보기는 최근 365일을 타일 365개로 표시해요.

<p align="center">
  <img width="47%" alt="활동일 하루를 표시한 숲" src="examples/forest-first-tree.svg">
  <img width="47%" alt="여러 활동일을 표시한 숲" src="examples/forest-half.svg">
</p>

카드 생성 페이지에서 **숲**을 고르거나 URL에 `&style=forest`를 추가하세요.

## Vercel에 직접 배포하기

1. 이 저장소를 Vercel로 가져오세요. 프로젝트 루트를 저장소 루트로 두고 프레임워크는 **Other**를 선택하세요.
2. [solved.ac 앱](https://backstage.solved.ac/developer/apps)을 등록하고 `SOLVED_CLIENT_ID`와 `SOLVED_CLIENT_SECRET`을 서버 환경 변수로 설정하세요.
3. 배포 후 `/api/grass?handle=your_handle`을 열고, 배포 주소를 위 마크다운 예시에 적용하세요.

호스팅 API는 선택한 기간의 기록을 조회해요. 같은 Vercel 리전에서는 Runtime Cache로 조회 결과를 공유해요. 오늘과 가까운 구간은 1시간, 이전 구간은 7일 동안 재사용해요. 날짜는 한국 시간 기준으로 넘어가고, 캐시 갱신 후 요청이 들어오면 카드에 반영돼요. solved.ac API 호출은 해당 서버 운영자의 앱 쿼터를 사용해요.

## 로컬에서 SVG 만들기

Node.js 22 이상이 필요해요. 저장소 루트에서 실행하세요.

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
| `--input` | JSON 파일 경로 |
| `--output` | SVG 저장 경로. 기본값은 `codegrass.svg` |
| `--theme` | `light`(기본값), `dark` |
| `--weeks` | 달력 열 1~53개. 기본값은 53 |
| `--end` | 카드의 마지막 날짜. 생략하면 JSON의 `end` 또는 한국 시간 기준 오늘 |

예시는 가상 기록이에요. 기록을 수정하면 SVG를 다시 생성하세요.

## solved.ac 기록 직접 조회하기

[Backstage](https://backstage.solved.ac/developer/apps)에서 앱을 등록한 후 `SOLVED_CLIENT_ID`와 `SOLVED_CLIENT_SECRET`을 환경 변수로 설정하고 아래 명령을 실행하세요.

```sh
node codegrass.mjs --handle your_handle --output codegrass.svg
```

[solved.ac v4 활동 API](https://backstage.solved.ac/developer/docs)는 공개 기록을 조회할 때도 앱 자격 증명이 필요해요. 시크릿은 소스나 README에 넣지 마세요. 공개할 권한이 있는 기록만 사용하세요. 로컬 JSON에는 자격 증명이 필요 없어요.

### GitHub Actions로 매일 갱신하기

`codegrass.mjs`, `render.mjs`, `forest.mjs`, `solved.mjs`를 README가 있는 저장소의 루트에 복사하세요. [워크플로 예시](examples/refresh-codegrass.yml)는 `.github/workflows/refresh-codegrass.yml`에 넣으세요.

1. `SOLVED_HANDLE`을 Actions 저장소 변수로, `SOLVED_CLIENT_ID`와 `SOLVED_CLIENT_SECRET`을 Actions 저장소 시크릿으로 추가하세요.
2. 기본 브랜치의 Actions 탭에서 **Refresh Codegrass**를 한 번 실행하세요. SVG가 바뀌면 커밋해요. 대상 브랜치는 워크플로 토큰의 푸시를 허용해야 해요.
3. README에서 `./codegrass.svg`를 참조하세요. 이후 예약 실행으로 카드가 매일 갱신돼요.
