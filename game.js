const canvas=document.getElementById('world'),ctx=canvas.getContext('2d');
ctx.imageSmoothingEnabled=false;
const world={w:2200,h:1500,tile:32};
let player={x:520,y:620,vx:0,vy:0,dir:'down',health:100,crystals:0,slash:0};
const keys={};
const crystals=[{x:720,y:550,t:true},{x:960,y:430,t:true},{x:1120,y:760,t:true},{x:540,y:980,t:true},{x:1450,y:520,t:true},{x:1740,y:870,t:true},{x:1320,y:1120,t:true},{x:760,y:1230,t:true}];
const trees=[];for(let y=60;y<world.h;y+=72)for(let x=60;x<world.w;x+=74){if(Math.random()<.72)trees.push({x:x+(Math.random()*20-10),y:y+(Math.random()*20-10),s:.8+Math.random*.25})}
const flowers=[...Array(55)].map(()=>({x:180+Math.random()*1850,y:180+Math.random()*1160,c:['#b9c36a','#e2aa62','#8bc4a7'][Math.floor(Math.random()*3)]}));
const enemies=[{x:890,y:720,hp:2},{x:1280,y:590,hp:2},{x:1580,y:960,hp:2},{x:650,y:1120,hp:2}];
const villagers=[{x:625,y:590,c:'#c58b6b',shirt:'#6e86a0',name:'Elder'},{x:815,y:720,c:'#b77b60',shirt:'#bd7a65',name:'Mira'}];
let cam={x:0,y:0},toastTimer;
function resize(){const dpr=Math.min(devicePixelRatio||1,2);canvas.width=innerWidth*dpr;canvas.height=innerHeight*dpr;canvas.style.width=innerWidth+'px';canvas.style.height=innerHeight+'px';ctx.setTransform(dpr,0,0,dpr,0,0)}addEventListener('resize',resize);resize();
addEventListener('keydown',e=>{keys[e.key]=true;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventEvent?.();if(e.key===' '||e.key==='x'||e.key==='X')action()});addEventListener('keyup',e=>keys[e.key]=false);
for(const b of document.querySelectorAll('[data-key]')){const k=b.dataset.key;const down=e=>{e.preventDefault();keys[k]=true};const up=e=>{e.preventDefault();keys[k]=false};b.addEventListener('pointerdown',down);b.addEventListener('pointerup',up);b.addEventListener('pointerleave',up)}
document.getElementById('actionBtn').addEventListener('pointerdown',e=>{e.preventDefault();action()});
const mapPanel=document.getElementById('mapPanel');document.getElementById('mapBtn').onclick=()=>{mapPanel.classList.add('open');mapPanel.setAttribute('aria-hidden','false')};document.getElementById('closeMap').onclick=()=>{mapPanel.classList.remove('open');mapPanel.setAttribute('aria-hidden','true')};mapPanel.onclick=e=>{if(e.target===mapPanel)document.getElementById('closeMap').click()};
function toast(t){const el=document.getElementById('toast');el.textContent=t;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),1800)}
function action(){player.slash=12;let hit=false;for(const e of enemies){if(Math.hypot(e.x-player.x,e.y-player.y)<70){e.hp--;hit=true;if(e.hp<=0){e.dead=true;toast('Wisp defeated!')}}}if(hit)toast('Whack!')}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
function drawGround(){ctx.fillStyle='#77a05e';ctx.fillRect(0,0,world.w,world.h);for(let y=0;y<world.h;y+=32)for(let x=0;x<world.w;x+=32){const n=(x*13+y*7)%5;if(n===0)rect(x,y,32,32,'#82aa65');else if(n===1)rect(x+8,y+10,3,3,'#648e52');else if(n===2)rect(x+20,y+18,3,3,'#92b568')}
 // starter village
 rect(330,430,650,360,'#86a86a');
 rect(350,450,610,320,'#8fb06f');
 // village roads
 ctx.fillStyle='#c7b978';ctx.fillRect(520,450,70,320);ctx.fillRect(350,590,610,62);
 ctx.fillStyle='#b9ac70';ctx.fillRect(535,450,40,320);ctx.fillRect(350,608,610,26);

 function house(x,y,color,roof){
   rect(x+5,y+84,120,78,'#b79561');rect(x,y+78,130,16,'#7d6948');
   ctx.fillStyle=roof;ctx.beginPath();ctx.moveTo(x-12,y+82);ctx.lineTo(x+65,y+24);ctx.lineTo(x+142,y+82);ctx.closePath();ctx.fill();
   rect(x+16,y+95,24,28,'#5f7d76');rect(x+88,y+95,24,28,'#5f7d76');rect(x+53,y+112,24,50,color);rect(x+57,y+118,16,44,'#6e4c32');rect(x+61,y+137,5,5,'#ddc86c');
   rect(x+18,y+68,16,10,'#b68a58');
 }
 house(390,500,'#cbd09a','#6b4b3a');house(730,500,'#d4c990','#7c5a43');house(580,690,'#c9d09b','#5d6c58');
 // market awning
 rect(790,680,115,54,'#8b6645');rect(800,670,95,18,'#d4c273');ctx.fillStyle='#b85d48';for(let x=800;x<895;x+=19){ctx.beginPath();ctx.moveTo(x,688);ctx.lineTo(x+19,688);ctx.lineTo(x+14,704);ctx.lineTo(x+5,704);ctx.closePath();ctx.fill()}rect(805,704,30,38,'#d09a55');rect(850,704,30,38,'#7ea66a');
 // well and sign
 ctx.fillStyle='#7d7762';ctx.beginPath();ctx.ellipse(555,620,38,20,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#b7b18d';ctx.beginPath();ctx.ellipse(555,612,29,14,0,0,Math.PI*2);ctx.fill();ctx.fillStyle='#304f50';ctx.beginPath();ctx.ellipse(555,612,20,9,0,0,Math.PI*2);ctx.fill();rect(519,598,6,34,'#6b5038');rect(585,598,6,34,'#6b5038');rect(515,592,80,8,'#9d7a50');
 rect(900,555,9,38,'#7b5738');rect(872,548,66,21,'#b49a64');ctx.fillStyle='#f2df9c';ctx.font='7px monospace';ctx.fillText('WEST',892,563);

 // pond
 ctx.fillStyle='#2d6c65';ctx.beginPath();ctx.ellipse(1830,470,190,125,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#a9bda0';ctx.lineWidth=18;ctx.stroke();ctx.fillStyle='#77aaa0';ctx.fillRect(1725,448,110,8);ctx.fillRect(1790,490,140,6)
 // ruins
 rect(1180,1060,280,170,'#78906a');for(let x=1210;x<1450;x+=55){rect(x,1080,38,150,'#9d9b78');rect(x-6,1074,50,18,'#b4ad86')}rect(1280,1160,80,70,'#547359')
 // paths
 ctx.fillStyle='#b2a66f';ctx.beginPath();ctx.moveTo(380,650);ctx.bezierCurveTo(800,580,1050,780,1510,720);ctx.bezierCurveTo(1740,680,1900,520,2050,420);ctx.lineTo(2080,470);ctx.bezierCurveTo(1700,760,1500,790,1100,820);ctx.bezierCurveTo(780,740,500,720,350,700);ctx.fill()
}
function drawFlower(f){rect(f.x,f.y,3,8,'#4f7844');rect(f.x-3,f.y-2,9,7,f.c);rect(f.x,f.y,3,3,'#eadb78')}
function drawTree(t){const x=t.x,y=t.y,s=t.s;ctx.fillStyle='rgba(25,46,34,.22)';ctx.beginPath();ctx.ellipse(x+8*s,y+38*s,24*s,7*s,0,0,Math.PI*2);ctx.fill();rect(x-5*s,y+12*s,10*s,34*s,'#5f432f');rect(x-12*s,y+22*s,24*s,7*s,'#765438');ctx.fillStyle='#315b3b';ctx.fillRect(x-24*s,y-8*s,48*s,34*s);ctx.fillStyle='#4d7a48';ctx.fillRect(x-30*s,y-20*s,60*s,32*s);ctx.fillStyle='#70964f';ctx.fillRect(x-20*s,y-32*s,40*s,20*s);ctx.fillStyle='#86ac60';ctx.fillRect(x-10*s,y-40*s,20*s,14*s);rect(x-4*s,y-32*s,8*s,5*s,'#a4c477')}
function drawCrystal(c){if(!c.t)return;rect(c.x-3,c.y-10,6,20,'#73a69c');ctx.fillStyle='#b2e0ca';ctx.beginPath();ctx.moveTo(c.x,c.y-18);ctx.lineTo(c.x+9,c.y-5);ctx.lineTo(c.x+4,c.y+12);ctx.lineTo(c.x-5,c.y+4);ctx.closePath();ctx.fill();rect(c.x-2,c.y-12,3,7,'#eff6ca')}
function drawEnemy(e){if(e.dead)return;const bob=Math.sin(performance.now()/220+e.x)*2;ctx.fillStyle='rgba(20,32,31,.28)';ctx.beginPath();ctx.ellipse(e.x,e.y+14,20,7,0,0,Math.PI*2);ctx.fill();rect(e.x-15,e.y-8+bob,30,26,'#465e55');rect(e.x-11,e.y-17+bob,22,12,'#82c68d');rect(e.x-8,e.y-13+bob,5,5,'#eddd92');rect(e.x+3,e.y-13+bob,5,5,'#eddd92');rect(e.x-13,e.y-31+bob,26,4,'#26362d');rect(e.x-12,e.y-30+bob,24*(e.hp/2),2,'#cf6255');ctx.fillStyle='#f1e8bd';ctx.font='7px monospace';ctx.fillText('LV.3  MOSS WISP',e.x-30,e.y-36+bob)}
function drawVillager(v){rect(v.x-8,v.y+6,16,18,v.shirt);rect(v.x-9,v.y+22,7,8,'#4a3d32');rect(v.x+2,v.y+22,7,8,'#4a3d32');rect(v.x-7,v.y-10,14,18,v.c);rect(v.x-8,v.y-14,16,7,'#704d37');ctx.fillStyle='#f1e6ba';ctx.font='7px monospace';ctx.fillText(v.name,v.x-12,v.y-22)}
function drawPlayer(){const x=player.x,y=player.y;ctx.fillStyle='rgba(24,48,36,.25)';ctx.beginPath();ctx.ellipse(x,y+20,20,7,0,0,Math.PI*2);ctx.fill();rect(x-12,y+6,24,20,'#4e7452');rect(x-13,y+24,10,9,'#363e32');rect(x+3,y+24,10,9,'#363e32');rect(x-9,y-15,18,22,'#d9c56f');rect(x-8,y-21,16,9,'#ddb08a');rect(x-6,y-26,12,7,'#654936');rect(x-8,y-13,5,5,'#26372f');rect(x+3,y-13,5,5,'#26372f');rect(x-8,y-38,16,3,'#e8c66d');rect(x-7,y-37,14*(player.health/100),2,'#6bb55d');ctx.fillStyle='#fff6c9';ctx.font='7px monospace';ctx.fillText('YOU',x-8,y-44);if(player.slash>0){ctx.fillStyle='rgba(237,225,155,.75)';ctx.beginPath();ctx.arc(x,y-2,38,player.dir==='left'?3.5:0.1,player.dir==='left'?5.9:2.1);ctx.lineWidth=5;ctx.strokeStyle='#f2df9d';ctx.stroke()}}
function update(){let dx=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0),dy=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);if(dx||dy){const l=Math.hypot(dx,dy);dx/=l;dy/=l;if(dx>0)player.dir='right';if(dx<0)player.dir='left';if(dy>0)player.dir='down';if(dy<0)player.dir='up';player.x=Math.max(30,Math.min(world.w-30,player.x+dx*3));player.y=Math.max(30,Math.min(world.h-30,player.y+dy*3))}
for(const c of crystals)if(c.t&&Math.hypot(c.x-player.x,c.y-player.y)<28){c.t=false;player.crystals++;document.getElementById('questCount').textContent=Math.min(player.crystals,5)+'/5';document.querySelectorAll('.quest-dots i').forEach((d,i)=>d.classList.toggle('on',i<Math.min(player.crystals,5)));if(player.crystals>=5)toast('Quest complete! The grove awaits.');else toast('Crystal collected')}for(const e of enemies){if(!e.dead&&Math.hypot(e.x-player.x,e.y-player.y)<25&&Math.random()<.018){player.health=Math.max(0,player.health-4);document.getElementById('healthFill').style.width=player.health+'%';document.getElementById('healthText').textContent=player.health;if(player.health===0){player.health=100;player.x=520;player.y=620;toast('You awaken near camp')}}}if(player.slash>0)player.slash--;
cam.x+=(player.x-innerWidth/2-cam.x)*.08;cam.y+=(player.y-innerHeight/2-cam.y)*.08;cam.x=Math.max(0,Math.min(world.w-innerWidth,cam.x));cam.y=Math.max(0,Math.min(world.h-innerHeight,cam.y));document.getElementById('coords').textContent=`X ${String(Math.floor(player.x/20)).padStart(3,'0')} · Y ${String(Math.floor(player.y/20)).padStart(3,'0')}`;const mp=document.getElementById('mapPlayer');mp.style.left=(player.x/world.w*100)+'%';mp.style.top=(player.y/world.w*100)+'%' }
function draw(){update();ctx.save();ctx.translate(-cam.x,-cam.y);drawGround();flowers.forEach(drawFlower);crystals.forEach(drawCrystal);trees.forEach(drawTree);villagers.forEach(drawVillager);enemies.forEach(drawEnemy);drawPlayer();ctx.restore();requestAnimationFrame(draw)}
const dots=document.getElementById('questDots');for(let i=0;i<5;i++)dots.appendChild(document.createElement('i'));draw();
