main{padding:12px 17px 15px}
#field{min-height:190px;margin:8px 0 16px}
#field .actor{width:min(32%,15dvh,132px);max-height:none}
#field .actor b{top:89%;font-size:13px}
.actor svg{display:block;width:100%;filter:drop-shadow(0 0 6px #ecd0ff44)}
#timebar{display:flex;gap:6px;align-items:center}
#timebar button,#timebar span{flex:1;font-size:13px}
#timebar button{background:#242f4d80}
#stamp{color:var(--mint)}
#status{color:var(--mint);min-height:24px;font-size:13px;margin:5px 0}
#dock{text-align:left;padding:14px;background:linear-gradient(140deg,#202e49f5,#10192ff7)}
#dock h1{color:var(--gold);font-size:19px}
#lead{display:flex;gap:10px;align-items:center}
#lead svg{width:52px;flex:none}
#lead small{color:#c7d1f6}
#dock p{min-height:46px;margin:6px 0 10px}
#dock .row button:first-child{flex:1.45}
#tray{display:flex;gap:6px;margin-top:9px}
#tray button{background:#18243e;font-size:13px}
#tray button:disabled{color:#97a4bb}
#panel button,#back{width:100%;margin-top:7px}
#panel strong{color:var(--gold)}
#panel p{text-align:left;margin:12px 0}
#panel small{display:block;line-height:1.6;margin:4px}
#panel .main{background:var(--gold);color:#232030;font-weight:600}
#panel button:disabled{opacity:.65}
#sheet{max-height:90dvh;overflow:auto}
#panel .paper{border-radius:15px;background:#f5e6c8;color:#312944;padding:15px}
#panel .map svg{width:112px;display:block;margin:auto;color:var(--gold)}
@media(max-height:700px){main{padding:3px 10px}#field{min-height:154px;margin:0 0 12px}#field .actor{width:72px}#status{margin:2px 0;font-size:12px}#dock{padding:9px 12px}#dock h1{font-size:17px}#dock p{margin:3px 0;font-size:13px;min-height:42px}#lead svg{width:38px}#tray{margin:5px 0}#tray button{font-size:12px}#timebar button{font-size:12px}}
</style><main>
<header><b id="money"></b><button id="config">체험 설정　☰</button></header>
<div id="timebar"><span id="stamp"></span><button id="half">30초 뒤</button><button id="five">5분 뒤</button></div>
<div id="field"></div><div id="status" role="status"></div>
<section id="dock"><div id="lead"></div><p id="detail"></p><div class="row"><button id="do"></button><button id="choose">목표 고르기</button></div></section>
<div id="tray"><button id="return"></button><button id="thanks"></button><button id="long">나리 임무</button></div>
</main><dialog id="sheet"><div id="panel"></div><button id="back" class="plain">돌아가기</button></dialog><script>
