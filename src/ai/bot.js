'use strict';
const AI_LEVEL={easy:{reaction:.48,guard:.22,aggression:.40,think:.62},normal:{reaction:.26,guard:.54,aggression:.66,think:.42},hard:{reaction:.16,guard:.77,aggression:.80,think:.30}};
function ai(f,p,dt){const cfg=AI_LEVEL[currentDifficulty||$('difficulty').value]||AI_LEVEL.normal;const dist=Math.abs(f.x-p.x),dir=toward(f,p);let a=f.brain; a.time-=dt;const projectile=projectiles.some(q=>q.owner===p&&q.state!=='exit'&&q.state!=='return'&&q.state!=='talk'&&q.state!=='intro'&&Math.sign(q.v)===Math.sign(f.x-q.x)&&Math.abs(q.x-f.x)<210);const threat=!!p.attack&&dist<155||projectile;
 if(a.time<=0){a.time=cfg.think*(.75+Math.random()*.65);a.state='observe';a.dir=0;a.jump=false;a.block=false;a.crouch=false;let r=Math.random();if(!f.attack&&f.hurt<=0)f.block=false;
 if(f.grabbed>0||f.stun>0||f.hurt>0||f.attack){a.state='recover'}
 else if(threat&&Math.random()<cfg.guard){if(projectile&&Math.random()<.48){a.state='evade';a.jump=true;a.dir=dir}else if(f.guard>25){a.state='guard';a.block=true;a.crouch=!!p.attack&&p.attack.type.startsWith('low')}else{a.state='retreat';a.dir=-dir}}
 else if(f.energy>=100&&(f.id==='roney'?dist<500:dist>125&&dist<650)&&r<.6){a.state='special';attack(f,'special')}
 else if(dist<76){if(r<.44){a.state='retreat';a.dir=-dir}else if(r<.44+cfg.aggression*.50){a.state='attack';attack(f,Math.random()<.28?'lowKick':'punch')}else{a.state='observe'}}
 else if(dist<128){if(r<cfg.aggression){a.state='attack';attack(f,dist>90?'kick':Math.random()<.5?'punch':'kick')}else if(r>.8){a.state='retreat';a.dir=-dir}else a.state='observe'}
 else if(dist<235){if(r<.32){a.state='approach';a.dir=dir}else if(r<.64){a.state='retreat';a.dir=-dir}else if(r<.78){a.state='jump';a.jump=true;a.dir=dir}}
 else {if(r<.65){a.state='approach';a.dir=dir}else if(r<.77){a.state='jump';a.jump=true;a.dir=dir}else a.state='observe'}
 }
 if(a.state==='approach'&&dist<96){a.dir=0;a.time=Math.min(a.time,.08)}if(a.state==='retreat'&&dist>220){a.dir=0;a.time=Math.min(a.time,.08)}
 if(a.dir&&((f.x<60&&a.dir<0)||(f.x>W-60&&a.dir>0))){a.dir=0;a.time=0;}
 move(f,a.dir,a.jump,a.block,a.crouch,dt);a.jump=false;
}
