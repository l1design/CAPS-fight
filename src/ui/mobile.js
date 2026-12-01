'use strict';
// Shared by the touch input layer and the regression tests. The stick is digital
// (the combat engine uses left/right/crouch), but its knob follows the finger.
function stickDirection(dx,dy,r){
  const length=Math.hypot(dx,dy),factor=length>r?r/length:1;
  const x=dx*factor,y=dy*factor, directions=[];
  if(length>=r*.25){
    if(Math.abs(x)>=r*.24&&Math.abs(x)>=Math.abs(y)*.72)directions.push(x<0?'a':'d');
    if(y>=r*.27&&y>=Math.abs(x)*.85)directions.push('s');
  }
  return {x,y,directions};
}
function isTouchDevice(){return matchMedia('(pointer: coarse)').matches||matchMedia('(hover: none) and (any-pointer: coarse)').matches;}
const normalViewport='width=device-width,initial-scale=1,viewport-fit=cover';
const fightViewport=normalViewport+',maximum-scale=1,user-scalable=no';
let gestureLocked=false, fullscreenDenied=false;
function setFightGestureLock(active){
  gestureLocked=!!active&&isTouchDevice();
  document.documentElement?.classList.toggle('fight-gesture-lock',gestureLocked);
  const viewport=document.getElementById('gameViewport');
  if(viewport?.setAttribute)viewport.setAttribute('content',gestureLocked?fightViewport:normalViewport);
}
// Pointer events still deliver each finger independently. Suppress the browser's
// parallel touch/gesture defaults on the play surface, not menu buttons.
function preventGameGesture(e){
  if(!gestureLocked||!e.cancelable)return;
  const isModal=e.target?.closest?.('#modal');
  if(isModal&&e.touches?.length===1&&e.type==='touchmove')return;
  const isSurface=e.target?.closest?.('#arena, #joystick, #touch, [data-key]');
  if(isSurface||e.type.startsWith('gesture')||e.type==='dblclick'||(e.touches?.length||0)>1)e.preventDefault();
}
for(const name of ['touchstart','touchmove','touchend','gesturestart','gesturechange','gestureend','dblclick']){
  document.addEventListener(name,preventGameGesture,{capture:true,passive:false});
}
function fullscreenActive(){return !!(document.fullscreenElement||document.webkitFullscreenElement);}
function fullscreenSupported(){
  const root=document.documentElement;
  return !!(root&&(root.requestFullscreen||root.webkitRequestFullscreen)&&(document.fullscreenEnabled!==false||document.webkitFullscreenEnabled===true));
}
function syncFullscreenButton(){
  const button=document.getElementById('gameFullscreen');
  if(!button)return;
  // Mobile: no nonfunctional button or manual toggle; fullscreen is automatic.
  button.hidden=isTouchDevice()||!fullscreenSupported()||fullscreenDenied;
}
async function changeFullscreen(toggle=false){
  if(fullscreenActive()){
    if(toggle){const exit=document.exitFullscreen||document.webkitExitFullscreen;if(exit)try{await exit.call(document)}catch{}}
    return;
  }
  if(!fullscreenSupported()){syncFullscreenButton();return;}
  const root=document.documentElement,request=root.requestFullscreen||root.webkitRequestFullscreen;
  try{await request.call(root);fullscreenDenied=!fullscreenActive();}catch{fullscreenDenied=true;}
  if(fullscreenActive()&&isTouchDevice()&&typeof screen!=='undefined'&&screen.orientation?.lock){try{await screen.orientation.lock('landscape')}catch{}}
  syncFullscreenButton();
}
for(const name of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(name,syncFullscreenButton);
syncFullscreenButton();
