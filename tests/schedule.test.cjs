const {test}=require('node:test');const assert=require('node:assert/strict');
test('German evening cutoff holds at 19:00 in winter, summer and both clock-change days',async()=>{
 const {eveningSchedule}=await import('../schedule.mjs');
 for(const [day,hour]of [['2026-12-05',18],['2026-06-05',17],['2026-03-29',17],['2026-10-25',18]]){
 const deadline=Date.parse(day+'T'+hour+':00:00Z');
 assert.equal(eveningSchedule(deadline-1).nightLocked,false);assert.equal(eveningSchedule(deadline).nightLocked,true);
 assert.equal(eveningSchedule(deadline-18*3600000).allowedUntil,deadline);
 }
 assert.equal(eveningSchedule(Date.parse('2026-12-05T23:00:00Z')).nightLocked,false);
});
test('deadline also blocks an already open run without another server reply',async()=>{
 const {TeacherControl}=require('../teacher-control.js');let time=100;
 const gate=new TeacherControl({now:()=>time,fetcher:async()=>({ok:true,json:async()=>({paused:false,nightLocked:false,serverTime:1000,allowedUntil:2000})})});
 await gate.refresh();assert.equal(gate.blocked,false);time=1100;assert.equal(gate.blocked,true);assert.equal(gate.evening,true);
});
