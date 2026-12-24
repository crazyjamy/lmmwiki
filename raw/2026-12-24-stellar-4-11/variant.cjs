const fs=require('fs')
const base=fs.readFileSync('compare.cjs','utf8')
fs.writeFileSync('layout-test.cjs',base.replace('process.env.PROBE?[50]:[3,20,50]','[50]').replace('process.env.PROBE?[true]:[true,false]','[true]').replace('process.env.PROBE?[false]:[false,true]','[false]').replace('const a=M.fresh(n,moa,pending)','const a=M.fresh(n,moa,pending);a.s.roomPositions.dust={}').replaceAll("path:w+'-'","path:'auto-'+w+'-'").replace("'touch.csv'","'auto.csv'"))
require('./layout-test.cjs')
