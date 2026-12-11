const korean = {
  "This deployment needs solved.ac credentials. Contact the site owner.": "이 배포 환경에 solved.ac 앱 키가 설정되지 않았어요. 사이트 관리자에게 문의하세요.",
  "Too many requests. Try again in a minute.": "요청이 많아요. 1분 뒤 다시 시도하세요.",
  "Handle not found. Check your solved.ac handle.": "사용자를 찾지 못했어요. solved.ac 아이디를 확인하세요.",
  "Copy share link": "공유 링크 복사",
  "Share link copied.": "공유 링크를 복사했어요.",
  "Share link selected. Press Ctrl+C or ⌘C to copy.": "공유 링크를 선택했어요. Ctrl+C 또는 ⌘C로 복사하세요.",
  "Share link": "공유 링크",
  "Your solved.ac activity,": "solved.ac 풀이 기록을",
  "ready for GitHub.": "GitHub 카드로.",
  "Enter your solved.ac handle, update the preview, then copy the code into your GitHub profile README.": "solved.ac 아이디를 입력하고 미리보기를 갱신한 뒤, 코드를 복사해 GitHub 프로필 README에 붙여 넣으세요.",
  "Customize": "카드 설정",
  "solved.ac handle": "solved.ac 아이디",
  "Palette": "색상",
  "Mint": "민트",
  "Blue": "파랑",
  "Violet": "보라",
  "Rose": "장미",
  "Amber": "호박색",
  "Slate": "회청색",
  "Theme": "테마",
  "Light": "라이트",
  "Dark": "다크",
  "Auto": "자동",
  "Card width": "카드 폭",
  "Full": "전체 폭",
  "Half": "반폭",
  "Activity period": "활동 기간",
  "Default": "기본값",
  "3 months": "3개월",
  "6 months": "6개월",
  "1 year": "1년",
  "Card style": "카드 스타일",
  "Classic": "클래식",
  "Garden": "정원",
  "Block Garden": "블록 정원",
  "Forest": "숲",
  "Winter Forest": "겨울 숲",
  "Update preview": "미리보기 갱신",
  "Card preview": "카드 미리보기",
  "Loading example card…": "예시 카드를 불러오는 중…",
  "Reset view": "보기 초기화",
  "Scroll to zoom · Drag to pan": "휠로 확대·축소 · 드래그로 이동",
  "README code": "README 코드",
  "Copy README code": "README 코드 복사",
  "CookieRun Typeface by Devsisters": "데브시스터즈 쿠키런 글꼴",
  "Codegrass home": "Codegrass 홈",
  "Project links": "프로젝트 링크",
  "Forest explorer": "숲 탐색",
  "Zoom out": "축소",
  "Zoom in": "확대",
  "Update the preview to use this handle.": "새 아이디로 미리보기를 갱신하세요.",
  "Loading card…": "카드를 불러오는 중…",
  "Could not load the card. Check the handle or try again.": "카드를 불러오지 못했어요. 아이디를 확인하거나 다시 시도해 주세요.",
  "Copied.": "복사했어요.",
  "Code selected. Press Ctrl+C or ⌘C to copy.": "코드를 선택했어요. Ctrl+C 또는 ⌘C로 복사하세요.",
  "solved.ac activity for": "solved.ac 풀이 기록",
  "Codegrass · solved.ac cards for GitHub": "Codegrass · GitHub용 solved.ac 카드",
  "Turn your solved.ac activity into a growing forest or heatmap for your GitHub README. Choose from five SVG styles.": "solved.ac 풀이 기록을 GitHub 프로필에 담아 보세요. 겨울 숲부터 히트맵까지 다섯 가지 SVG 카드 중에서 고를 수 있어요."
};
const languageButton = document.querySelector('#language');
const translated = [...document.querySelectorAll('[data-text], [data-label], meta[name="description"]')]
  .map(node => {
    const attribute = node.hasAttribute('data-label') ? 'aria-label' : node.tagName === 'META' ? 'content' : null;
    return { node, attribute, english: attribute ? node.getAttribute(attribute) : node.textContent };
  });
const englishTitle = document.title;
let language = 'en';
try { if (localStorage.getItem('codegrass-language') === 'ko') language = 'ko'; } catch {}

export function translate(english) {
  return language === 'ko' ? korean[english] ?? english : english;
}

export function statusText(node, english) {
  node.dataset.message = english;
  node.textContent = translate(english);
}

export function updateLanguage() {
  document.documentElement.lang = language;
  document.title = translate(englishTitle);
  for (const { node, attribute, english } of translated) {
    if (attribute) node.setAttribute(attribute, translate(english));
    else if (!('message' in node.dataset)) node.textContent = translate(english);
  }
  for (const node of document.querySelectorAll('[data-message]')) statusText(node, node.dataset.message);
  languageButton.lang = language === 'ko' ? 'en' : 'ko';
  languageButton.textContent = language === 'ko' ? 'English' : '한국어';
}

languageButton.addEventListener('click', () => {
  language = language === 'ko' ? 'en' : 'ko';
  try { localStorage.setItem('codegrass-language', language); } catch {}
  updateLanguage();
  languageButton.dispatchEvent(new Event('languagechange'));
});

