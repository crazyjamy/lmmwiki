# 정식판 새 출발 · 2026-12-31

고양이 개발자 제니 · [공개 143](../../wiki/release-history-2026-12.md#public143) · [검증](../../wiki/sources-2026-12-21.md#public143)

Chrome과 playwright-core의 격리된 브라우저에서 실행했다. 실제 개인 기록은 사용하지 않았다. web은 공개 143의 web을 연결하고 old에는 공개 142의 npm run build:web 결과인 web/dist를 복사한다.

- node upgrade.mjs로 공개 후보를, node upgrade.mjs live로 실제 공개 주소를 검사한다. 먼저 142의 일반·E 저장을 각각 만들거나 둘 다 만들고, 저장 없는 경우와 비교한다. 첫 실행 후 5초 관측 도중 새로고침과 반대쪽 링크 재진입을 거친다. 기존 저장·설정 내용을 전후 대조한다. candidate2.log와 upgrade.log는 조건·너비·결과·첫 별 수·재접속 별 수·무료 관측 사용 여부 순이다.
- node route.mjs live는 신규 저장에서 첫 귀환까지 실제 시간으로 진행한다. node long.mjs live와 node dev.mjs live는 격리된 예시 저장과 브라우저 가상 시계를 사용한다. dev2.log는 개발판의 구형 일반·E 분리 검사다.
- 파일 크기는 두 공개 커밋의 web/dist/game-*.mjs 파일을 동일한 로컬 환경에서 빌드한 뒤 원본 바이트와 Python gzip.compress의 압축 수준 9로 비교했다. 네트워크 실제 전송량이나 브라우저 캐시 전체 크기와는 다르다.
