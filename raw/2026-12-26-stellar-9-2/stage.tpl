main{width:min(100vw,460px);height:min(100dvh,950px);background:linear-gradient(#080e20a8,transparent 35%,#070d20c9),SKY center/cover;display:flex;flex-direction:column;padding:10px 16px max(10px,env(safe-area-inset-bottom));text-align:center}
header,nav,.line,.row{display:flex;align-items:center;justify-content:space-between;gap:7px}
button{font:inherit;font-weight:600;min-height:44px;color:inherit;border:1px solid #c5dcff33;background:#18223be8;border-radius:16px;padding:9px 12px;cursor:pointer;touch-action:manipulation}
button:active{transform:scale(.97)}button:disabled{opacity:.75}
.primary,.on{background:#ffe1a3;color:#352713}b,h2,.gold{color:var(--gold)}
h1,h2,p{margin:6px 0}h1{font:600 24px/1.4 Georgia,serif}h2{font-size:19px}
small{display:block;color:#cdd9ed;font-size:13px}header button,.bare{border:0;background:none;padding:5px 8px}
section{flex:1;overflow:auto;min-height:0;padding:9px 0;scrollbar-width:thin}
.home{display:flex;flex-direction:column;justify-content:space-evenly;gap:8px}
.sky{display:flex;justify-content:center;align-items:center;min-height:145px;flex:1;max-height:380px}
.star{background:none;border:none;padding:0;width:44%;touch-action:none;user-select:none}
.star.chosen{width:62%;max-width:235px}
.star span{display:inline-block;border-radius:24px;background:#101a32bc;padding:5px 13px;font-size:14px}
.chosen span{color:var(--gold);outline:1px solid #ffdb9d88}
svg{display:block;width:100%;pointer-events:none}
.star svg{filter:drop-shadow(0 0 18px #ffdd9650);height:clamp(110px,26dvh,238px)}
.star:not(.chosen) svg{height:clamp(80px,17dvh,144px)}
@media(prefers-reduced-motion:no-preference){.star svg{animation:float 5s ease-in-out infinite}.star:nth-child(2) svg{animation-delay:-2s}@keyframes float{50%{translate:0 -8px}}}
.panel,.sheet{background:#0e1932eb;border:1px solid #b9d5ff36;padding:15px;border-radius:24px;box-shadow:0 9px 36px #0002}
.line{margin-top:11px}.line button,nav button{flex:1}
nav{border-top:1px solid #ffffff30;padding-top:9px}nav button{padding:8px 1px;font-size:14px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:9px;margin-top:12px}
.grid button{min-width:0}.grid svg,.row svg{width:66px;margin:auto}.row{width:100%;margin:8px 0;text-align:left}.row div{flex:1}.row svg{margin:0}
.sheet{margin:auto 0;max-height:100%;overflow:auto}.portrait{width:min(48%,22dvh);margin:auto}
.full{width:100%;margin-top:10px}.book{text-align:left}.book .panel{position:sticky;top:0;background:#111e39;z-index:2}
.mark{outline:2px solid var(--gold)}.dim{opacity:.38;filter:grayscale(1)}
@media(max-height:660px){.panel,.sheet{padding:10px}section{padding:4px 0}.home{justify-content:flex-start}h1{font-size:20px}main{padding-top:3px}.sky{min-height:130px}.star svg{height:112px}}
.copies{display:flex;gap:6px;overflow:auto}.copies button{flex:none;font-size:14px} .book .panel{max-height:52%;overflow:auto} .arrival{width:100%;display:flex;align-items:center;gap:8px;text-align:left;background:#1a2540;padding:8px}.arrival svg{width:49px}.arrival strong{margin-left:auto;background:var(--gold);color:#352713;padding:12px;border-radius:14px}.arrival small{font-size:12px}summary{padding:12px;color:var(--mint);cursor:pointer}details p{text-align:left} @media(max-height:660px){.arrival svg{width:34px}.arrival{gap:4px;padding:4px}.arrival strong{padding:10px}.home .panel p{font-size:14px}} .panel[aria-live] small:empty{min-height:19.5px}</style><main><header></header><section></section><nav></nav><small id="warn"></small></main><script>
