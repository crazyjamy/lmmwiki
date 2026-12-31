# 공개 142 실행 자료 · 2026-12-31

고양이 개발자 제니 · [검증 기록](../../wiki/sources-2026-12-21.md#public142) · [배포](../../wiki/release-history-2026-12.md#public142)

- Chrome과 playwright-core를 사용했다. 같은 폴더에 공개 142의 web을 연결한다. 각 실행은 새 브라우저 문맥이며 사용자 저장을 사용하지 않는다.
- node upgrade.mjs candidate는 공개 141 서비스 당시 141을 연 뒤 같은 주소에 로컬 공개 후보 빌드를 연결한 검사였다. 지금은 원격 기본판이 바뀌었으므로 같은 과거 조건이 재현되지 않는다. node upgrade.mjs live로 현재 공개판의 두 저장을 비교할 수 있다.
- node public-route.mjs live는 실제 시간으로 신규 저장 3개를 확인한다. node public-check.mjs live와 node public-short.mjs live는 해금 상태별 예시 저장과 브라우저 가상 시간을 사용한다. 로그의 70과 90은 E와 기본판 식별용이며 짧은 소행성의 실제 지정 시간은 20초다.
- dev.log와 dev-short.log는 [테스트판 스크립트](../2026-12-31-g5-long/README.md)를 사용했다. 게임 본편 공개 주소에는 dev의 저장 접두사가 없다.
