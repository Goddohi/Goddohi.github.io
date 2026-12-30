# AGENTS.md — Dohi 앱 모음 사이트 작업 표준

이 저장소에서 작업하는 모든 에이전트(Claude Code, Codex 등)와 사람이 따르는 규칙이에요. 디자인 값과 브랜드 규칙의 원본은 `BRAND.md`이고, 이 문서는 **어떻게 작업하는지**를 정해요. 응답과 사이트 문구는 한국어로 써요.

## 0. 작업 전에 읽을 것
1. `BRAND.md` — 색·글꼴·말투·캐릭터 규칙 (원본)
2. 바꿀 페이지 종류에 해당하는 아래 1절의 파일
3. 앱·글을 추가한다면 `README.md`의 "앱 추가", "소식 추가"

## 1. 구조 — 무엇을 어디서 바꾸나
| 바꾸려는 것 | 파일 | 비고 |
|---|---|---|
| 색·글꼴·반경·그림자 (디자인 토큰) | `assets/theme.css` | **유일한 토큰 출처.** 테마 A=`:root,[data-theme="a"]`, 테마 B=`[data-theme="b"]`, 테마 C(화이트)=`[data-theme="c"]`, 다크=`@media (prefers-color-scheme: dark)` 안 같은 선택자 |
| 앱별 강조색 | `assets/theme.css`의 `body[data-accent="앱 id"]` | `--accent-text`, `--on-accent`만 덮어씀 |
| 공통 페이지 모양 (홈·소식·소개·앱 상세·글) | `assets/style.css` | Jekyll 레이아웃 `_layouts/*.html` 사용 |
| 앱 안내 페이지 모양 (홈페이지·도움말·개인정보) | `assets/guide.css` (+ 앱 전용 `file-renamer/style.css`) | `duty-setter/**`, `file-renamer/**`는 독립 HTML |
| 스크린샷 뷰어 | `assets/viewer.css`, `assets/viewer.js` | 뷰어는 항상 어두움(`--viewer-*` 토큰) |
| 테마 전환 버튼 | `assets/theme-toggle.js` + 각 페이지 `<head>` 인라인 스크립트 | 4절 계약 |
| 앱 정보 (버전·요약·링크·스크린샷) | `_data/apps.yml` | 홈·앱 상세·소개가 자동 반영 |
| 출시·업데이트 글 | `_posts/YYYY-MM-DD-slug.md` | `app_id`로 앱 페이지에 연결 |

## 2. 반드시 지킬 규칙 (각 규칙 뒤는 이유)
1. **색 값(hex·`rgb()`·`hsl()` 모두)은 `assets/theme.css`에만 쓴다.** 다른 CSS·HTML은 `var(--토큰)`만 쓴다. — 테마 A/B/C·다크·앱 강조가 모두 토큰 교체로 동작하기 때문.
   - 예외: `theme.css`의 테마 전환 버튼 견본색.
2. **토큰 값을 바꾸면 `BRAND.md` 색 표도 같은 값으로 고친다.** — 두 곳이 어긋나면 다음 세션이 잘못된 값을 기준으로 삼는다.
3. **새 색 조합은 명도 대비 4.5:1 이상**(테마 A/B/C × 라이트/다크 6조합 모두). 검사: 7절 `theme-check`, 또는 대비 계산.
4. **클래스명·`data-*` 속성을 바꾸지 않는다** (`assets/catalog.js`, `assets/news.js`, `assets/viewer.js`가 의존). 특히 `data-app`은 카탈로그용, 앱 강조색은 `data-accent`.
5. **앱 파랑은 앱 상세(`layout: app`)와 앱 안내 페이지에만.** 글(post)·홈·소식·소개는 브랜드 주황. — BRAND.md 앱 강조색 규칙.
6. **강아지 캐릭터 이미지는 BRAND.md 허용 목록 위치에만.** 본문·표·도움말·개인정보 본문에는 넣지 않는다.
7. **외부 요청 금지** (CDN 글꼴·스크립트·이미지·분석 도구). 글꼴은 `assets/fonts/pretendard/` 셀프호스팅. — 개인정보 안내 문구("GitHub Pages만 접속 정보 처리")가 사실이어야 한다.
8. **개인정보·도움말 본문 문구는 디자인 작업에서 바꾸지 않는다.** 문구 변경은 앱 버전·데이터 처리 사실에 맞춰 별도 작업으로.
9. **주소(permalink, `/duty-setter/`, `/file-renamer/` 이하)를 바꾸지 않는다.** — Microsoft Store에 등록된 URL.
10. **말투는 BRAND.md "말투"**: "~해요" 중심, 제목·목록은 "~합니다"도 허용.

## 3. 페이지 종류별 필수 요소
- **Jekyll 페이지** (`layout: default/app/post` 또는 front matter 있는 HTML): `_layouts/default.html`이 테마·글꼴·토글·`data-accent`를 자동으로 넣는다. 페이지에서 따로 넣지 않는다.
- **독립 안내 페이지** (`duty-setter/**`, `file-renamer/**`, front matter 없음): 아래 4절의 `<head>`·`<body>`·토글을 **직접** 넣는다. 기존 `duty-setter/index.html`을 복사해서 시작한다.

## 4. 테마 계약 (모든 페이지 공통)
```html
<html lang="ko" data-theme="a">
<head>
<script>try{var t=localStorage.getItem('dohi-theme');if(t==='a'||t==='b'||t==='c')document.documentElement.dataset.theme=t}catch(e){}</script>
<link rel="stylesheet" href="/assets/fonts/pretendard/pretendardvariable-dynamic-subset.css">
<link rel="stylesheet" href="/assets/theme.css">
...
<body data-accent="duty-setter">   <!-- 앱 안내/상세 페이지만. 공통 페이지는 속성 없음 -->
...헤더 nav 끝:
<button class="theme-toggle" type="button" aria-label="색 테마 바꾸기"></button>
<script src="/assets/theme-toggle.js" defer></script>
```
- 누를 때마다 A → B → C → A 순서로 바뀌어요. 버튼 글자(지금 테마 이름)·`aria-label`·`title`은 `theme-toggle.js`가 넣어요.
- 기본 테마는 A. 선택은 `localStorage['dohi-theme']`에만 저장(외부 전송 없음).
- 인라인 스크립트는 `<head>` 맨 앞 — 첫 화면 깜박임 방지.

## 5. 자주 하는 작업 순서
- **색 바꾸기**: `assets/theme.css` 토큰 수정 → `BRAND.md` 색 표 수정 → 7절 검사.
- **새 앱 추가**: README "앱 추가" → BRAND.md "새 앱 추가 시 체크리스트"(강조색 실측·대비·`body[data-accent]` 규칙 추가) → 안내 페이지는 `duty-setter/`를 복사해 시작.
- **새 글**: README "소식 추가". 본문에 캐릭터 이미지 넣지 않기, 앱 링크는 `| relative_url`.
- **새 테마(D) 추가**: `theme.css`에 `[data-theme="d"]` 라이트/다크 블록과 견본색 → `theme-toggle.js`의 `themes` 목록과 `<head>` 인라인 스크립트의 허용값(`'a'||'b'||'c'`)을 모든 페이지에서 함께 수정 → `@media print` 선택자에 추가 → BRAND.md 표에 열 추가.

## 6. 하지 말 것
- 커밋·푸시는 사용자 승인 후에만. 기본 브랜치(main)에 바로 커밋하지 않고 작업 브랜치 사용.
- `BRAND.md`, `AGENTS.md`, `CLAUDE.md`, `tools/`는 사이트에 공개되지 않게 `_config.yml` `exclude`에 둔다(이미 등록됨).
- `_preview/`(로컬 미리보기 결과)는 커밋하지 않는다(gitignore).

## 7. 검증 (변경 후 필수)
로컬에 Ruby/Jekyll이 없어도 되는 근사 렌더러가 `tools/preview/`에 있어요. 실제 빌드 성공 여부는 푸시 후 GitHub Pages 빌드로만 확정돼요.
```sh
cd tools/preview
npm install            # 처음 한 번 (playwright 브라우저: npx playwright install chromium)
npm run check          # 렌더 → 15쪽 × 360/390/1024/1440 × 라이트/다크 캡처 → 링크 검사
node theme-check.mjs   # 테마 B·C 강제 적용 캡처와 버튼 순환 검사
node serve.mjs         # http://127.0.0.1:4000 에서 직접 보기
```
Git Bash에서 `--pages /경로/` 인자를 줄 때는 `MSYS_NO_PATHCONV=1`을 앞에 붙여요.
통과 기준: `_preview/captures/<label>/report.json`에서 가로 넘침 0, 외부 요청 0, 콘솔 오류 0, 앱 페이지 `--accent`는 파랑·나머지는 주황, `links.mjs` broken 0, 그리고
`grep -rnE '#0071e3|#2997ff|#08796b' assets _layouts *.html apps about news tags file-renamer duty-setter --exclude-dir=fonts` 결과 0.
