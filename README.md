# 별이 머무는 곳 · LLM 위키

별을 수집하고 돌보는 게임의 기획, 코드에서 확인한 기능, 변경 요청과 확인할 사항을 정리합니다.

- 기준 날짜: 2026-12-31
- 최종 수정일: 2026-12-31
- 출처: [자료 목록](wiki/sources.md), [위키 구성 요청](raw/2026-11-18-wiki-request.md)
- 현행 공개 기준: main **[공개 145 · 2ef72ff](https://github.com/crazyjamy/dustgame/commit/2ef72ff5f3bcf29f6d2678bed23b490e96d3ab68) / 1.13.81-0e62a6a9-public.145** · [배포 및 검증](wiki/release-history-2026-12.md#public145). [정식판](https://crazyjamy.github.io/dustgame/)은 첫 접속 때 한 번 새로 시작하고 이후 같은 기록을 이어갑니다. 비공개 테스트는 별도 채널로 유지합니다. [저장과 배포](wiki/save-release.md#current-preview)

테스트 구현과 공개 승인 범위는 분리하여 기록합니다. [게임 개요](wiki/overview.md)

## 여기서 시작하세요

**[전체 목차](wiki/index.md)** → [게임 개요](wiki/overview.md) → [확인이 필요한 사항](wiki/open-questions.md)

| 위치 | 내용 |
| --- | --- |
| [raw/](raw/) | 원본 자료와 ZIP을 그대로 푼 소스. 기존 원본은 수정·삭제하지 않습니다. |
| [wiki/](wiki/) | 주제별 정리 문서 |
| [wiki/design/](wiki/design/index.md) | 디자인 가이드. 기초 토큰·색상·글자와 여백·모션·원화, 컴포넌트·화면별 기준, 디자인 변경 기록 |
| [wiki/index.md](wiki/index.md) | 전체 문서 목차 |
| [wiki/log.md](wiki/log.md) | 자료 추가와 변경 기록. 현재 열흘 기간만 두고 지난 기간은 `wiki/log-*.md`에 보관 |
| [AGENTS.md](AGENTS.md) | AI가 이 위키를 관리하는 규칙 |

## 웹에서 읽기

웹 위키는 [GitHub Pages](https://crazyjamy.github.io/lmmwiki/)에서 열 수 있습니다. Pages의 배포 원본은 `main` 브랜치의 `/docs`입니다. 다운로드한 저장소에서 `docs/index.html`을 직접 열어도 문서와 이야기 개정본을 읽을 수 있습니다.

Markdown을 수정한 뒤 Pandoc이 설치된 환경에서 `python3 scripts/build-wiki.py`를 실행하면 `docs/`의 HTML이 갱신됩니다. 왼쪽 목차는 각 문서 맨 위의 정보 블록(분류·순서·메뉴)으로 만들어지고, 빌드 끝에 깨진 링크를 검사합니다. 문서 작성 규칙은 [AGENTS.md](AGENTS.md#문서-구조와-웹-위키)에 있습니다.

## 자료를 추가할 때

자료를 주고 **“먼지 위키에 반영하고 깃허브에도 올려줘”**라고 요청합니다.
AI는 관련 기존 문서를 먼저 찾고, 원본을 보존하면서 문서·목차·변경 기록을 갱신합니다.

질문이나 아이디어 상담만으로 문서를 바꾸지 않습니다. 대화 밖에서 자동으로 저장소를 감시하거나 갱신하는 작업은 설정하지 않았습니다.

## 문서를 읽는 기준

- **확정:** 사용자의 명시적인 결정·승인 근거가 있는 내용
- **코드 확인:** 제공된 버전에서 구현 근거를 찾은 내용. 실제 플레이 검증과는 구분합니다.
- **변경 요청 / 검토 중:** 요청이나 제안이 있으며 적용·승인은 별도로 확인할 내용
- **미확인:** 자료가 없거나 실제 동작·현재 배포 상태를 확인하지 못한 내용
- **AI 해석:** 자료를 연결해 정리한 설명이며 승인된 기획으로 취급하지 않는 내용

게임 코드 저장소는 [crazyjamy/dustgame](https://github.com/crazyjamy/dustgame), 이 위키 저장소는 [crazyjamy/lmmwiki](https://github.com/crazyjamy/lmmwiki)입니다.

