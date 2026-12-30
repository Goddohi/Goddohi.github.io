# Dohi 앱 모음

GitHub Pages 기본 Jekyll 환경에서 실행합니다. 별도 프런트엔드 빌드나 사용자 정의 플러그인은 없습니다.

디자인 규칙은 [`BRAND.md`](BRAND.md), 작업 표준은 [`AGENTS.md`](AGENTS.md)에 있습니다. Claude Code는 `CLAUDE.md`를 통해, Codex는 `AGENTS.md`를 직접 읽어서 새 세션에서도 같은 기준으로 작업합니다.

## 디자인 바로 고치기

색과 글꼴은 `assets/theme.css` 한 파일에서만 바꿉니다. 값을 바꾼 뒤에는 `BRAND.md` 색 표도 같은 값으로 맞춰 주세요.

| 바꾸고 싶은 것 | 파일 · 위치 |
|---|---|
| 바탕색, 글자색, 주황 강조색 (테마 A 라이트) | `assets/theme.css` 맨 위 `:root, [data-theme="a"]` 블록 (`--paper`, `--ink`, `--accent-text` …) |
| 테마 B 색 | 같은 파일 `[data-theme="b"]` 블록 |
| 테마 C(화이트) 색 | 같은 파일 `[data-theme="c"]` 블록 |
| 다크 모드 색 | 같은 파일 `@media (prefers-color-scheme: dark)` 안의 두 블록 |
| 홈 첫 화면 띠 색 | 각 테마 블록의 `--band-bg`, `--band-ink` |
| 앱 페이지 파랑 | 같은 파일 `body[data-accent="duty-setter"]`, `body[data-accent="file-renamer"]` |
| 글꼴, 모서리 둥글기, 그림자 | 같은 파일 `/* Theme-independent tokens. */` 아래 `--font`, `--radius-card`, `--radius-btn`, `--shadow-card` |
| 홈 인사말·소개 문장·버튼 | `index.html` 맨 위 `<section class="hero">` |
| 카드, 버튼, 목록 모양 | `assets/style.css` (색은 `var(--토큰)`으로만 지정) |
| 앱 안내 페이지 모양 | `assets/guide.css` |
| 기본 테마(A/B/C) | `_layouts/default.html`, `tags/index.html`, 독립 안내 페이지 6쪽(`duty-setter/**`, `file-renamer/**`)의 `<html data-theme="a">` |

고친 뒤 확인하는 방법:

```sh
cd tools/preview
npm install        # 처음 한 번 (브라우저 설치: npx playwright install chromium)
node serve.mjs     # 먼저 node render.mjs, 그다음 http://127.0.0.1:4000 에서 보기
npm run check      # 14쪽 × 4가지 폭 × 라이트/다크 캡처와 링크 검사 → _preview/captures/check/
```

색 조합은 글자와 바탕의 명도 대비가 4.5:1 이상이어야 합니다. 실제 빌드 성공 여부는 푸시 후 GitHub Pages에서 확인됩니다.

## 앱 추가

1. `_data/apps.yml`에서 기존 앱 블록을 복사합니다. 소문자 영문과 숫자, 하이픈으로 고유한 키를 정하세요. 예를 들어 `my-tool`은 `/apps/my-tool/`과 글의 `app_id`에 쓰입니다. 파일에 적은 순서대로 홈에 표시됩니다.
2. 앱 이름(`name`), Store 이름(`store_name`), 플랫폼(`platform`), 분류(`category`), 버전(`version`), 업데이트 날짜(`updated`), 한 줄 소개(`summary`), 앱 아이콘(`icon`), Store 주소(`download`)를 채웁니다. 버전은 따옴표로 묶으세요. `notice`는 안내가 필요할 때만 사용합니다.
3. `assets/my-tool/`에 아이콘과 가상 데이터로 촬영한 화면을 넣습니다. `screens`의 각 항목에 `src`와 `caption`을 적으세요. 첫 이미지가 홈 카드와 앱 공유 미리보기에 사용됩니다. 목록과 상세 페이지의 사진을 누르면 같은 앱의 화면을 순서대로 볼 수 있습니다. 확대 보기에서만 보여 줄 화면은 `viewer_only: true`로 표시하세요. 실명·개인 경로·이메일과 메타데이터를 점검하고 화면 폭은 1200px 이내로 맞추세요.
4. `features`에는 실제 기능을, `links`에는 추가 링크를 적습니다. 각 링크 키에 `label`과 `url`을 지정합니다. 기존 글에서 사용하는 링크 키는 유지하세요.
5. GitHub Pages 기본 Jekyll에서 주소를 만들기 위해 `apps/my-tool/index.html`에 아래 머리말만 추가합니다. 앱 정보와 화면 구성은 반복해서 입력할 필요가 없습니다.

```yaml
---
layout: app
app_id: my-tool
---
```

기존 앱의 최신 버전과 받기 링크는 `_data/apps.yml`에서만 갱신합니다. 과거 출시 글의 버전과 게시일은 그대로 둡니다. DutySetter(근무표) Store 공개가 확인되면 해당 앱의 `notice`를 지우세요.

## 첫 화면과 업데이트 배지

- `platform`과 `category`는 앱마다 한 개씩 적습니다. 예를 들어 `Windows 프로그램`과 `업무`입니다. 같은 표기를 사용하면 자동으로 묶입니다. 등록된 값만 첫 등장 순서대로 필터와 목록에 나옵니다.
- 플랫폼과 분류는 하나씩 조합할 수 있습니다. 선택한 칩을 다시 누르면 해당 조건만 해제하고, #전체는 두 필터를 해제합니다. 검색은 앱 이름과 Store 이름에서 공백과 대소문자를 구분하지 않습니다.
- `updated`에는 해당 버전의 최종 패키지 날짜를 `"YYYY-MM-DD"`로 적습니다. Store 게시일이나 글 수정일과 구분합니다. DutySetter(근무표)는 최종 패키지 생성일, File Renamer는 1.0.2.0 설치본이 확인된 날짜를 사용했습니다. 한국 날짜로 당일과 그 전 29일에 해당하면 목록형에 UPDATE가 표시됩니다. 날짜를 확인할 수 없으면 생략하세요.
- `assets/catalog.js`는 정적 카드에서 필터와 분류별 목록을 만듭니다. 외부 요청이나 검색어 저장은 없습니다. JavaScript가 꺼져 있으면 전체 앱 카드와 링크가 그대로 표시됩니다.

## 소식 추가

`_posts/YYYY-MM-DD-slug.md`를 만들고 아래 예시처럼 앱 키를 입력합니다. 각 앱 페이지는 같은 `app_id`를 가진 글만 자동으로 모읍니다. 소식 제목, 앱 상세 링크, RSS와 Atom은 자동으로 반영됩니다.

```yaml
---
layout: post
app_id: my-tool
title: "My Tool 1.1 업데이트"
description: "달라진 기능을 소개합니다."
date: 2026-12-29 09:00:00 +0900
permalink: /posts/my-tool-1-1/
---
```

글에서 받기 주소를 참조할 때는 `[받기]({{ site.data.apps[page.app_id].download }})`를 사용합니다. 앱 이름과 관련 글을 연결하는 기준은 `app_id`입니다.

홈에는 최근 소식 3개가 표시됩니다. `/news/`에서는 글 전체를 최신순으로 보고 앱 이름, 제목, 본문으로 검색할 수 있습니다. 새 글은 다음 빌드 때 자동으로 검색 대상에 포함됩니다.

## 로컬 미리보기

Ruby 및 Bundler가 설치된 환경에서 저장소 루트에서 실행합니다.

```sh
bundle install
bundle exec jekyll serve --host 127.0.0.1 --port 4000
```

[앱 목록](http://127.0.0.1:4000/), [DutySetter(근무표)](http://127.0.0.1:4000/apps/duty-setter/), [File Renamer](http://127.0.0.1:4000/apps/file-renamer/), [소식](http://127.0.0.1:4000/news/), [소개](http://127.0.0.1:4000/about/), [RSS](http://127.0.0.1:4000/rss.xml), [Atom](http://127.0.0.1:4000/feed.xml)을 확인하세요.

게시 대상은 `Goddohi/Goddohi.github.io`의 `main` 루트입니다. DutySetter(근무표) 앱 사이트는 별도 프로젝트의 `/duty-setter/`를 사용합니다. [GitHub Pages 지원 의존성](https://pages.github.com/versions/)
