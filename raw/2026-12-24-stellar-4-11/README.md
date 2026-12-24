# 4-11 · 비교 검사 재현

고양이 개발자 제니 · 기준일·최종 수정일 2026-12-24 · [기획 판정](../../wiki/stellar-life-backlog.md#thread-4-11) · [통합 시안](../2026-12-24-stellar-4-10/home-4-10.html)

## 비교와 기록

[단일 HTML](review-4-11.html)은 독립적인 비교표와 진행자용 기록지다. 캡처와 자동 검사 값이 내장되어 있다. 게임을 구동하지 않는다. 체험 기록은 브라우저 메모리에만 두며 ‘기록 내려받기’를 눌러야 기기에 남는다. 테스트 참여자의 개인정보를 적지 않는다. 질문과 타이머, 자료 내보내기를 시험한 예시 입력은 사람 평가에서 제외했다.

## 같은 조건을 만드는 법

공개 79 커밋과 Chrome, 게임 저장소에 설치된 esbuild 및 playwright-core를 사용했다. 저장소 원본은 그대로 두고 비어 있는 임시 폴더에서 실행한다. 아래 경로는 각자의 저장소 위치에 맞춘다. 비교 원본은 [4-10 상태](../2026-12-24-stellar-4-10/model.js)다.

```sh
export GAME="/path/to/dustgame"
export WIKI="/path/to/lmmwiki"
export RAW="$WIKI/raw/2026-12-24-stellar-4-10"
cd "$(mktemp -d)"
git -C "$GAME" archive 6f932f6151384fc46babd85b777aa675820b82ae web | tar xf -
cp "$WIKI"/raw/2026-12-24-stellar-4-11/*.cjs .
cp "$WIKI"/raw/2026-12-24-stellar-4-11/review.tpl .
node compare.cjs >run.log
node variant.cjs >variant.log
node candidates.cjs >candidates.txt
node boundaries.cjs >boundaries.txt
node pack.cjs >summary.txt
node verify.cjs >review-test.txt
```

- compare.cjs는 동일한 공개 79 모듈로 4-10의 계산 코드를 묶고 기존 단일 HTML 안에 포함됐는지 확인한다. 시안은 파일로, 공개판은 브라우저의 격리된 요청 처리로 연다. 외부 서버에 올리지 않는다. 각 화면은 새 브라우저 컨텍스트에 그 조건의 사본을 하나씩 넣는다. 이 검사에서는 사람의 실제 저장을 열지 않는다.
- touch.csv 한 행은 화면 폭·높이, 생활 규모, 모아 유무, 귀환 여부, 순서, 판본의 조합이다. 실제로 보이는 별 수 visible은 여행 중인 솔라 한 마리를 뺀 값이다. 모아와 귀환은 각각 1이 있음, 0이 없음이다. 조건별로 판본 순서를 교대했다. 크기 3개를 병렬 실행해 시간 측정용으로 쓰지 않는다.
- 별 표시 후 약 0.8초와 6.1초에 원화의 중심에서 최상단 요소가 같은 별에 속하는지 확인한다. earlyCenters와 centers는 이 기준의 개수다. 위치나 알림, 눈 깜박임 등 시점에 따라 일부 값이 달라질 수 있다. 시간 차이의 원인을 알림 하나로 단정하지 않는다.
- 후반에 가로·세로 각각 −12, −6, 0, 6, 12 CSS px를 조합한 25지점을 검사한다. 공개판은 최상단에서 가장 가까운 별 요소 소속을, 시안은 같은 이벤트 영역에서 실제 후보 계산식까지 적용했다. direct는 단독 목표, choice는 목표가 든 복수 후보, wrong은 목표가 빠진 다른 별, empty는 별 없음이다. 네 값의 합은 visible × 25다. crowded는 후보 네 개 이상인 choice의 부분집합, peak는 최대 후보 수다. 공개판에서 별 요소에 닿아도 개별 보상 등 다른 동작이 가능하다. 사람의 오탭률이나 성공률이 아니다.
- 실제 자동 터치는 각 행에서 달이 중심 한 번, 필요한 경우 후보 선택 한 번이다. taps와 selected는 입력 수와 이후 화면의 선택 번호다. 목표는 3, 초기 선택은 2다. 50마리라도 실내 좌표는 특정 조합이다. variant.cjs는 세 개체의 수동 위치를 없앤 별도 비교다. 과거 안부 문구는 바꾸지 않아 위치 검사에만 쓴다. auto.csv는 주 표에 합산하지 않았다.
- candidates.cjs는 시안 320×568에서 목표 주변의 여러 후보가 있는 지점을 찾아 실제로 탭한다. 적합한 지점이 없으면 중심을 탭한다. candidates.txt의 0은 후보 창 없이 바로 선택한 경우다. boundaries.cjs는 비교 과정에서 생성한 계산 모듈로 상태 전이를 검사한다. 귀환이나 탄생에 쓰인 임의 결과를 이용자의 확률로 해석하지 않는다.
- pack.cjs는 touch.csv 및 화면 8장을 넣어 보고서를 구성한다. verify.cjs는 보고서 필터, 이미지, 타이머, JSON 내려받기, 지우기, 순서 교대와 네트워크 요청을 확인한다. 새 측정에서 수치가 다르면 review.tpl의 별도 배치 해설도 확인한다.
