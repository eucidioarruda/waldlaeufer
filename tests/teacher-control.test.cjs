const {test}=require('node:test');
const assert=require('node:assert/strict');
const {TeacherControl}=require('../teacher-control.js');
const reply=paused=>({ok:true,json:async()=>({paused,nightLocked:false,serverTime:1000,allowedUntil:10000000})});
test('initial check blocks play, then central pause and resume preserve the same run',async()=>{
 let paused=false,time=100;const gate=new TeacherControl({now:()=>time,fetcher:async()=>reply(paused)});
 const run={score:90,lives:4,distance:250,turbo:3,elapsed:12};
 const tick=()=>{if(!gate.blocked){run.distance+=10;run.elapsed++;run.turbo--;}};
 assert.equal(gate.blocked,true);await gate.refresh();tick();paused=true;await gate.refresh();
 const snapshot=structuredClone(run);for(let n=0;n<50;n++)tick();assert.deepEqual(run,snapshot);
 paused=false;await gate.refresh();tick();assert.equal(run.distance,snapshot.distance+10);assert.equal(run.lives,4);
});
test('connection loss, stale status and invalid data freeze play; a fresh reply recovers',async()=>{
 let time=100,data=reply(false);const gate=new TeacherControl({now:()=>time,fetcher:async()=>{if(data instanceof Error)throw data;return data;}});
 await gate.refresh();assert.equal(gate.blocked,false);time+=8001;assert.equal(gate.blocked,true);
 await gate.refresh();assert.equal(gate.blocked,false);data=Error('offline');await gate.refresh();assert.equal(gate.blocked,true);
 data={ok:true,json:async()=>({paused:'false'})};await gate.refresh();assert.equal(gate.blocked,true);
 data=reply(false);await gate.refresh();assert.equal(gate.blocked,false);
});
test('overlapping refreshes perform only one request',async()=>{
 let complete,calls=0;const gate=new TeacherControl({fetcher:()=>{calls++;return new Promise(resolve=>complete=resolve);}});
 const a=gate.refresh(),b=gate.refresh();assert.equal(calls,1);complete(reply(true));await Promise.all([a,b]);assert.equal(gate.paused,true);
});
test('game integrates the pause gate with updates, jumping, starting and the animation clock',()=>{
 const fs=require('node:fs');const source=fs.readFileSync(require('node:path').join(__dirname,'../index.html'),'utf8');
 assert.match(source,/function startGame\(\)\s*\{\s*if \(teacherControl.blocked\) return;/);
 assert.match(source,/function performJump\(\)\s*\{\s*if \(teacherControl.blocked\) return;/);
 assert.match(source,/if \(!teacherControl.blocked\) update\(dt\)/);
 assert.match(source,/game.lastTime = timestamp/);
});
