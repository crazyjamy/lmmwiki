const fs=require('node:fs')
const [header,...rows]=fs.readFileSync('touch.csv','utf8').trim().split('\n').map(line=>line.split(','))
if(rows.length!==72)throw Error('72 rows expected')
const data=rows.map(r=>Object.fromEntries(header.map((k,i)=>[k,k==='version'?r[i]:Number(r[i])])))
const images={}
for(const w of [320,390])for(const tag of ['public','home'])for(const stamp of ['','-late']){
const id=w+'-'+tag+stamp
images[id]=fs.readFileSync(id+'.png').toString('base64')
}
fs.writeFileSync('review-4-11.html',fs.readFileSync('review.tpl','utf8').replace('@@data',JSON.stringify(data)).replace('@@images',JSON.stringify(images)))
for(const n of [0,3,20,50])for(const w of [0,320,390,820])for(const v of ['public','home']){
 if(w&&n!==50)continue
 const list=data.filter(x=>(!n||x.n===n)&&(!w||x.width===w)&&x.version===v)
 const sum=k=>list.reduce((a,b)=>a+b[k],0)
 console.log(n,w,v,...['visible','earlyCenters','centers','direct','choice','wrong','empty','crowded'].map(sum),'target',list.filter(x=>x.selected===3).length,'extra',list.filter(x=>x.taps===2).length)
}
