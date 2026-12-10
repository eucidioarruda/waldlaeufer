(function(root){
  'use strict';
  const choices=Object.freeze([
    {id:'fox',name:'Fuchs',emoji:'🦊'},
    {id:'penguin',name:'Pinguin',emoji:'🐧'},
    {id:'bear',name:'Bär',emoji:'🐻'},
    {id:'raven',name:'Rabe',emoji:'🐦‍⬛'},
    {id:'dragon',name:'Drache',emoji:'🐉'}
  ].map(Object.freeze));
  const preferenceKey='waldlaeufer_runner_character_v1';
  function valid(id){return choices.some(c=>c.id===id)?id:'fox';}
  function choice(id){return choices.find(c=>c.id===valid(id));}
  function readPreference(storage){try{return valid(storage.getItem(preferenceKey));}catch{return 'fox';}}
  function savePreference(storage,id){try{storage.setItem(preferenceKey,valid(id));}catch{}}
  function foxShape(ctx,fox){
        // Buschiger Schwanz
        const tailWag = Math.sin(fox.runCycle * 0.9) * 0.28;
        ctx.save();
        ctx.translate(-18, 2);
        ctx.rotate(tailWag - 0.25);
        ctx.fillStyle = '#ea580c';
        ctx.beginPath();
        ctx.ellipse(-18, 0, 22, 11, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff7ed';
        ctx.beginPath();
        ctx.ellipse(-32, 0, 10, 8, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // Hinterbeine
        const legAngle1 = fox.grounded ? Math.sin(fox.runCycle) * 0.78 : 0.5;
        const legAngle2 = fox.grounded ? Math.sin(fox.runCycle + Math.PI) * 0.78 : -0.4;

        ctx.strokeStyle = '#9a3412';
        ctx.lineWidth = 6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-10, 10);
        ctx.lineTo(-10 + Math.sin(legAngle1) * 14, 21);
        ctx.stroke();

        // Körper
        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.ellipse(0, 2, 22, 14, -0.1, 0, Math.PI * 2);
        ctx.fill();

        // Weiße Brust
        ctx.fillStyle = '#fff7ed';
        ctx.beginPath();
        ctx.ellipse(13, 3, 10, 9, 0.2, 0, Math.PI * 2);
        ctx.fill();

        // Vorderbeine
        ctx.strokeStyle = '#ea580c';
        ctx.beginPath();
        ctx.moveTo(12, 10);
        ctx.lineTo(12 + Math.sin(legAngle2) * 15, 21);
        ctx.stroke();

        // Kopf & Ohren
        ctx.save();
        ctx.translate(18, -10);
        ctx.fillStyle = '#ea580c';
        ctx.beginPath();
        ctx.moveTo(-8, -8);
        ctx.lineTo(-12, -24);
        ctx.lineTo(0, -13);
        ctx.closePath();
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(0, -9);
        ctx.lineTo(4, -25);
        ctx.lineTo(10, -11);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#f97316';
        ctx.beginPath();
        ctx.ellipse(2, -3, 15, 12, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fff7ed';
        ctx.beginPath();
        ctx.ellipse(10, 1, 9, 6, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(18, 0, 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(6, -5, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(7, -6, 1.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
  }
  function ellipse(ctx,x,y,rx,ry,color,angle=0){ctx.fillStyle=color;ctx.beginPath();ctx.ellipse(x,y,rx,ry,angle,0,Math.PI*2);ctx.fill();}
  function polygon(ctx,points,color){ctx.fillStyle=color;ctx.beginPath();points.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.closePath();ctx.fill();}
  function eye(ctx,x,y){ellipse(ctx,x,y,3,3,'#0f172a');ellipse(ctx,x+.9,y-1.1,1.15,1.15,'#ffffff');}
  function leg(ctx,x,phase,pose,color){const stride=pose.grounded?Math.sin(pose.runCycle+phase)*8:phase?5:-5;ctx.strokeStyle=color;ctx.lineWidth=6;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(x,9);ctx.lineTo(x+stride,19);ctx.stroke();ellipse(ctx,x+stride+2,20,5,2.8,color);}
  function penguin(ctx,p){
    const swing=p.grounded?Math.sin(p.runCycle)*.3:.55;
    ctx.save();ctx.translate(-10,-3);ctx.rotate(-.35+swing);ellipse(ctx,-7,4,8,17,'#243b55',-.25);ctx.restore();
    leg(ctx,-7,0,p,'#f2ac42');leg(ctx,9,Math.PI,p,'#e79530');
    ellipse(ctx,0,-2,18,23,'#243b55',-.12);ellipse(ctx,6,0,12,19,'#fff7ed',-.08);
    ellipse(ctx,6,-23,14,14,'#243b55');ellipse(ctx,12,-22,9,10,'#fff7ed');
    polygon(ctx,[[17,-19],[33,-15],[17,-12]],'#f7b347');eye(ctx,14,-25);
    ctx.save();ctx.translate(7,-2);ctx.rotate(-swing);ellipse(ctx,-2,4,7,17,'#304d69',-.4);ctx.restore();
  }
  function bear(ctx,p){
    ellipse(ctx,-23,2,7,6,'#94613e');leg(ctx,-12,0,p,'#825033');leg(ctx,10,Math.PI,p,'#825033');
    ellipse(ctx,0,1,24,16,'#b67a4c',-.1);ellipse(ctx,8,3,12,11,'#cc9868');
    ellipse(ctx,10,-26,7,7,'#94613e');ellipse(ctx,28,-27,6,6,'#94613e');ellipse(ctx,10,-26,3.8,3.8,'#d7ad82');
    ellipse(ctx,19,-13,17,15,'#b67a4c');ellipse(ctx,28,-7,10,7,'#e3bf91');ellipse(ctx,34,-9,4,3,'#29323c');eye(ctx,24,-18);
    ctx.strokeStyle='#825033';ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(28,-3);ctx.quadraticCurveTo(32,0,35,-3);ctx.stroke();
  }
  function raven(ctx,p){
    polygon(ctx,[[-10,-6],[-37,-12],[-29,3],[-13,9]],'#26384c');
    leg(ctx,-6,0,p,'#5d6772');leg(ctx,9,Math.PI,p,'#44505f');
    ellipse(ctx,0,0,20,15,'#243349',-.25);ellipse(ctx,6,4,12,10,'#384b65');
    ellipse(ctx,15,-18,14,14,'#243349');polygon(ctx,[[24,-18],[42,-12],[24,-8]],'#687484');eye(ctx,20,-21);
    const flap=p.grounded?Math.sin(p.runCycle)*.08:Math.sin(p.runCycle)*.35;
    ctx.save();ctx.translate(-2,-3);ctx.rotate(flap);ellipse(ctx,-3,3,17,10,'#405976',-.4);polygon(ctx,[[-17,4],[-14,12],[-5,9],[7,2]],'#31485f');ctx.restore();
  }
  function dragon(ctx,p){
    ctx.fillStyle='#459b78';ctx.beginPath();ctx.moveTo(-12,-7);ctx.quadraticCurveTo(-31,-6,-43,-20);ctx.quadraticCurveTo(-37,8,-17,9);ctx.closePath();ctx.fill();
    const flap=p.grounded?Math.sin(p.runCycle)*.05:Math.sin(p.runCycle)*.25;
    ctx.save();ctx.translate(-7,-8);ctx.rotate(flap);polygon(ctx,[[0,5],[-13,-28],[7,-21],[17,-3]],'#378f85');polygon(ctx,[[0,2],[-9,-23],[5,-17],[11,-3]],'#9cd8ac');ctx.restore();
    leg(ctx,-11,0,p,'#367d60');leg(ctx,11,Math.PI,p,'#367d60');ellipse(ctx,0,2,23,14,'#63b58a',-.1);ellipse(ctx,12,3,10,10,'#d2e8a4');
    for(const x of [-17,-7,3])polygon(ctx,[[x,-10],[x+3,-22],[x+10,-10]],'#c5dc86');
    polygon(ctx,[[10,-21],[10,-35],[18,-24]],'#e7d49e');polygon(ctx,[[23,-23],[29,-34],[30,-18]],'#e7d49e');
    ellipse(ctx,20,-13,16,13,'#63b58a');ellipse(ctx,31,-7,11,7,'#93cfa0');ellipse(ctx,37,-9,1.6,1.4,'#367d60');eye(ctx,25,-18);
    ctx.strokeStyle='#367d60';ctx.lineWidth=1.5;ctx.beginPath();ctx.moveTo(28,-3);ctx.quadraticCurveTo(34,0,39,-4);ctx.stroke();
  }
  const renderers={fox:foxShape,penguin,bear,raven,dragon};
  function draw(ctx,id,pose={}){renderers[valid(id)](ctx,{runCycle:0,grounded:true,...pose});}
  const api={choices,choice,valid,draw,readPreference,savePreference,preferenceKey};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  root.WaldCharacters=api;
})(typeof window!=='undefined'?window:globalThis);
