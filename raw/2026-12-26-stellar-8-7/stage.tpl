#field{display:grid;place-items:center;align-content:center;min-height:110px}
#hero{width:min(47vw,22dvh);background:radial-gradient(closest-side,#dfbdff44,transparent);border:none;padding:0}
#hero svg{display:block;width:100%}
#voice,strong{color:var(--mint)}
#voice{font-size:13px}
#dock{background:linear-gradient(135deg,#243456ef,#111931f2);font-size:14px}
table{width:100%;border-collapse:collapse;font-variant-numeric:tabular-nums}
th,td{width:29%;padding:4px 0;text-align:right}
th:first-child{width:42%;text-align:left;color:var(--dim);font-weight:400}
thead{color:var(--gold);border-bottom:1px solid #fff2}
tr.diff{color:var(--mint)}
#foot{margin-top:10px}
#sheet{max-height:91dvh;overflow:auto;font-size:14px}
#sheet p{text-align:left}
#panel section{display:grid;gap:6px;grid-template-columns:1fr 1fr;margin:6px 0 14px}
#back{width:100%;color:var(--gold);margin-top:10px}
#range{padding:0;height:38px}
#stamp{margin-bottom:6px;color:var(--gold)}
details{text-align:left;padding:9px 0;border-bottom:1px solid #fff2}
summary{cursor:pointer;color:var(--gold)}
@media(max-height:710px){main{padding:3px 11px 7px}#hero{width:14dvh}#dock{padding:5px 12px}th,td{padding:1px 0}#range{height:29px}#foot{margin-top:6px}}
</style>
<main><header><b>서른 밤의 은하계</b><button id="settings">비교 설정　☰</button></header>
<small id="condition"></small>
<div id="field"><b id="name"></b><button id="hero" aria-label="인사하기"></button><span id="voice" role="status"></span></div>
<div id="stamp"></div>
<div class="row" id="jump"><button data-day="1">첫날</button><button data-day="7">일주일</button><button data-day="30">한 달</button></div>
<input id="range" type="range" min="1" max="30" value="7" aria-label="비교할 날짜">
<section id="dock"></section>
<div class="row" id="foot"><button id="journal">하루씩 보기</button><button id="more">누적 기록</button><button id="info">계산 기준</button></div></main>
<dialog id="sheet"><div id="panel"></div><button id="back">돌아가기</button></dialog><script>
