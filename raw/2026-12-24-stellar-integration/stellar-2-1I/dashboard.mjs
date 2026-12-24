import {readFileSync,writeFileSync} from 'node:fs'
const s=JSON.parse(readFileSync('results.json'))
const art=JSON.parse(readFileSync('../stellar-2-1E/stellar-2-1E.html','utf8').match(/const stars=(\[.*?\]),\$=/)[1])
writeFileSync('stellar-2-1I.html',`<!doctype html><html lang=ko><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>별이 머무는 곳 · 2-1I 성장 비교</title>
<style>
*{box-sizing:border-box}body{background:radial-gradient(ellipse at top,#27274c,#101326 60%);color:#f8f5ff;font:15px/1.6 system-ui,sans-serif;letter-spacing:-.025em;word-break:keep-all;margin:0}main{width:min(940px,94%);margin:35px auto 80px}header{display:flex;align-items:center;justify-content:space-between;margin-bottom:20px}header aside{display:flex}aside span{width:75px;display:block;filter:drop-shadow(0 2px 12px #c5beff3b)}aside span:nth-child(2){margin-top:24px}h1,h2,p{margin:4px 0 12px}h1{font-size:32px;letter-spacing:-.06em}h2{font-size:19px}p,summary{color:#c6c8e3}small{letter-spacing:.06em;color:#c4bcec}section,details{padding:22px;background:#1d203c;border:1px solid #ffffff1a;border-radius:22px;margin:14px 0}label{display:grid;gap:6px;color:#cfcee8;font-size:13px}select,button{min-width:0;width:100%;font:inherit;font-size:14px;color:#fcfbff;background:#2d3153;border:1px solid #ffffff24;border-radius:12px;padding:10px;min-height:44px;cursor:pointer}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}b{color:#ffdfaa}strong{font-size:26px}#sum{padding:13px 0;border-bottom:1px solid #ffffff21;margin:18px 0}#sum div{font-size:12px;color:#cbcde2}#sum strong{display:block;color:white}.bar{display:grid;grid-template-columns:105px 1fr 55px;align-items:center;gap:8px;margin:12px 0;font-size:14px}.track{height:17px;border-radius:5px;background:#10142c;overflow:hidden}.bar i{display:block;height:100%;background:#a49ddd;border-radius:5px}.active i{background:linear-gradient(90deg,#ffbd99,#ffe4a9)}.active{color:#ffe0a0}.bar strong{font-size:15px;text-align:right}#hint{margin-top:17px;color:#c6e6ef;font-size:14px}summary{cursor:pointer}table{border-collapse:collapse;width:100%;font-size:14px}td,th{padding:10px 3px;border-bottom:1px solid #ffffff15;text-align:left}th{color:#f2d59d}button.on{background:#c7c2ef;color:#202141}#models{display:flex;gap:6px;margin-top:12px}.muted{font-size:13px;color:#afafd0}option{background:#262a46}select:focus-visible,button:focus-visible{outline:2px solid #ffdda1}
@media(max-width:690px){main{margin-top:20px}.grid{grid-template-columns:1fr 1fr}section,details{padding:14px}header aside{display:none}h1{font-size:25px}.bar{grid-template-columns:87px 1fr 46px;font-size:13px}.bar strong{font-size:14px}#models{flex-wrap:wrap}#models button{width:48%}#sum strong{font-size:21px}table{font-size:12px}}
</style>
<main><header><div><small>별이 머무는 곳　 /　 02–01I　·　기획 검토</small><h1>같은 별과 보내는 일 년</h1><p>며칠 쉬었다 돌아와도, 세 마리만 키워도 괜찮을까?</p></div><aside>${art.map(a=>a.art).join('')}</aside></header>
<section><h2>접속 간격과 은하계 성장</h2><div class="grid"><label>생활하는 별<select id=n><option value=3>3마리</option><option value=6>6마리</option></select></label><label>방문 방식<select id=pattern></select></label><label>비교 시점<select id=day></select></label><label>모아 보너스<select id=moa><option value=0>없음</option><option value=1>처음부터 적용</option></select></label></div>
<div id=models></div><div id=sum class=grid></div><div id=bars></div><div id=hint></div></section>
<section><h2>기존 은하계의 첫 30분</h2><p>Lv.100에서 이미 많은 별을 키운 경우입니다. 화면에 몇 마리를 보여 줄지와 생산 기준을 분리해야 합니다.</p><table><thead><tr><th>생활 수</th><th>기존 골드</th><th>공통 첫 묶음</th><th>증감률</th></tr></thead><tbody id=old></tbody></table><p class=muted>공개 코드의 종 순서로 XP 10을 채운 예시. 설치물 없음. 다음 공통 묶음은 810골드입니다.</p></section>
<section><h2>무파견으로는 막히는 곳</h2><p>50종 발견 · Lv.100 · 관측소 완주 없음 · 엽서와 탐험 귀환 이력 없음</p><table id=locked></table><p>제작 3종도 재료만 구매하면 도안 조건이 남습니다. 작은 돌의자 지정 탐험 200회 모의 실험 중 192회는 세 번째 귀환에 첫 제작이 가능했습니다.</p></section>
<details><summary>합성 저장 및 규칙 검사 16건 보기</summary><table id=tests></table></details>
<details><summary>계산 범위와 한계</summary><p>시작 60골드, 첫 방문 5분, 이후 30분 묶음. Lv.3 솔라 기준 골드와 1-2H의 조정 가격을 사용합니다. 표의 개체비례는 같은 솔라 생산량에 마릿수를 곱한 대조군입니다. 모아는 영입 비용 없이 첫 수령의 25%를 추가하는 민감도 비교입니다. 실제 게임의 수입과 다릅니다.</p><p>시간을 1일씩 진행하며 주 2일은 매주 첫 두 날에 방문합니다. 도착한 방문에서 허용되는 만큼 레벨 비용을 지출합니다. ‘경과일 단건’만 한 방문에 한 단계입니다. 모형은 미접속 중 구매나 이야기 열람을 만들지 않습니다. 반짝이, 강화, 설치물, 여행 수익은 상단 차트에서 제외합니다.</p><p>2026-12-24 · 공개 코드 2871908 · 차기 검토안. 실제 이용자 저장과 연결하지 않습니다.</p></details></main>
<script>
const data=${JSON.stringify(s)},$=id=>document.getElementById(id),uniq=k=>[...new Set(data.rows.map(a=>a[k]))],models=uniq('model'),patterns=uniq('pattern')
let chosen=4
function opts(id,v){$(id).innerHTML=uniq(id).map(t=>'<option>'+t+'</option>').join('');$(id).value=v}
opts('pattern','주 2일');opts('day','365')
const num=x=>x.toLocaleString('ko-KR')
function draw(){
 const rows=data.rows.filter(a=>a.n==$('n').value&&a.day==$('day').value&&a.moa==$('moa').value)
 const f=(model,pattern)=>rows.find(a=>a.model===model&&a.pattern===pattern)
 const pat=$('pattern').value,m=models[chosen],x=f(m,pat)
 $('models').innerHTML=models.map((v,i)=>'<button aria-pressed="'+(i===chosen)+'" class="'+(i===chosen?'on':'')+'">'+v+'</button>').join('')
 Array.from($('models').children).forEach((b,i)=>b.onclick=()=>{chosen=i;draw();$('models').children[i].focus({preventScroll:true})})
 $('sum').innerHTML=[['은하계','Lv.'+x.level],['골드 잔액',num(x.gold)],['미수령 원금',num(x.pending)],['한 번에 오른 최대 단계',x.maxStep]].map(([k,v])=>'<div>'+k+'<strong>'+v+'</strong></div>').join('')
 $('bars').innerHTML=patterns.map(z=>{let l=f(m,z).level;return '<div class="bar '+(z===pat?'active':'')+'"><span>'+z+'</span><div class="track"><i style="width:'+l+'%"></i></div><strong>Lv.'+l+'</strong></div>'}).join('')
 $('hint').textContent=['같은 기준 단가에 인원수를 곱합니다.','방문한 날의 첫 묶음은 12배, 다음 두 묶음은 3배, 이후 2배입니다.','미수령 7일분까지 보관합니다.','미수령 30일분까지 보관합니다.','경과일마다 한 묶음을 보관합니다. 같은 날 여러 번 받아도 늘지 않습니다.','경과일분은 모두 남지만 한 번 방문할 때 한 단계만 올립니다.'][chosen]+' 선택한 조건에서 V 구간 대비 '+(x.level-f(models[1],pat).level)+'레벨입니다.'
}
document.querySelectorAll('select').forEach(e=>e.onchange=draw)
function table(id,a){$(id).innerHTML=a.map(r=>'<tr>'+r.map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('')}
table('old',data.existing.map(a=>[a.n+'마리',num(a.legacy),num(a.common),((a.common/a.legacy-1)*100).toFixed(1)+'%']))
table('locked',data.blocks);table('tests',data.report);draw()
</script></html>`)
