'use strict';
const ATTACK={punch:{duration:.31,hit:.11,range:86,damage:5,y:106,h:39,force:100,priority:1},kick:{duration:.48,hit:.20,range:115,damage:8,y:89,h:42,force:170,priority:2},lowPunch:{duration:.34,hit:.13,range:75,damage:5,y:55,h:35,force:80,priority:1},lowKick:{duration:.5,hit:.23,range:108,damage:8,y:24,h:29,force:150,priority:2},airPunch:{duration:.34,hit:.12,range:87,damage:6,y:90,h:46,force:100,priority:1},airKick:{duration:.45,hit:.18,range:110,damage:9,y:68,h:45,force:170,priority:2},special:{duration:.54,hit:.30,priority:3}};
function attack(f,type){if(f.ko||f.grabbed>0||f.stun>0||f.hurt>0||f.guardBreak>0||f.block)return;if(f.attack){if(!f.attack.queued&&f.attack.type!=='special'&&f.attack.t>ATTACK[f.attack.type].hit&&type!=='special')f.attack.queued=type;return}if(type==='special'){if(f.turbo>0||projectiles.some(q=>q.owner===f&&q.type==='thalita'&&q.t>0))return;if(f.energy<100){if(!f.cpu&&f.noEnergy<=0){label(f.x,FLOOR-185,'SEM ENERGIA','#ffb600');f.noEnergy=.7}return}if(f.y>0||f.vy>0||f.crouch)return;f.energy=0;playSound('special_charge',.6)}else {if(!ATTACK[type])return; if((f.y>0||f.vy>0)&&!type.startsWith('air'))type=type==='kick'||type==='lowKick'?'airKick':'airPunch';else if(f.crouch&&!type.startsWith('low'))type=type==='kick'?'lowKick':'lowPunch';playSound(type.toLowerCase().includes('kick')?'kick_swing':'punch_swing',.5)}f.attack={type,t:0,hit:false,face:f.face,queued:null};f.walk=false;if(f.y===0)f.vx=0;}
function hitBox(f,type){let s=ATTACK[type];return{x:f.attack.face>0?f.x+17:f.x-s.range,y:FLOOR-f.y-s.y*fighterScale(f),w:s.range-17,h:s.h*fighterScale(f)}}
function damage(target,amount,source,{poison=false,force=0,type='punch',counter=false,face=source.face}={}){if(target.ko||target.hp<=0)return;const low=type.startsWith('low'),air=type.startsWith('air');let blocked=target.block&&!poison&&(!low||target.crouch)&&(!air||!target.crouch);let d=blocked?Math.ceil(amount*.2):amount;target.hp=clamp(target.hp-d,0,100);
 if(!poison){if(blocked){target.guard=Math.max(0,target.guard-amount*2);if(target.guard===0){target.guardBreak=.95;target.hurt=.35;target.block=false;label(target.x,FLOOR-target.y-165,'GUARDA QUEBRADA','#ffb600')}}else {target.hurt=type==='special'?.43:.25;target.attack=null;target.vx=0;grunt(target);source.combo=source.comboTime>0?source.combo+1:1;source.comboTime=1.15;if(source.combo>1)label(source.x,FLOOR-source.y-185,source.combo+' HITS!','#ffb600');if(counter)label(target.x,FLOOR-target.y-190,'COUNTER!','#ffb600')}
 target.knock+=face*(blocked?force*.25:force);source.energy=clamp(source.energy+12,0,100);target.energy=clamp(target.energy+7,0,100);shake=blocked?2:type==='special'?12:6;hitstop=Math.max(hitstop,blocked?.025:type==='special'?.11:.065);playSound(blocked?'block':type.toLowerCase().includes('kick')?'kick_hit':'punch_hit',type==='special'?.9:.7);burst(target.x,FLOOR-target.y-100,blocked?'#9dd5ff':'#ffca40',type==='special'?22:12);}
 target.flash=.13;label(target.x,FLOOR-target.y-150,blocked?'DEF '+d:'−'+d,poison?'#a5f83f':blocked?'#90ceff':'#ffdf80');}
function applyPoison(target,source){if(target.block){label(target.x,FLOOR-target.y-160,'BLOQUEADO','#9bd3ff');target.guard=Math.max(0,target.guard-22);playSound('block');return}target.poison=7;target.tick=1;target.poisonHits=7;target.flash=.15;target.hurt=.24;target.attack=null;label(target.x,FLOOR-target.y-150,'VENENO!','#a6ff4d');burst(target.x,FLOOR-target.y-115,'#a6ff4d',22);tone(220,.25,'sawtooth');}
function resolveAttacks(dt){let strikes=[];for(let f of fighters){if(!f.attack)continue;let a=f.attack,s=ATTACK[a.type],enemy=fighters.find(x=>x!==f);a.t+=dt;if(!a.hit&&a.t>=s.hit){a.hit=true;if(a.type==='special'){launchSpecial(f,a.face)}else if(intersects(hitBox(f,a.type),bodyBox(enemy)))strikes.push({f,enemy,a,s,counter:!!enemy.attack&&!enemy.attack.hit});}}
 if(strikes.length===2){if(strikes[0].s.priority!==strikes[1].s.priority){strikes=[strikes.sort((a,b)=>b.s.priority-a.s.priority)[0]]}else{label((fighters[0].x+fighters[1].x)/2,FLOOR-190,'CLASH!','#ffb600')}}
 for(let {f,enemy,a,s,counter} of strikes){damage(enemy,f.turbo>0&&a.type.toLowerCase().includes('kick')?Math.round(s.damage*CONFIG[f.id].projectile.kickMultiplier):s.damage,f,{force:s.force,type:a.type,counter,face:a.face})}
 for(let f of fighters){let a=f.attack;if(a&&a.t>=ATTACK[a.type].duration){f.attack=null;if(a.queued)attack(f,a.queued)}}
}
function launchSpecial(f,face){
 const c=CONFIG[f.id],k=c.projectile.kind,ground=['clone','wallet','duo'].includes(k),x=f.x+face*(f.id==='seven'?24:45),y=FLOOR-f.y-(f.id==='seven'?138:106)*fighterScale(f);
 if(k==='turbo'){f.turbo=c.projectile.duration;burst(f.x,FLOOR-12,c.color,25);playSound('whoosh',.85);return;}
 if(k==='josue'){const q={owner:f,x:clamp(f.x-face*24,20,W-20),y:FLOOR-70,v:0,face,entryFace:face,type:f.id,t:14,state:'intro',stateTime:1.6,anim:0};projectiles.push(q);say(q,'EI TALITCHINHA!','josue_talitchinha',1.6);burst(q.x,FLOOR-65,c.color,22);return;}
 if(k==='duo'){
   const group={chosen:Math.random()<.5?0:1,resolved:0,damage:0,owner:f};
   for(let i=0;i<2;i++)projectiles.push({owner:f,x:x-face*i*42,y:FLOOR-65,v:face*c.projectile.speed,type:f.id,t:4,group,i,state:'attack',delay:i*.10});
 }else projectiles.push({owner:f,x,y:ground?FLOOR-70:y,v:face*c.projectile.speed,type:f.id,t:3,state:'attack',face});
 if(k==='clone')say(f,'SOLTA O ESPECIAL!','langa_solta_especial',1.47);
 playSound('whoosh',.85);tone(f.id==='seven'?560:260,.18,'sawtooth');burst(f.x,FLOOR-f.y-130,c.color,18);
}
function selfCost(f,amount){if(amount<=0)return;f.hp=clamp(f.hp-amount,0,100);f.flash=.18;f.hurt=.25;f.attack=null;f.knock-=f.face*100;grunt(f);playSound('punch_hit',.65);label(f.x,FLOOR-f.y-180,'−'+amount,'#f999ff');burst(f.x,FLOOR-f.y-100,'#f999ff',14);}
function pendingDuo(){return projectiles.some(q=>q.group&&q.state!=='exit'&&q.t>0)}
function updateProjectiles(dt){
 for(let q of projectiles){const c=CONFIG[q.type],kind=c.projectile.kind,enemy=fighters.find(f=>f!==q.owner);q.t-=dt;if(q.delay>0){q.delay-=dt;continue}const old=q.x;if(kind==='josue'){updateJosue(q,enemy,dt);continue;}
   if(q.state==='grab'){
      q.grabTime-=dt;enemy.grabbed=Math.max(enemy.grabbed,q.grabTime);enemy.vx=0;enemy.knock=0;enemy.attack=null;enemy.block=false;enemy.crouch=false;q.x=enemy.x-q.face*38;
      if(q.grabTime<=0){enemy.grabbed=0;damage(enemy,c.projectile.damage,q.owner,{force:125,type:'special',face:q.face});q.wallet=true;q.state='exit';q.v=q.face*c.projectile.speed;q.t=2;label(enemy.x,FLOOR-enemy.y-160,'CARTEIRA!','#ffd24a');burst(q.x,q.y,c.color,18);}
      continue;
   }
   if(q.state==='wait'){
      if(q.group.resolved===2){q.state=q.i===q.group.chosen?'exit':'return';if(q.state==='return')q.v=-q.v;else q.ring=true;}
      continue;
   }
   if(q.state==='return'){
      const dist=q.owner.x-q.x;q.v=(Math.sign(dist)||1)*c.projectile.speed*.85;q.x+=q.v*dt;
      if(Math.abs(dist)<55||Math.sign(q.owner.x-q.x)!==Math.sign(dist)){selfCost(q.owner,Math.round(q.group.damage/2));q.state='exit';q.v=(Math.sign(q.v)||1)*c.projectile.speed;}
      continue;
   }
   q.x+=q.v*dt;
   if(q.state==='exit')continue;
   const b=bodyBox(enemy),ground=['clone','wallet','duo'].includes(kind),height=ground?100:30,hit=intersects({x:Math.min(old,q.x)-22,y:q.y-height/2,w:Math.abs(q.x-old)+44,h:height},b);
   if(hit){
      const before=enemy.hp,guarded=enemy.block;
      if(kind==='wallet'&&!guarded){q.state='grab';q.face=Math.sign(q.v)||1;q.grabTime=.8;q.t=2;enemy.grabbed=.8;enemy.attack=null;enemy.block=false;enemy.crouch=false;enemy.vx=0;enemy.knock=0;q.x=enemy.x-q.face*38;label(enemy.x,FLOOR-enemy.y-170,'AGARRADO!','#ffcf40');playSound('block',.45);continue;}
      if(kind==='poison')applyPoison(enemy,q.owner);else damage(enemy,c.projectile.damage,q.owner,{force:kind==='duo'?100:340,type:'special',face:Math.sign(q.v)});
      if(kind==='blessing'&&!guarded&&before>enemy.hp){const oldHp=q.owner.hp;q.owner.hp=clamp(q.owner.hp+c.projectile.heal,0,100);label(q.owner.x,FLOOR-q.owner.y-180,'+'+(q.owner.hp-oldHp),'#8cff8e');burst(q.owner.x,FLOOR-q.owner.y-100,'#8cff8e',20)}
      if(kind==='duo'){q.group.damage+=before-enemy.hp;q.group.resolved++;q.state='wait';q.t=Math.max(q.t,2.2);}
      else if(kind==='wallet'){q.state='exit';q.wallet=false;}
      else q.t=0;
      burst(q.x,q.y,c.color,22);
   }else if(kind==='duo'&&(q.x<15||q.x>W-15)){q.group.resolved++;q.state='wait';q.t=Math.max(q.t,2.2);}
 }
 projectiles=projectiles.filter(q=>q.t>0&&(q.type==='thalita'||q.state==='wait'||q.state==='return'||(q.x>-125&&q.x<W+125)));
}

// Timed buff and dialogue are reusable gameplay state, separate from sprites.
function tickTurbo(f,dt){
 if(f.turbo<=0)return;
 f.turbo=Math.max(0,f.turbo-dt);
 if(f.turbo<=1e-8){f.turbo=0;f.stun=CONFIG[f.id].projectile.stun;f.attack=null;f.block=false;f.crouch=false;f.walk=false;f.vx=f.vy=f.knock=0;f.y=0;playSound('land',.75);burst(f.x,FLOOR-10,'#ffdc45',16);label(f.x,FLOOR-175,'TURBO ACABOU!','#ffdc45');}
}
function say(actor,words,soundId,duration){
 if(actor.speech?.audio)actor.speech.audio.pause();
 actor.speech={words,remaining:duration,audio:soundId?playSound(soundId,1):null};
}
function tickSpeech(actor,dt){if(!actor.speech)return;actor.speech.remaining-=dt;if(actor.speech.remaining<=1e-8){actor.speech.audio?.pause();actor.speech=null}}
function stopDialogue(){for(const a of [...fighters,...projectiles]){a.speech?.audio?.pause();a.speech=null}}
function resumeDialogue(){if(muted)return;for(const a of [...fighters,...projectiles])if(a.speech?.audio&&a.speech.remaining>0)a.speech.audio.play().catch(()=>{})}
function updateJosue(q,enemy,dt){
 const c=CONFIG.thalita.projectile;q.anim+=dt;q.stateTime-=dt;
 const stepTo=(target,speed)=>{let d=target-q.x;q.face=Math.sign(d)||q.face;q.v=Math.abs(d)<1?0:q.face*speed;q.x+=q.face*Math.min(Math.abs(d),speed*dt);return Math.abs(target-q.x)<1;};
 if(q.state==='intro'){
   stepTo(clamp(q.owner.x+q.entryFace*55,20,W-20),160);
   if(q.stateTime<=0){q.state='attack';q.stateTime=2.1;}return;
 }
 if(q.state==='attack'){
   const d=enemy.x-q.x;const close=Math.abs(d)<53;
   if(!close)stepTo(clamp(enemy.x-(Math.sign(d)||q.face)*38,20,W-20),c.speed);
   if((close||Math.abs(enemy.x-q.x)<54)&&enemy.y<90&&enemy.hp>0){q.state='strike';q.stateTime=.24;q.v=0;q.face=Math.sign(enemy.x-q.x)||q.face;damage(enemy,c.damage,q.owner,{force:190,type:'special',face:q.face});burst(enemy.x,FLOOR-enemy.y-95,CONFIG.thalita.color,18);}
   else if(q.stateTime<=0||enemy.hp<=0){q.state='return';q.stateTime=2.2;}return;
 }
 if(q.state==='strike'){if(q.stateTime<=0){q.state='return';q.stateTime=2.2;}return;}
 if(q.state==='return'){
   const target=clamp(q.owner.x-q.entryFace*50,20,W-20);
   if(stepTo(target,c.speed*.85)||q.stateTime<=0){q.state='talk';q.stateTime=1.6;q.v=0;say(q,'EI TALITCHINHA!','josue_talitchinha',1.6);}return;
 }
 if(q.state==='talk'){q.v=0;if(q.stateTime<=0){q.state='exit';q.face=-q.entryFace;q.v=q.face*c.speed;q.stateTime=2;burst(q.x,FLOOR-65,CONFIG.thalita.color,16);}return;}
 if(q.state==='exit'){q.x+=q.v*dt;if(q.x<-100||q.x>W+100||q.stateTime<=0)q.t=0;}
}
