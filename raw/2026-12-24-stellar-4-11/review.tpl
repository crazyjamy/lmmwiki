<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>별이 머무는 곳 · 두 별을 다시 찾는 밤</title>
<style>
*{box-sizing:border-box}body{margin:0;font:15px/1.65 system-ui,sans-serif;word-break:keep-all;color:#eef3ff;background:radial-gradient(ellipse at top left,#222c4a,transparent 55%),#090f1d;color-scheme:dark}main{max-width:960px;padding:24px clamp(12px,4vw,40px) 70px;margin:auto}h1,h2,p,h3{margin:0}h1{font-size:clamp(24px,4.5vw,38px);letter-spacing:-1px}h2{font-size:20px}h3{font-size:16px}b{color:#ffda9e}small{color:#b9c8e0;font-size:13px}strong{color:#94e7d5}header,article,.stack,section:not([hidden]){display:grid;gap:14px}header{gap:4px}nav,.row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}nav{margin:23px 0}button,select,input,textarea{border:1px solid #ffffff23;background:#1a2840;padding:9px 12px;font:inherit;color:inherit;min-height:44px;border-radius:13px;min-width:0}button,select{cursor:pointer}button:hover{border-color:#ffda9e}nav button,.row>*{flex:1}nav button{font-weight:700}button[aria-pressed=true],.cta{background:#ffda9e;color:#18192b}button:disabled{opacity:.5}article{background:#121e32e8;border:1px solid #ffffff18;border-radius:20px;padding:clamp(12px,2.6vw,24px)}.pair{display:grid;grid-template-columns:1fr 1fr;gap:12px}figure{margin:0;min-width:0;text-align:center}img{width:100%;max-width:320px;display:block;margin:8px auto;border-radius:16px}table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}td,th{text-align:right;padding:6px 2px;border-bottom:1px solid #ffffff19}th:first-child,td:first-child{text-align:left}td:nth-child(3){color:#94e7d5}label{display:grid;gap:6px;min-width:0}input,textarea{width:100%}textarea{min-height:80px;resize:vertical}.clock{font-size:32px;font-weight:700;font-variant-numeric:tabular-nums}summary{cursor:pointer;min-height:44px}ol{padding-left:22px;margin:0}li+li{margin-top:8px}#board{position:sticky;top:0;z-index:1;background:#15243b;gap:5px;box-shadow:0 8px 18px #0003}.tag{letter-spacing:.12em;font-size:12px;color:#a0eadb}footer{margin-top:16px}button:focus-visible,select:focus-visible{outline:2px solid #94e7d5}@media(max-width:520px){.pair{gap:6px}button,select{padding:8px 6px}body{font-size:14px}.row>*{flex-basis:42%}nav{gap:4px}.clock{font-size:24px}}
</style>
<main><header><div class="tag">별이 머무는 곳　 /　 4-11　✧　검토 대기</div><h1>두 별을 다시 찾는 밤</h1><small>공개 79와 4-10 통합 홈　·　2026.12.24</small></header>
<nav><button id="results" aria-pressed="true">터치 비교</button><button id="scope">개발 제안</button><button id="test">체험 기록</button></nav>
<section id="report"><article><h2>같은 별을 누르면 무엇이 열릴까?</h2>
<p>처음 선택한 별은 밤이예요. 같은 움브라인 달이가 어디에 있는지 두 화면에서 찾아보세요.</p>
<div class="row"><select id="scene" aria-label="비교 장면"><option value="320">320 × 568 · 50마리</option><option value="390">390 × 844 · 20마리</option></select><select id="stage" aria-label="시점"><option value="">복귀 직후</option><option value="-late">약 6초 뒤</option></select></div>
<div class="pair"><figure><b>공개판</b><img id="old" alt="공개 79 홈 화면"></figure><figure><strong>통합 시안</strong><img id="new" alt="4-10 시안 홈 화면"></figure></div>
<small>같은 예시 저장에서 캡처한 정지 화면입니다. 모아 있음, 귀환 대기 없음. 아래 수치 필터는 캡처와 별개입니다.</small></article>
<article><h2>위치 검사와 실제 자동 터치</h2><div class="row"><select id="width" aria-label="화면 폭"><option value="0">모든 화면</option><option>320</option><option>390</option><option>820</option></select><select id="n" aria-label="생활 규모"><option value="0">모든 규모</option><option>3</option><option>20</option><option>50</option></select><select id="moa" aria-label="모아"><option value="-1">모아 전체</option><option value="1">모아 있음</option><option value="0">모아 없음</option></select><select id="pending" aria-label="귀환"><option value="-1">귀환 전체</option><option value="1">귀환 대기</option><option value="0">대기 없음</option></select></div><div id="numbers"></div>
<small>중심은 최상단 화면 요소가 그 별에 속하는지 확인한 값입니다. 약 6초 뒤 별 하나당 중심과 주변 25지점을 검사했습니다. 시안의 후보 열림은 계산한 경로이며 선택 성공으로 세지 않았습니다. 마지막 행만 실제로 달이의 중심을 자동 터치한 결과입니다. 사람의 성공률은 아직 모릅니다.</small>
<details><summary>달이의 자리를 바꿔도 결과가 같을까?</summary><p>50마리의 첫 배치에서 공개판은 달이를 12번 중 한 번도 선택하지 못했습니다. 모아가 있고 귀환 대기가 없는 조건에서 수동 좌표를 지우면 공개판도 390·820px에서 달이를 골랐습니다. 320px에서는 다른 별이 선택됐습니다. 시안은 두 배치에서 모두 달이를 골랐습니다.</p><small>위 표는 최초 배치만 집계합니다. 특정 자리의 결과를 모든 별로 확대할 수 없습니다. 작은 화면에서는 4-10도 주변 지점의 절반이 후보 선택을 한 번 더 요구했습니다.</small></details></article></section>
<section id="plan" hidden><article><b>첫 개발 후보 · 승인 전</b><h2>한 별에게 돌아오는 길부터</h2>
<ol><li>기존 홈과 골드·선물·모험 수령 규칙을 유지한다. 여러 별이 겹칠 때만 얼굴과 별명으로 후보를 고른다.</li><li>귀환 소식과 엽서를 닫으면 원래 보던 별에게 돌아간다. 돌아온 별을 보고 싶을 때 직접 바꾼다.</li><li>같은 항로의 두 글을 한 번에 읽는다. 다음 별이나 조합 단서는 원할 때만 연다.</li></ol></article>
<article><strong>사람이 확인할 가설</strong><h2>같은 종도 서로 다르게 기억될까?</h2><p>이름과 자리를 가린 뒤 배운 놀이로 알아보는지 살핀다. 둘 다 같은 놀이를 배운 경우도 비교한다. 틀린 답을 정답으로 유도하지 않는다.</p><p>같은 종을 새로 얻거나 두 별을 합칠 때 다른 별의 경험이 잘못 옮겨지면 저장 기능 도입을 멈춘다.</p></article>
<article><h2>이번 범위에서 뺄 것</h2><p>육성 수 강제 제한, 자동 이사, 전원 일일 부탁, 자동 합치기, 새 보상과 가격 변경. 기존 모아와 성장 속도는 그대로 둔다.</p></article></section>
<section id="form" hidden><article><h2>진행자용 관찰 기록</h2><p>별 이름과 위치는 알려 주지 마세요. 두 화면은 별도 기기나 창에서 같은 조건으로 준비하세요. 이 파일은 게임을 실행하거나 실제 저장을 읽지 않습니다.</p>
<small>참여자 한 명당 기록 한 건입니다. 이름이나 연락처를 쓰지 마세요. 브라우저를 닫으면 입력이 사라집니다.</small>
<div class="row"><select id="order" aria-label="진행 순서"><option>공개판 먼저</option><option>시안 먼저</option></select><select id="size" aria-label="체험 규모"><option>20마리</option><option>50마리</option><option>3마리</option></select></div>
<label>환경과 준비 상태<input id="env" placeholder="기기, 모아 유무, 귀환 여부, 저장 조건 차이"></label>
<details><summary>시작 전 진행 메모</summary><p>홀수 참여자는 공개판, 짝수는 시안부터 시작합니다. 화면을 바꿀 때 시간을 초기화하세요. 같은 조건을 만들기 어렵다면 차이를 기록하고 직접 비교에서 제외하세요. 처음엔 자유롭게 머무르게 하세요. 질문에 답할 때는 일시 정지합니다.</p></details></article>
<article id="board"><div class="row"><span id="time" class="clock">00:00</span><strong id="cue">자유 관찰</strong></div><div class="row"><button id="start" class="cta">시작</button><button id="zero">시간 초기화</button></div></article>
<div id="sheets" class="stack"></div>
<article><label>두 체험을 마친 뒤 · 다시 열고 싶은 쪽과 이유<textarea id="why"></textarea></label><label>다음 방문 · 별 이름을 알려 주기 전 스스로 찾은 별과 행동<textarea id="later"></textarea></label>
<button class="cta" id="download">기록 내려받기 · JSON</button><small id="status" role="status"></small><button id="clear">입력 지우기</button></article></section>
<footer><small>자료는 파일 안에 들어 있습니다. 외부 전송과 자동 저장은 없습니다.</small></footer></main>
<script>
const data=@@data,images=@@images,q=id=>document.getElementById(id)
const tabs=['results','scope','test']
tabs.forEach((id,i)=>q(id).onclick=()=>{tabs.forEach(x=>q(x).setAttribute('aria-pressed',String(x===id)));['report','plan','form'].forEach((x,j)=>q(x).hidden=j!==i);scrollTo(0,0)})
function picture(){for(const [id,name] of [['old','public'],['new','home']])q(id).src='data:image/png;base64,'+images[q('scene').value+'-'+name+q('stage').value]}
q('stage').onchange=q('scene').onchange=picture;picture()
const filters=['width','n','moa','pending']
function draw(){
 const rows=data.filter(r=>filters.every(k=>+q(k).value===+(k==='width'||k==='n'?0:-1)||r[k]===+q(k).value))
 const metrics=[['초기 중심','earlyCenters',1],['6초 뒤 중심','centers',1],['한 별만 닿음','direct',25],['목표 포함 후보','choice',25],['다른 별만 닿음','wrong',25],['별에 안 닿음','empty',25],['달이 선택 확인','selected',0]]
 q('numbers').innerHTML='<table><tr><th>검사</th><th>공개 79</th><th>4-10</th></tr>'+metrics.map(([label,key,k])=>'<tr><td>'+label+'</td>'+['public','home'].map(v=>{const items=rows.filter(r=>r.version===v),sum=f=>items.reduce((s,x)=>s+f(x),0),a=sum(x=>k?x[key]:+(x.selected===3)),b=k?sum(x=>x.visible)*k:items.length;return '<td>'+a.toLocaleString('ko-KR')+' / '+b.toLocaleString('ko-KR')+'</td>'}).join('')+'</tr>').join('')+'</table>'
}
filters.forEach(id=>q(id).onchange=draw);draw()
const questions=['30초 · 무엇을 했고, 지금 끝났다고 느끼는 일은 무엇인가요?','수령 · 누구의 보상을 받았나요? 실제로 받은 범위와 비교해 기록','귀환 · 지금 어떤 별을 보고 있나요? 예상한 별과 달랐나요?','5분 · 화면을 가리고 다시 만나고 싶은 별과 기억나는 행동','다음에 만나고 싶은 다른 별이 있나요? 어떤 점이 궁금한가요?','관찰 · 찾기 실패, 도움, 잘못 누름, 스스로 멈춘 시점']
q('sheets').innerHTML=[1,2].map(i=>'<article><h2 id="round'+i+'"></h2>'+questions.map((x,j)=>'<label>'+x+'<textarea id="r'+i+'q'+j+'"></textarea></label>').join('')+'</article>').join('')
function order(){[1,2].forEach(i=>q('round'+i).textContent=i+'번째 · '+((i===1)!==Boolean(q('order').selectedIndex)?'공개판':'시안'))}
q('order').onchange=order;order()
let base=0,at=null
function advance(){let secs=Math.floor((base+(at===null?0:Date.now()-at))/1000);q('time').textContent=[Math.floor(secs/60),secs%60].map(n=>String(n).padStart(2,'0')).join(':');q('cue').textContent=secs>=300?'화면 가리고 회상':secs>=30?'30초 질문 · 다음 선택':'자유 관찰'}
q('start').onclick=()=>{if(at===null){at=Date.now();q('start').textContent='일시 정지'}else{base+=Date.now()-at;at=null;q('start').textContent='계속'}advance()}
q('zero').onclick=()=>{base=0;at=null;q('start').textContent='시작';advance()}
setInterval(advance,250)
q('download').onclick=()=>{
 const result={order:q('order').value,size:q('size').value,environment:q('env').value,rounds:[1,2].map(i=>({version:q('round'+i).textContent,answers:questions.map((x,j)=>[x,q('r'+i+'q'+j).value])})),reason:q('why').value,followup:q('later').value}
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(result,null,2)],{type:'application/json'}));a.download='stellar-411-'+Date.now()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1500);q('status').textContent='내려받은 파일을 확인한 뒤 입력을 지우세요.'
}
q('clear').onclick=()=>{if(!confirm('입력한 관찰 기록을 지울까요?'))return;document.querySelectorAll('textarea,input').forEach(e=>e.value='');q('zero').click();q('status').textContent='';q('order').selectedIndex=1-q('order').selectedIndex;order()}
</script></html>
