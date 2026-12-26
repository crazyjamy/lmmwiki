main{padding:12px 18px 18px}
#middle{flex:1;display:grid;align-content:center;justify-items:center}
#portrait{width:clamp(100px,23dvh,205px);padding:0;border:0;background:radial-gradient(closest-side,#ffdb9138,transparent)}
#portrait svg{display:block;width:100%}
#portrait:disabled{animation:glimmer .7s infinite alternate}
@keyframes glimmer{to{opacity:.4;transform:scale(.77)}}
@media(prefers-reduced-motion:reduce){#portrait:disabled{animation:none}}
#note{margin:0 0 9px;color:var(--mint);font-size:13px}
#meter{display:flex;gap:3px;margin:6px 0}
#meter i{height:5px;background:#ffffff26;flex:1;border-radius:5px}
#meter i.on{background:#ffda91;box-shadow:0 0 6px #ffca6990}
#meter i:nth-child(10n){margin-right:3px}
#dock{text-align:left;padding:16px}
#dock strong,h2{color:var(--gold)}
#dock p{min-height:45px;margin:7px 0 12px}
#dock .row button:first-child{background:#233451;color:#edf6ff;font-weight:500}
#dock #clue,#start{background:var(--gold);color:#282236;font-weight:700}
button:disabled:not(#portrait){opacity:.52}
dialog button{width:100%;margin-top:6px}
select{background:#243450;border:1px solid #506787;border-radius:12px;font:inherit;padding:8px;color:white;min-height:44px;width:100%}
label{display:block;text-align:left;font-size:13px;color:var(--dim);margin:9px 0}
#forecast{font-variant-numeric:tabular-nums;color:var(--mint)}
#options{color:var(--dim);font-size:13px}
#info{font-size:13px}
@media(max-height:680px){main{padding:3px 12px 6px}#dock{padding:10px}#portrait{width:105px}#dock p{margin:4px 0}h1{font-size:19px}#meter{margin:0 0 4px}}
</style><main>
<header><b id="score"></b><button id="options">체험 설정　☰</button></header>
<div id="meter" aria-hidden="true"></div>
<small id="space"></small>
<div id="middle"><small id="where"></small><button id="portrait" aria-label="별에게 인사하기"></button>
<h1 id="news" aria-live="polite"></h1><p id="note"></p></div>
<button id="trip" hidden style="flex:none;margin-bottom:5px;color:var(--mint)"></button><section id="dock"><strong id="goal"></strong><p id="hint"></p>
<div class="row"><button id="free">무료로 만나기</button><button id="clue">단서 살펴보기</button></div></section>
<footer><button id="info" class="plain"></button></footer>
</main><dialog id="sheet"><div id="panel"></div><button id="closeSheet" class="plain">돌아가기</button></dialog><script>
