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
function fullscreenActive(){return !!(document.fullscreenElement||document.webkitFullscreenElement);}
async function changeFullscreen(toggle=false){
  const root=document.documentElement;
  if(fullscreenActive()){
    if(toggle){const exit=document.exitFullscreen||document.webkitExitFullscreen;if(exit)try{await exit.call(document)}catch{} }
    return;
  }
  // Must be called from a direct user gesture. iOS/Safari may not implement this.
  const request=root.requestFullscreen||root.webkitRequestFullscreen;
  let ok=false;
  if(request){try{await request.call(root);ok=fullscreenActive();}catch{}}
  if(ok&&isTouchDevice()&&typeof screen!=='undefined'&&screen.orientation?.lock){try{await screen.orientation.lock('landscape')}catch{}}
  const hint=document.getElementById('fullscreenHint');
  if(hint){hint.hidden=ok;hint.textContent=ok?'':'Seu navegador não liberou a tela cheia. Gire o aparelho e use o modo horizontal; no iPhone, Adicionar à Tela de Início pode ampliar a área disponível.';}
  const btn=document.getElementById('rotateFullscreen');if(btn)btn.textContent=ok?'TELA CHEIA ATIVA':'TELA CHEIA (SE DISPONÍVEL)';
}
