# Dohi 브랜드 가이드

크레용 강아지와 함께하는 따뜻한 손그림 느낌을 포인트에만 쓰고, 앱 설명과 안내문은 깔끔하고 읽기 편하게 보여 주는 것이 기본 방향이에요. 이 문서는 사이트 비공개(`_config.yml` exclude)이며, 색 표는 `assets/theme.css`와 같은 값이어야 해요.

## 이름 표기

- 브랜드(개발자): **Dohi**
- 앱 이름: **DutySetter(근무표)**, **File Renamer**
- 한글 병기는 DutySetter만 `DutySetter(근무표)`로 쓰고, 이어지는 문장에서는 `DutySetter`로 줄여도 돼요.
- 영문 대소문자를 바꾸지 않아요(`Dutysetter`, `File renamer`처럼 쓰지 않아요). 한글로 쓸 때는 `도히`도 괜찮아요.

## 브랜드 성격

- 따뜻한 손그림: 크림 종이 위에 갈색 잉크로 쓴 느낌이에요.
- 포인트는 귀엽게, 본문은 깔끔하게: 강아지와 크레용 질감은 로고, 첫 화면, 빈 화면, 안내 포인트에만 써요.
- 업무용 앱을 만드는 사람이니 신뢰감과 가독성이 먼저예요. 대비는 라이트·다크 모두 4.5:1 이상이에요.

## 색

토큰은 `assets/theme.css`의 CSS 변수와 같은 이름이에요. 색 테마는 세 가지예요. **A 크림지+주황**(기본), **B 베이지+진갈색**, **C 화이트**(흰 종이+무채색 글자, 강조는 같은 주황)이고, 각각 라이트·다크가 있어요. A·B의 다크는 진한 갈색 바탕의 따뜻한 테마예요.

| token | A light | A dark | B light | B dark | C light | C dark | 용도 |
|---|---|---|---|---|---|---|---|
| --paper | #FBF4E6 | #241912 | #F2E7D0 | #1A120D | #FFFFFF | #121214 | 페이지 바탕(크림지·베이지 / 진한 갈색) |
| --surface | #FFFBF3 | #30231A | #FBF5E8 | #261B14 | #FFFFFF | #1C1C1F | 카드·패널 바탕 |
| --fill | #F2E7D0 | #3B2C20 | #E7D8BA | #32251B | #F2F2F4 | #26262A | 입력창·칩·코드 배경 |
| --ink | #3A281A | #F5EAD8 | #2E1F15 | #F2E4CC | #1F1F22 | #F2F2F3 | 본문 글자(갈색 잉크) |
| --muted | #6B5744 | #C2AB8E | #5F4A37 | #BEA584 | #5B5B63 | #A9A9B1 | 보조 글자 |
| --line | #DFCFB1 | #4C3A2B | #D3BF9A | #453427 | #E2E2E6 | #34343A | 구분선·테두리 |
| --accent-brand | #EE9A3E | #F2A24A | #EE9A3E | #EDA457 | #EE9A3E | #F2A24A | 장식용 주황(강아지 볼, 크레용 밑줄). 글자에는 쓰지 않아요 |
| --accent-text | #A34A0C | #F2A24A | #8F3E08 | #EDA457 | #A34A0C | #F2A24A | 링크·버튼 글자용 진한 주황 |
| --on-accent | #FFF9EE | #241912 | #FFF7EA | #1A120D | #FFFFFF | #121214 | 채워진 강조색 위의 글자 |
| --accent | var(--accent-text) | var(--accent-text) | var(--accent-text) | var(--accent-text) | var(--accent-text) | var(--accent-text) | 기존 CSS용 별칭(`--accent-text`와 같아요) |
| --band-bg | #F7E2BF | #30231A | #3A281A | #2E2118 | #F6F6F8 | #1C1C1F | 홈 히어로 띠 바탕 |
| --band-ink | #3A281A | #F5EAD8 | #FBF4E6 | #F2E4CC | #1F1F22 | #F2F2F3 | 띠 위 제목·글자 |
| --band-muted | #5E4A37 | #C2AB8E | #E2D1B2 | #CDB696 | #55555C | #A9A9B1 | 띠 위 보조 글자 |
| --band-line | #E6C99A | #4C3A2B | #5A4331 | #4A3829 | #E2E2E6 | #34343A | 띠 위 구분선 |
| --band-accent | #A34A0C | #F2A24A | #F2A24A | #EDA457 | #A34A0C | #F2A24A | 띠 위 주 버튼 바탕 |
| --band-on-accent | #FFF9EE | #241912 | #2A1C12 | #1A120D | #FFFFFF | #121214 | 띠 위 주 버튼 글자 |

B는 A보다 한 단계 짙은 베이지 종이에, 홈 히어로를 진갈색 띠로 깔아요. C는 갈색 기운을 뺀 흰 바탕·회색 글자이고, 다크는 갈색이 아닌 무채색 검정이에요. 레이아웃·글꼴·캐릭터 규칙은 두 테마가 같아요.

마스코트에서 뽑은 기준색은 얼굴 `#E8C878`, 볼 `#E89848`, 크레용 눈 `#483818`, 혀 `#F84808`이에요. 대비 측정 결과는 `.omc/research/contrast-report.md`에 있어요.

### 앱 강조색

앱 상세·안내 페이지에서는 `body[data-accent="앱 id"]`가 `--accent-text`와 `--on-accent`만 덮어써요(테마 A·B 공통). `--accent-brand`는 그대로 주황이에요.

| 앱(data-accent) | light --accent-text | light --on-accent | dark --accent-text | dark --on-accent | 출처 |
|---|---|---|---|---|---|---|---|
| duty-setter | #2447B8 | #FFFFFF | #8FA8FF | #14183A | 앱 토큰 `UiV2Tokens.xaml` |
| file-renamer | #0858B8 | #FFFFFF | #6DB1FF | #0C1B33 | `assets/file-renamer/icon.png` 실측 |

### 뷰어 색

스크린샷 뷰어는 라이트 모드에서도 항상 어두워요(공통 토큰을 쓰지 않아요).

| token | 값 | 용도 |
|---|---|---|
| --viewer-bg | #1C140E | 뷰어 바탕 |
| --viewer-line | #4A392B | 뷰어 구분선 |
| --viewer-accent | #F2A24A | 뷰어 강조·포커스 |
| --viewer-ink | #F5EAD8 | 뷰어 글자 |
| --viewer-glass | rgb(28 20 14 / 80%) | 모바일 뷰어 이전·다음 버튼 바탕 |
| --viewer-scrim | rgb(0 0 0 / 65%) | 뷰어 뒤 화면 가림막 |

인쇄할 때는 테마·다크 모드와 관계없이 흰 종이에 검은 글자로 바뀌어요(`assets/theme.css` 맨 아래 `@media print`).

## 테마 전환

- 헤더 메뉴 끝의 `.theme-toggle` 버튼을 누를 때마다 A(크림) → B(베이지) → C(화이트) → A 순서로 바뀌어요. 버튼 글자는 지금 테마 이름이고, `aria-label`이 지금 테마와 다음 테마를 알려 줘요.
- 선택은 이 브라우저의 `localStorage`(`dohi-theme` = `a`|`b`|`c`)에만 저장해요. 외부로 보내지 않아요.
- `<html data-theme="a">`가 기본이고, `<head>` 맨 앞 인라인 스크립트가 저장된 값을 먼저 적용해 첫 화면 깜박임을 막아요.
- 스크립트는 `/assets/theme-toggle.js`(defer)예요. 자바스크립트가 꺼져 있으면 버튼은 숨고 테마 A로 보여요.
- 라이트·다크는 기기 설정(`prefers-color-scheme`)을 따라요. 테마 버튼은 색 묶음만 바꿔요.
- 새 테마 토큰을 추가할 때는 여섯 조합(A/B/C × 라이트/다크) 모두 대비 4.5:1 이상인지 확인해요.

## 글꼴

- **Pretendard Variable**, 저장소에 셀프호스팅해요(`/assets/fonts/pretendard/`, OFL 라이선스 파일 포함). 외부 CDN 요청은 없어요.
- 대체 순서: `"Pretendard Variable", Pretendard, -apple-system, "Segoe UI", "Malgun Gothic", sans-serif`
- CSS에서는 `--font` 변수 하나로만 지정해요. 손글씨 웹폰트는 쓰지 않아요.

## 말투

다정한 존댓말을 써요. 문장 끝은 "~해요", "~이에요"가 기본이고, 제목·목록·짧은 안내에는 "~합니다", "~봅니다"도 함께 써도 돼요. 부탁은 "~해 주세요"예요. 과장하지 않고, 사용자가 할 수 있는 일을 먼저 알려 드려요.

| ✔ 이렇게 | ✘ 이렇게는 쓰지 않아요 |
|---|---|
| 한 달 근무표를 실수로 지웠다면 바로 되돌릴 수 있어요. | 삭제된 근무표는 즉시 복구 가능함. |
| 출시·업데이트 소식을 모아 봅니다. 피드 리더에도 추가해 보세요. | 최신 소식을 놓치지 마십시오!!! |
| 데이터는 이 PC에만 저장돼요. 서버로 보내지 않아요. | 본 앱은 개인정보를 일절 수집하지 않음을 알려드립니다. |
| 찾는 앱이 없나요? 검색어를 바꾸거나 필터를 해제해 보세요. | 검색 결과 없음. |
| 파일 이름을 바꾸기 전에 미리보기로 확인해 주세요. | 반드시 미리보기를 확인할 것. |
| 안녕하세요, Dohi입니다. | 저희 회사는 혁신적인 솔루션을 제공합니다. |

## 캐릭터 사용 규칙

크레용 강아지 이미지(`dohi.jpg`, `icon-512.png`, `apple-touch-icon.png`, `favicon-32.png`)는 아래 허용 목록에만 써요.

### 허용

1. 헤더 로고 아바타: `_layouts/default.html`의 `.brand`
2. 파비콘·터치 아이콘: `_layouts/default.html` 17~19행(독립 안내 페이지의 `favicon-32.png` 링크 포함)
3. OG 기본 이미지: `_config.yml`의 `logo`, `defaults.image`(8, 13행)
4. 홈 히어로
5. 빈 결과 화면: `.no-results`
6. 소개 페이지 프로필: `about/index.html`

### 금지

- 앱 상세 본문(설명·기능·스크린샷 영역)
- 글(post) 본문
- 도움말·개인정보 본문
- 표, 폼, 코드 블록 주변

앱 아이콘은 캐릭터가 아니라 각 앱의 아이콘이므로 이 규칙과 별개예요.

## 레이아웃 토큰

| token | light | dark | 용도 |
|---|---|---|---|
| --radius-card | 18px | 18px | 카드·패널 모서리(`.no-results` 기준) |
| --radius-btn | 999px | 999px | 알약형 버튼·칩·필터 |
| --shadow-card | 0 1px 0 rgba(58,40,26,.06), 0 8px 24px -12px rgba(58,40,26,.28) | 0 1px 0 rgba(0,0,0,.4), 0 8px 24px -12px rgba(0,0,0,.6) | 카드 그림자(은은하게) |

크레용 밑줄: 히어로 제목이나 `h2` 일부 단어 아래에 `--accent-brand` 색의 살짝 울퉁불퉁한 손그림 선을 SVG data URI 배경(`background-image`, 높이 약 .35em, 하단 정렬)으로 얹어요. 본문 링크에는 쓰지 않고(밑줄은 일반 `text-decoration`), 장식이라 스크린 리더에는 영향이 없어요.

## 새 앱 추가 시 체크리스트

- [ ] `_data/apps.yml`에 앱 항목(이름, 요약, 링크, 버전)을 추가해요.
- [ ] 앱 아이콘에서 대표 파랑 등 강조색을 실측하고, 라이트·다크 `--accent-text`, `--on-accent`를 정해요.
- [ ] 위 두 색이 paper와 4.5:1 이상인지 대비 스크립트로 확인해요(라이트·다크 모두).
- [ ] `assets/theme.css`에 `body[data-accent="앱 id"]` 규칙을 추가하고, 이 문서의 앱 강조색 표도 함께 고쳐요.
- [ ] 앱 상세 레이아웃은 `app_id`로 `data-accent`가 붙는지 확인하고, 글(post)은 공통 주황을 유지해요.
- [ ] 안내 페이지(홈/도움말/개인정보)는 `/assets/theme.css`, `/assets/guide.css`를 링크하고 본문에 캐릭터를 넣지 않아요.
- [ ] 문장은 "~해요" 말투로 쓰고, 외부 글꼴·CDN을 쓰지 않아요.
- [ ] 360px 폭과 다크 모드에서 가로 스크롤이 없는지 확인해요.
