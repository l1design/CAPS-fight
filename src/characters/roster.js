'use strict';
const commonFrames={idle:4,walk:5,punch:4,kick:4,jump:4,hurt:4,victory:4,special:4};
const CONFIG={
 seven:{name:'SEVEN',special:'BRILHO DA CARECA',description:'Veneno • 7 HP/s por 7 s',color:'#a8df53',speed:230,voice:'male',projectile:{speed:616,kind:'poison'}},
 jon:{name:'JON',special:'SAQUE DE FOGO',description:'Bola de vôlei de fogo • 35 HP',color:'#ff9c44',speed:250,voice:'male',projectile:{speed:910,kind:'fire',damage:35}},
 langa:{name:'LANGA',special:'SOLTA O ESPECIAL!',description:'Clone veloz • 36 HP',color:'#ffcf43',speed:240,voice:'male',projectile:{speed:800,kind:'clone',damage:36}},
 militante:{name:'MILItante',special:'CONVOCA O LULA',description:'Invocação e carteira • 34 HP',color:'#ff5151',speed:245,voice:'female',projectile:{speed:740,kind:'wallet',damage:34}},
 yasmin:{name:'SANTA YASMIN',special:'BÊNÇÃO E MALDIÇÃO',description:'Aura • 27 HP de dano / até 12 HP de cura',color:'#e5c1ff',speed:230,scale:.8,voice:'female',projectile:{speed:690,kind:'blessing',damage:27,heal:12}},
 mt:{name:'MT DELAS',special:'AS ESCOLHIDAS',description:'Duas invocações • 24 HP cada / metade do dano recebido de volta',color:'#e577ff',speed:225,voice:'male',projectile:{speed:700,kind:'duo',damage:24}},
 roney:{name:'RONEY DE SAPATÊNIS',special:'SAPATÊNIS TURBO',description:'4 s de turbo • chutes +75% • queda ao final',color:'#ffdc45',speed:242,voice:'male',projectile:{kind:'turbo',duration:4,speedMultiplier:1.55,kickMultiplier:1.75,stun:.9}},
 thalita:{name:'THALITCHINHA',special:'EI TALITCHINHA!',description:'Invoca Josué • 35 HP',color:'#e09aff',speed:240,voice:'female',projectile:{kind:'josue',speed:690,damage:35}}
};
for(const c of Object.values(CONFIG))c.frames={...commonFrames};
const STAGES={enump:{name:'ENUMP',image:'assets/enump.webp'}};
