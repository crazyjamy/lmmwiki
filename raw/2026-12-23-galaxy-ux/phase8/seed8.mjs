import {createState} from './web/dust-engine.mjs'
import {readGalaxyStory} from './web/galaxy-stories.mjs'
import {defaultPreferences,PREFS_KEY} from './web/player-settings.mjs'
import {ROOMS} from './web/rooms.mjs'
const lv=Number(process.argv[2]),s=createState()
s.roomLevel=lv;s.gold=0;s.sparkles=ROOMS[lv]?.cost||0
for(let i=1;i<lv;i++)readGalaxyStory(s,i)
console.log(JSON.stringify({'tiny-dust-club-v1':JSON.stringify(s),[PREFS_KEY]:JSON.stringify({...defaultPreferences(true),language:process.argv[3],introSeen:true})}))
