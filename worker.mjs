import {eveningSchedule} from './schedule.mjs';
export default {async fetch(request){
 const headers={'Content-Type':'application/json','Cache-Control':'no-store','Access-Control-Allow-Origin':'*','X-Content-Type-Options':'nosniff'};
 if(new URL(request.url).pathname!=='/api/status'||request.method!=='GET')return new Response('{"error":"Not found"}',{status:404,headers});
 try{
 const r=await fetch('https://baue-dein-dorf.baue-dein-dorf.workers.dev/api/fox/config',{signal:AbortSignal.timeout(3500),cache:'no-store'});
 if(!r.ok)throw Error('control unavailable');const value=await r.json();if(typeof value.paused!=='boolean')throw Error('invalid control');
 return new Response(JSON.stringify({...value,...eveningSchedule()}),{headers});
 }catch{return new Response('{"error":"Lehrkraft-Verbindung nicht verfügbar"}',{status:503,headers});}
}};
