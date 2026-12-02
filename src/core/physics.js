'use strict';
const W=960,H=540,FLOOR=455,clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const BODY_W=31, BODY_H=147, GRAVITY=1400,JUMP_SPEED=735;
const toward=(a,b)=>Math.sign(b.x-a.x)||a.face;
function fighterScale(f){return CONFIG[f.id].scale||1}
function bodyBox(f){const s=fighterScale(f),h=(f.crouch?101:BODY_H)*s,w=BODY_W*s;return{x:f.x-w,y:FLOOR-f.y-h,w:w*2,h}}
function intersects(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y}
function separate(a,b,previous){if(!intersects(bodyBox(a),bodyBox(b)))return;let sign=previous||toward(a,b),gap=BODY_W*(fighterScale(a)+fighterScale(b)),mid=(a.x+b.x)/2;let left=clamp(mid-gap/2,43,W-43-gap);a.x=sign>0?left:left+gap;b.x=sign>0?left+gap:left;if(a.vx*sign>0)a.vx=0;if(b.vx*sign<0)b.vx=0;}
function physics(f,dt){if((f.grabbed>0||f.stun>0)){f.vx=0;f.knock=0;return}f.x=clamp(f.x+(f.vx+f.knock)*dt,43,W-43);f.knock*=Math.exp(-12*dt);if(f.y>0||f.vy>0){f.y+=f.vy*dt;f.vy-=GRAVITY*dt;if(f.y<=0){f.y=0;f.vy=0;f.land=.10;playSound('land',.35)}}}
function move(f,dir,jump,block,crouch,dt){const free=!f.attack&&f.hurt<=0&&!f.ko&&f.grabbed<=0&&f.stun<=0; f.walk=false;f.block=free&&block&&f.y===0&&f.guardBreak<=0;f.crouch=free&&crouch&&f.y===0;
 if(f.block){f.guard=Math.max(0,f.guard-19*dt);if(f.guard<=0){f.guardBreak=1.05;f.block=false;f.hurt=.32;label(f.x,FLOOR-180,'GUARDA QUEBRADA','#ffb600')}}else f.guard=Math.min(100,f.guard+27*dt);
 if(free&&jump&&f.y===0&&!f.block){f.vy=JUMP_SPEED;f.crouch=false;playSound('jump',.45)}
 let speed=CONFIG[f.id].speed*(f.turbo>0?CONFIG[f.id].projectile.speedMultiplier:1)*(dir===-f.face?.82:1)*(f.y>0?.88:1);let desired=free&&!f.block&&!f.crouch?dir*speed:0;if(f.attack&&f.y>0)desired=f.vx*.96;
 let rate=desired===0?1800:1600;f.vx+=clamp(desired-f.vx,-rate*dt,rate*dt);f.walk=Math.abs(f.vx)>24&&f.y===0&&!f.attack&&!f.block&&!f.crouch;
 if(f.walk){f.step-=dt;if(f.step<=0){f.step=.28;playSound('footstep',.12)}}else f.step=.1;
}
