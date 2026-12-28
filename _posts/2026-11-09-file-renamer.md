---
layout: post
app_id: file-renamer
title: "File Renamer - 파일명 한 번에 바꾸는 프로그램"
description: "파일명에서 불필요한 글자를 지우고 날짜를 붙이거나, 목록 순서대로 번호를 매기는 Windows용 File Renamer 사용법입니다."
date: 2026-11-09 03:09:22 +0900
permalink: /posts/file-renamer/
image: /assets/file-renamer/01-replace.png
---

## 파일명 한 번에 바꾸는 프로그램을 만들었습니다

파일명을 하나씩 바꾸는 게 번거로워서 Windows용 **File Renamer**를 만들었습니다.
필요한 글자를 지우거나, 날짜를 붙이거나, 번호를 매겨서 여러 파일의 이름을 한 번에 정리할 수 있습니다.

설치 없이도 exe 파일을 실행하면 됩니다. (GitHub에 제공)

[파일명 수정 화면 보기]({{ site.data.apps[page.app_id].links.demo.url | relative_url }})

## 사용법

1. 파일이나 폴더를 창에 끌어다 놓습니다. **파일 추가** 버튼으로 넣어도 됩니다.
2. 왼쪽에서 변경 방식을 고르고 규칙을 입력합니다.
3. 오른쪽의 **새 이름**을 확인하고 **N개 이름 바꾸기**를 누르면 끝입니다.

예를 들어 **찾을 글자**에 `(최종)`을 넣고 **바꿀 글자**를 비워 두면 `보고서(최종).pdf`가 `보고서.pdf`로 바뀝니다. 이 예시에서는 정규식 사용을 꺼 두면 됩니다.

확장자는 그대로 두고 이름만 바꿉니다. 바뀌는 부분은 미리보기에서 강조되고, 이름이 겹치면 적용 전에 알려줍니다.

<figure>
  <a href="{{ '/assets/file-renamer/01-replace.png' | relative_url }}"><img src="{{ '/assets/file-renamer/01-replace.png' | relative_url }}" width="1200" height="645" alt="가상 문서 네 개의 파일명에서 초안을 완료로 바꾸는 예시"></a>
  <figcaption>가상 파일에 ‘찾아 바꾸기’를 적용하면 현재 이름과 새 이름을 나란히 확인할 수 있습니다.</figcaption>
</figure>

## 이런 기능 넣었습니다

- **찾아 바꾸기**로 특정 문구를 바꾸거나 삭제하기
- **템플릿**으로 날짜, 회사명, 이름, 기존 파일명 조합하기
- **대소문자**로 영문 파일명의 대소문자 정리하기
- **순번**으로 `보고서_001.pdf`처럼 목록 순서대로 번호 붙이기
- **다크 모드**와 일반 모드를 전환하여 사용하기

템플릿에 `{날짜}_{파일명}`을 입력하면 파일명 앞에 오늘 날짜가 붙습니다. `{회사명}`과 `{이름}`도 사용할 수 있고, 값은 설정에서 입력하면 됩니다.

## 설정

일반 모드와 다크 모드를 넣었고, 날짜 형식과 회사명, 이름을 저장하여 사용할 수 있습니다.

## 되돌리기 및 그 외 팁

잘못 바꿨을 때는 **되돌리기**로 마지막 실행을 되돌릴 수 있습니다. 다만 앱을 종료하면 되돌리기 기록은 사라집니다.

폴더를 추가할 때는 바로 아래 파일만 가져오고, 하위 폴더는 포함하지 않습니다.

## 다운로드

[File Renamer.exe 다운로드 (Microsoft Store)]({{ site.data.apps[page.app_id].download }})

[GitHub 소스 코드]({{ site.data.apps[page.app_id].links.source.url }})

파일명 정리할 일이 있다면 가볍게 써 보세요.

[티스토리 원문 보기]({{ site.data.apps[page.app_id].links.tistory.url }})
