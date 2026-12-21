# QA-007 확정 기획 대조 원자료 (2026-12-21)

- 공개 코드: dustgame main 6630268 (1.13.81-46f0ca0a-public.63)
- 테스트판 코드: codex/vercel-preview c4cc9de
- 방식: 위키 기획 문서의 ‘현재 기준’ 절을 규칙 단위로 나눠 공개 코드의 파일·줄과 대조했다. 수치는 공개 모듈을 node로 불러와 계산했다. 브라우저 확인은 하지 않았다.
- 판정: 일치 / 누락(확정인데 코드에 없음) / 차이 / 문서 낡음 / 미확정(제안·검토 중) / 확인 불가

| 문서 | 대조 규칙 | 일치 | 누락 | 차이 | 문서 낡음 | 미확정 | 확인 불가 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| currency-adventure.md 현재 기준 | 22 | 20 | 0 | 0 | 1 | 0 | 1 |
| room-furniture.md 현재 기준 | 25 | 24 | 0 | 0 | 1 | 0 | 0 |
| galaxy-stories.md 현재 기준 · 검토 문서 | 8 | 6 | 0 | 0 | 0 | 2 | 0 |
| monthly-constellations.md 현재 기준 | 20 | 17 | 0 | 0 | 3 | 0 | 0 |
| overview.md 한눈에 보기 | 10 | 8 | 0 | 0 | 0 | 1 | 1 |
| dust-growth.md 현재 기준 | 22 | 19 | 0 | 0 | 2 | 1 | 0 |
| nari-missions.md 현행 절·공개 기록 | 7 | 4 | 0 | 0 | 3 | 0 | 0 |
| shelter-tutorial.md 현행 정책 | 6 | 5 | 0 | 0 | 0 | 0 | 1 |

monthly-constellations의 ‘먼 하늘 2배·120초’와 달력 순서는 처음엔 ‘차이’로 나왔다. 코드 이력을 보니 공개판에서 의도적으로 바뀐 것이어서 ‘문서 낡음’으로 분류했다.

## 문서 낡음과 근거

1. currency-adventure 결제 기준표 ‘별빛 공방 소장품 · 테스트판 Lv.10부터’
   - 공개 코드 galaxy-looks.mjs:7 `styleLevel=10`, :41-44 골드 차감
   - 공개 42(fedeee0)부터 공개판에 있다.
2. monthly-constellations ‘먼 하늘 시간 두 배 이상·최소 120초’와 ‘10-8 최소 90초·1.5배는 테스트판 한정’
   - 공개 코드 economy-support.mjs:29 `Math.max(90000,Math.round(1500*duration))/1000`, dust.mjs:4845
   - 도입 커밋 009629f·720ca05가 main에 직접 들어갔고, 공개 48(ad51fff, 1.13.81-720ca051-public.48, Pages 50253776222 success)로 배포됐다.
   - 위키 배포 기록에는 공개 48 절이 없었다. ux-roadmap#economy108은 ‘공개 보류’로 남아 있다.
   - 감지기가 없을 때 목적지별 시간: 90 / 90 / 135초
3. monthly-constellations 달력 순서 ‘… → 미열람 이야기 한 장 → 수집 기록’
   - 공개 dust.mjs:4544 renderSky = calendar + 관측 계획표 + 선택 관측 기록 + 모은 별자리 이야기 링크
   - calendarLead는 :4255(모은 별자리 이야기)와 :4771·:4324(루미 탐험 탭)에서만 그린다.
4. room-furniture ‘10-8의 탐험 준비 안내·정해진 장소 엽서 미지급이 공개 49에 들어갔는지 미확인’
   - 공개 dust.mjs:1390-1393 data-trip-plan(549dfa0, 12-01부터)
   - star-trips.mjs:61 `postcardStop:chosen?null`(40e8e83, 11-30부터)
   - dust.mjs:4721 안내 문구
5. dust-growth ‘강한 분노·슬픔·두려움 표정은 후속 검토로만’
   - story-emotions.mjs 50종×5편 지정 감정(fear·sad 포함, anger 없음)
   - dust.mjs:756-760 Lv.3 이상 첫 읽기 재생, 611d007(12-11 공개)
   - 생활 감정 정책과 충돌하는지는 프로젝트 담당자가 판단한다.
6. dust-growth ‘친구 관계·공간별 거리 판정 미확인’
   - 공개 dust.mjs:716·721 같은 공간 친구 판정
   - 거리 수치는 대조하지 않았다.
7. nari-missions ‘현행 테스트판 · 기준 2026-12-12’ 표
   - 오늘 탭에 튜토리얼 카드가 있다(dust.mjs:3499, 공개 61).
   - 은하계 성장 탭에는 작은 쉼터의 기억이 없다(:3629-3634).
   - 별 단서 탭에 두 별 추천이 있다(:3384).
8. nari-missions 12-13 ‘공개 게임에는 미반영’, 9-6·9-7 ‘(테스트판)’
   - 공개 61·공개 47에 반영됐다.

## 확인 불가 · 미확정

- 확인 불가
  - currency-adventure ‘Lv.5~24 골드 가격 완화’: 현재 가격은 rooms.mjs:41과 room-furniture 가격표와 일치한다. 완화 전 가격은 코드에 없다.
  - overview 교감 대사 등 서술형 설명
  - shelter-tutorial 완료 뒤 포커스 대체 목적지: 브라우저 확인 필요
- 미확정
  - galaxy-story-review-20261213 권고 7건(승인 전 검토안)
  - 원고 89편 문장 대조
  - Lv.85·95 단서와 마지막 관측 47종 확대
  - 10-7 수급 조정안

## 참고

- 모아 25% 혜택은 하루 첫 수령 때 탐험 중인 별을 빼고 기준을 잡는다(economy.mjs:110 `!isAway`). 위키에 이 조건이 적혀 있지 않지만 오류는 아니다.
- 먼 하늘 원정 Lv.10 조건은 currentRoom(state).theme으로 판정한다. 옛 저장의 legacyTheme 경로로 Lv.10 미만에서 열릴 가능성은 확인하지 않았다(추정).
