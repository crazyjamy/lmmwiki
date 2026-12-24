const fs=require('node:fs'),path=require('node:path')
const rows=['path,seconds,taps,pairStarts,types,repeats,dialogSeconds,focus,known,readTotal,spark']
for(const name of ['watch','play']){
 const log=require('./'+name+'.json')
 for(const r of log.snapshots.filter(s=>typeof s.target==='number')){
  const end=r.target
  const scenes=log.scenes.filter(a=>a[0]<end)
  const meets=scenes.filter((a,i)=>a[1].startsWith('pair ')&&!(scenes[i-1]?.[1]==='sheet'&&scenes[i-2]?.[1]===a[1])).map(a=>a[1])
  const types=new Set(meets).size
  let sheet=0
  scenes.forEach(([s,v],i)=>{if(v==='sheet')sheet+=(scenes[i+1]?.[0]??end)-s})
  rows.push([name,end,r.taps,meets.length,types,meets.length-types,sheet.toFixed(1),r.focus,r.known,r.read.reduce((a,b)=>a+b),r.spark].join(','))
 }
}
console.log(rows.join('\n'))
fs.writeFileSync(path.join(__dirname,'summary.csv'),rows.join('\n')+'\n')
