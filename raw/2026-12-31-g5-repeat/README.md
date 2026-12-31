# E 반복 탐험 검증 · 2026-12-31

고양이 개발자 제니 · [G5 판정](../../wiki/game-design-roadmap.md#g5-repeat) · [검증 기록](../../wiki/sources-2026-12-21.md#repeat-e31) · [기준 엔진](https://github.com/crazyjamy/dustgame/commit/bea5818)

## 재현

이 폴더의 스크립트를 별도 작업 폴더에 복사한다. 이전 G8의 run.mjs를 같은 곳에 두고 web은 위 커밋의 web 디렉터리에 연결한다. 서울 시간대, Node.js, Python 3, Chrome, playwright-core를 사용한다. 실제 dev 검사는 현재 서비스 버전에 따라 달라진다.

```sh
export TZ=Asia/Seoul
mkdir base
cp web/*.mjs base/
sed 's/return 70\*/return 90*/' web/trip-duration.mjs > base/trip-duration.mjs
python3 generate.py
bash run.sh
python3 analyze.py > compare.txt
node sprint.mjs > sprint.csv
node series.mjs live > series.log
node craft.mjs live > craft.log
```

## 모델

- 양쪽 모두 E 저장을 새로 시작한다. 비교군은 달의 바다만 90초로 되돌린다. G8 guidedOne을 바탕으로 방문당 10분 중 마지막 170초 안에 마칠 수 있는 지정 탐험만 보낸다. 같은 방문의 탐험 난수는 별도 시드로 고정해 파견 횟수가 다음 관측 난수에 미치는 영향을 줄였다. 이전 방문당 한 번 실험의 절대값과 섞어 해석하지 않는다.
- 파일명은 시간·행동·재출발 간격(초) 순이다. balanced는 미발견 도안 우선, 이후 재고가 적은 순으로 반복한다. once는 같은 기준으로 한 번만 출발한다. need는 선택한 재료의 도안이 있고 재고가 3개 이상이면 멈춘다. moon은 갈 수 있으면 매번 달을 선택한다. moonGift는 moon과 같은 파견 후 기본 선물과 제작을 마치고 남은 현무암을 오늘 선물하지 않은 가능한 별에게 취향 무관하게 준다. 미제작 선반용 3개는 지킨다. 실제 추천 행동이나 자동 기능이 아니다.
- 7조건 × 2시간 × 배치 목표 5개 × 일정 4개 × 시드 3개로 840경로를 실행했다. 30·90·180일에 복원한 골드·반짝이·재료 재고·레벨을 대조했다. 조기·중복 귀환 수령 거부를 검사했다. summary.csv는 각 열의 시드별 중앙값이다. 중앙값끼리 수입과 소비를 합산하면 한 경로의 잔액과 다를 수 있다. 원행마다 현무암 잔량은 탐험과 구매 합계에서 선물·제작·장식 사용량을 뺀 값과 일치해야 한다.
- sprint.csv는 별 Lv.5, 은하계 Lv.100에서 10분 전체를 달 탐험에 쓰는 별도 엔진 시험이다. 태양풍 감지기 0~10단계와 재출발 간격 6개를 대조한다. 도안 획득 난수는 성공으로 고정하고 마지막에 선반을 한 번 만든다. 실제 도안 확률 시험은 포함하지 않는다.
- series.log는 해금된 가상 저장 두 개에서 실제 3회씩 대기한 결과다. 마지막 숫자는 처음 탐험 화면 열기 직전부터 각 귀환 후 다시 열기까지 누적 밀리초다. craft.log는 엔진으로 만든 별도 저장 두 개를 사용한다. 도안을 획득하고 두 번 수령한 뒤 세 번째 귀환을 기다리는 상태를 가져와 화면에서 수령·제작·설치·다시 열기를 확인했다. 기존 사용자 저장은 쓰지 않았다.
