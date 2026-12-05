export function eveningSchedule(now=Date.now()){
 const zone='Europe/Berlin';
 const parts=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',hourCycle:'h23'}).formatToParts(new Date(now)).map(p=>[p.type,p.value]));
 const utc19=Date.UTC(Number(parts.year),Number(parts.month)-1,Number(parts.day),19);
 const berlinHour=Number(new Intl.DateTimeFormat('en-GB',{timeZone:zone,hour:'2-digit',hourCycle:'h23'}).format(new Date(utc19)));
 const allowedUntil=utc19-(berlinHour-19)*3600000;
 return {nightLocked:now>=allowedUntil,allowedUntil,serverTime:now,timeZone:zone};
}
