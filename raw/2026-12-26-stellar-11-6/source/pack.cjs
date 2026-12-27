// 공개 93을 읽기 전용으로 추출한다. 출력은 새 파일만 허용한다.
const fs=require('fs'),path=require('path'),cp=require('child_process')
const game=path.resolve(process.env.GAME||path.join(__dirname,'../../../../dustgame'))
const es=require(path.join(game,'node_modules/esbuild'))
const tmp=fs.mkdtempSync(path.join(require('os').tmpdir(),'sky116-')),base=path.join(tmp,'web')
const target=process.argv[2]||path.join(tmp,'sky.html')
const revision='897a7c49310eed6d0098ec14d476310579c6646e'
cp.execFileSync('tar',['-xf','-','-C',tmp],{input:cp.execFileSync('git',['-C',game,'archive',revision,'web'],{maxBuffer:64e6})})
const read=n=>fs.readFileSync(path.join(base,n),'utf8'),local=n=>fs.readFileSync(path.join(__dirname,n),'utf8')
const data=f=>'data:image/svg+xml;base64,'+Buffer.from(read(f)).toString('base64')
let html=read('index.html').replace(/<!-- web-analytics:start -->[\s\S]*?<!-- web-analytics:end -->/,'').replace(/<meta property="og:.*?>/g,'').replaceAll('favicon.svg?v=round-dust',data('favicon.svg')).replace(/<link rel="stylesheet" href="([^?"]+)[^"]*">/g,(_,f)=>'<style>'+read(f).replace(/@import[^;]*?googleapis[^\n]*?;\s*$/gm,'').replace(/\.\/(assets\/[\w-]+\.svg|favicon\.svg)(\?v=round-dust)?/g,(_,n)=>data(n))+'</style>').replace(/<script type="module" src="[^"]+"><\/script>/g,'').replace('별이 머무는 곳</title>','별이 머무는 곳 · 11-6 로컬 시안</title>').replace("const storage = sessionStorage.getItem('dustgame-practice-mode') === 'on' ? sessionStorage : localStorage;",'const storage=window.demo114;')
html=html.replace('<head>',`<head><meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:; media-src blob: data:"><script>
window.demo114=(()=>{const key='stellar.11.6.',mem=new Map();let store
try{store=window.localStorage;store.setItem(key+'test','1');store.removeItem(key+'test')}catch{store=null}
return {getItem:k=>store?store.getItem(key+k):mem.get(k)??null,setItem:(k,v)=>store?store.setItem(key+k,v):mem.set(k,v),removeItem:k=>store?store.removeItem(key+k):mem.delete(k),volatile:!store}})()
</script>`)
const notices=Object.fromEntries(fs.readdirSync(base+'/assets').filter(n=>n.endsWith('.txt')).map(n=>['assets/'+n,read('assets/'+n)]))
let js=read('dust.mjs').replace('return previewEnabled?sessionStorage:localStorage;','return window.demo114;').replace(/const practiceAllowed=.*?;/,'const practiceAllowed=false;').replace('previewEnabled||!!readLocal(KEY)','true').replace(/const dev=previewEnabled\?await import\(.*?null;/,'const dev=null;')
js=js.replace('function welcomeNewStar({dust,isNew,mode}){',local('place116.js')+'\n'+local('friends115.js')+'\n'+local('welcome114.js')+'\nfunction welcomeNewStar({dust,isNew,mode}){')
.replace(/  `<div class="star-greeting">[\s\S]*?(?=  <button class="button primary full" id="welcome")/, '  greeting114(dust,isNew,mode)+`\n')
.replace("   $('#welcome').onclick=()=>{","   animate114(dust);\n   $('#welcome').onclick=()=>{")
.replace('${hero}${found&&!star?', '${hero}${star&&(resident||star.stored)?teach114(star):\'\'}${found&&!star?')
.replace("$('.modal-card').classList.add('star-detail','star-profile-dialog');","$('.modal-card').classList.add('star-detail','star-profile-dialog'); if(star)wire114(star);")

.replace(' const writing=save();\n render();\n welcomeNewStar(result);',' prepare114();\n const writing=save();\n render();\n welcomeNewStar(result);')
js=js.replace("${dust.stored?'<p>은하계가 가득 차서 보관함에서 쉬고 있어요.</p>':''}", "${dust.stored?'<p class=\"note114\" id=\"reply114\">보관함에서 쉬는 동안 골드 생산은 멈춰요.</p><button class=\"button secondary full fast114\" id=\"send114\">제자리에서 인사 보내기</button>':''}${preparing?'<button class=\"text-button fast114\" id=\"fast114\">은하계로 돌아가기</button>':''}")
.replace('let userPrefs=loadPreferences','prepare114();let userPrefs=loadPreferences')
js=js.replace('syncCollection(state);syncRoomMemory(state);','if(state.meet115)state.meet115=pairs115(state);syncCollection(state);syncRoomMemory(state);')
js=js.replace("state=migrateCats(gameStorage().getItem('meow-mix-v2'));}catch{state=createState();}", "state=starter116();}catch{state=createState();}")
js=js.replace("${furnitureUpgradeRow(crafted?f.art:f.id,lv,price,upgradeAttr)}", "${furnitureUpgradeRow(crafted?f.art:f.id,lv,price,upgradeAttr)}${crafted?'':invitation116(f.id)}")
const entry=['dust','room-growth','notebook-scroll','card-feedback'].map(n=>'import "./'+n+'.mjs"').join('\n')
es.build({stdin:{contents:entry,resolveDir:base},bundle:true,write:false,format:'esm',minify:true,plugins:[{name:'preview',setup(build){
build.onResolve({filter:/\.mjs\?/},arg=>({path:require('path').resolve(arg.resolveDir,arg.path.split('?')[0])}))
build.onLoad({filter:/\/dust\.mjs$/},()=>({contents:js,resolveDir:base}))
build.onLoad({filter:/\/first-play-analytics\.mjs$/},()=>({contents:'export function trackFirstPlay(){}'}))
build.onLoad({filter:/\/licenses\.mjs$/},()=>({contents:read('licenses.mjs').replace('await fetch(block.dataset.notice)','new Response('+JSON.stringify(notices)+'[block.dataset.notice])'),resolveDir:base}))
}}]}).then(o=>{html=html.replace('</head>',()=>'<style>'+local('friends115.css')+local('welcome114.css').replace('STARS114',data('assets/galaxy-stars.svg'))+'</style></head>').replace('</body>',()=>'<script type="module">'+o.outputFiles[0].text.replace(/<\/script/ig,'<\\/script')+'</script></body>');fs.writeFileSync(target,html,{flag:'wx'});console.log(target)})
.finally(()=>fs.rmSync(base,{recursive:true,force:true}))
