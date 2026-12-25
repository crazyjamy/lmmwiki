main{padding:12px 16px 15px}
#field{display:grid;justify-items:center;align-content:center;gap:8px;min-height:155px}
#hero{width:min(47vw,23dvh);border:none;background:radial-gradient(closest-side,#f0d6ff3b,transparent);padding:0;flex:none}
#hero svg{width:100%;display:block}
#status,#id{color:var(--mint);font-size:13px}
#dock{text-align:left;padding:16px;background:linear-gradient(145deg,#202f4bea,#11192ff2)}
#dock h1{color:var(--gold);font-size:20px}
#dock p{margin:8px 0 12px;line-height:1.6}
#dock button,#panel button,#back{width:100%;margin-top:6px}
#dock .main,#panel .main{background:var(--gold);font-weight:bold;color:#272032}
#dock small{display:block;margin-top:7px}
#foot{display:flex;gap:6px;margin-top:8px}
#foot button{font-size:13px;background:#182440}
#sheet{max-height:91dvh;overflow:auto}
#panel p{text-align:left;line-height:1.7;margin:10px 0}
#panel small{display:block}
#panel strong{color:var(--gold)}
#panel .paper{background:#f9e8cc;color:#34283e;border-radius:16px;text-align:left;padding:15px;margin:10px 0;border-top:4px dashed #d9ac82}
#panel .paper p,#panel .paper small{color:inherit}
#panel .paper small{text-align:right}
#panel .paper svg{width:60px;float:right}
#panel .paper b{font-size:16px}
#tabs{display:flex;gap:6px;margin:10px 0}
#tabs button{padding:6px 1px}
@media(max-height:680px){main{padding:4px 10px 7px}#hero{width:100px}#field{gap:2px;min-height:150px}#dock{padding:10px 13px}#dock h1{font-size:17px}#dock p{margin:3px 0;font-size:13px}#foot{margin-top:5px}}
#foot #sky{display:block}#dock .voice{color:var(--mint);font-size:13px;margin:9px 0 1px}
</style>
<main><header><b>루미의 귀환 수첩</b><button id="settings">체험 설정　☰</button></header>
<small id="timeLabel"></small>
<div id="field"><span id="id"></span><button id="hero" aria-label="별에게 인사하기"></button><div id="status" role="status"></div></div>
<section id="dock"></section>
<div id="foot"><button id="album">모험 엽서</button><button id="history">귀환 기록</button><button id="sky">별자리</button></div></main>
<dialog id="sheet"><div id="panel"></div><button class="plain" id="back">돌아가기</button></dialog><script>
