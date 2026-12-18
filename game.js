'use strict';
// core.js
/* Each square is a half-square triangle block. The dark corner starts in the lower left. */
(function(root){
  const palettes=[
    ['Море','#2f777f','#d5e6db','#ffdd8e','#ed8b72'],
    ['Сад','#a03153','#bbcc8e','#efc369','#fa9b88'],
    ['Солнце','#9d4353','#d6a23c','#ffd36b','#f2a58b'],
    ['Сирень','#705888','#e0cfe4','#f7ccb5','#e9a1ca'],
    ['Лес','#386146','#e2e4bb','#f9c379','#d88d58'],
    ['Небо','#3e608b','#cee1ed','#ffe197','#e3ad8b']
  ];
  const fabrics=['Цветы','Клетка','Лён','Горошек','Сердечки','Звёзды','Веточки','Ленты','Кружево'];
  const samples=[
    ['Ромб','3021'],['Вертушка','0132'],['Дорожки','0000'],['Стрела','2031'],
    ['Волна','0202'],['Стрелки','1212'],['Конверт','0321'],['Мельница','3201'],
    ['Уголки','0123'],['Паруса','1122'],['Шеврон','1302'],['Компас','1023']
  ];
  const initial='000132';
  const valid=s=>typeof s==='string' && /^[0-5][0-8][0-3]{4}$/.test(s);
  function turn(s,i,step=1){ const k=i+2; return s.slice(0,k)+((+s[k]+step+4)%4)+s.slice(k+1) }
  const matches=(s,goal)=>Array.from(goal,(g,i)=>+(s[i+2]===g)).reduce((a,b)=>a+b,0);
  function start(i){
    const t=samples[i][1];
    let code=String([0,1,2,4,3,5][i%6])+String(i%3)+t;
    for(let n=0;n<Math.min(4,2+Math.floor(i/3));n++) code=turn(code,(i+n)%4,-1-((i+n)%Math.min(3,1+Math.floor(i/3))));
    return code;
  }
  function shuffle(s,goal=''){
    let n=Number.parseInt(s.slice(2),4);
    let v=(n+1+Math.floor(Math.random()*255))%256;
    if(v===parseInt(goal,4))v=(v+1+(v+1===n||v===255&&n===0?1:0))%256;
    return s.slice(0,2)+v.toString(4).padStart(4,'0');
  }
  const decode=(h)=>{
    try{const x=new URLSearchParams(decodeURIComponent(String(h).replace(/^#/,''))).get('p'); return valid(x)?x:null}catch{return null}
  };
  const vkLink=(id,s)=>/^[1-9]\d{0,12}$/.test(id)&&valid(s)?'https://vk.ru/app'+id+'#p='+s:null;
  const engine={palettes,fabrics,samples,initial,valid,turn,matches,start,shuffle,decode,vkLink};
  if(typeof module!=='undefined')module.exports=engine;else root.Patterns=engine;
})(globalThis);

;
// journey.js
/* A chapter has six playable blocks and one keepsake. The first 12 silhouettes
   are from the free workshop. Later patterns have independently generated
   symmetry, size and starting orientation. No random state is stored in a URL. */
(function(root){
  const basic=typeof module==='object'?require('./core.js'):root.Patterns;
  const titles=[
    'Ромашковый луг','Яблоневый сад','Медовая поляна','Голубой ручей','Малиновый чай',
    'Лесная тропка','Ситцевый ветер','Звон капели','Ласточкино гнездо','Солнечный зайчик',
    'Клевер на счастье','Лента рассвета','Сиреневый вечер','Сад за окном','Праздник пионов',
    'Июньская роса','Речная заводь','Земляничный день','Васильковый край','Сенокос',
    'Синие дали','Кружево облаков','Вишни в корзине','Тёплый дождь','Хоровод светлячков',
    'Спелые колосья','Рыжая лисичка','Золотое яблоко','Тыквенный пирог','Листопад',
    'Кленовый вальс','Янтарные бусы','Уютный вечер','Дымок над крышей','Рябиновые бусы',
    'Первый иней','Узор на стекле','Снежное утро','Варежки для двоих','Зимняя почта',
    'Лёд на пруду','Звёздная ночь','Ёлочные огоньки','Тихий снег','Чай с корицей',
    'Капельки света','Подснежники','Весенние письма','Пёстрая ярмарка','Лоскутное тепло'
  ];
  const per=6,total=titles.length*per;
  function rng(seed){return n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}}
  const pool=new Set(),levels=[];
  const mirror=[3,2,1,0],flip=[1,0,3,2];
  function motif(n,idx,r){
    const type=idx%6,half=Math.ceil(n/2),parts=Array.from({length:n*n},()=>r(4));
    let out='';
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const a=Math.min(x,n-1-x),b=Math.min(y,n-1-y);
      let v=parts[b*n+a];
      if(type===0 || type===4){
        v=parts[y*n+a];if(x>=half)v=mirror[v]
      }else if(type===1){
        v=parts[b*n+x];if(y>=half)v=flip[v]
      }else if(type===2){
        const id=y*n+x;v=id*2<n*n?parts[id]:(parts[n*n-id-1]+2)%4
      }else if(type===3){
        v=(parts[(y%3)*n+x]+(y>=3?2:0))%4
      }else{
        if(x>=half)v=mirror[v];if(y>=half)v=flip[v]
      }
      out+=v
    }
    return out
  }
  for(let i=0;i<total;i++){
    const r=rng(279311+52781*i),pos=i%6;
    const n=i<12?2:i<48?3:i<120?4:i<210?5:6;
    let goal=i<12?basic.samples[i][1]:motif(n,i,r);
    for(let retry=0;pool.has(goal);retry++){
      goal=retry<35?motif(n,i,r):Array.from({length:n*n},()=>r(4)).join('')
    }
    pool.add(goal);
    const count=i<12?Math.min(4,2+Math.floor(i/3)):Math.min(n*n,Math.round((.29+.047*pos+Math.min(i/1500,.19))*n*n));
    const cells=Array.from({length:n*n},(_,j)=>j),scramble=goal.split('');
    for(let j=0;j<count;j++){
      const k=cells.splice(r(cells.length),1)[0],step=i<3?1:1+r(i<7?2:3);
      scramble[k]=String((+goal[k]+4-step)%4)
    }
    const palette=[0,1,2,4,3,5][(pos+Math.floor(i/6))%6],fabric=i===0?0:(i+Math.floor(i/5))%3;
    levels.push({id:i,n,goal,start:scramble.join(''),palette,fabric})
  }
  const next=done=>{const set=new Set(done);return levels.findIndex(x=>!set.has(x.id))};
  const solved=(v,t)=>v===t.goal;
  const turn=(v,j)=>v.slice(0,j)+((+v[j]+1)%4)+v.slice(j+1);
  function hint(v,t){const j=[...v].findIndex((a,k)=>a!==t.goal[k]);return j<0?null:{index:j,turns:(+t.goal[j]-v[j]+4)%4}}
  function sanitize(s){
    const known=new Set(Array.isArray(s?.won)?s.won:[]), done=[];
    for(let i=0;i<total && known.has(i);i++)done.push(i);
    const pinned=Number.isInteger(s?.pinned)&&s.pinned>=0&&(s.pinned+1)*per<=done.length?s.pinned:-1;
    const trim=[0,1,2].includes(s?.trim)?s.trim:0;
    const last=s?.progress;
    const stage=last&&Number.isInteger(last.id)&&levels[last.id];
    const progress=stage&&stage.id===next(done)&&typeof last.v==='string'&&last.v.length===stage.goal.length&&/^[0-3]+$/.test(last.v)&&last.v!==stage.goal?{id:stage.id,v:last.v}:null;
    return {won:done,pinned,trim,progress}
  }
  function finish(data,id){
    if(id!==next(data.won)||id<0)return false;
    data.won.push(id);data.progress=null;
    return true
  }
  const engine={titles,levels,per,total,turn,next,hint,solved,sanitize,finish};
  if(typeof module==='object')module.exports=engine;else root.Journey=engine
})(globalThis);

;
// extras.js
/* Each mystery is defined by a rule and a visible source cell for every
   covered patch. No guessing, purchases or changes to the main quest. */
(function(root){
  const J=typeof module==='object'?require('./journey.js'):root.Journey;
  const rules=[
    ['Зеркало','Правая половина отражает левую, как в зеркале.',[3,2,1,0]],
    ['Повтор','Скопируйте левые столбцы направо без поворота.',[0,1,2,3]],
    ['Отражение','Нижняя половина отражает верхнюю, как в воде.',[1,0,3,2]],
    ['Пол-оборота','Мысленно поверните верхнюю половину на 180°.',[2,3,0,1]],
    ['Полосы','Нижние ряды повторяют верхние без поворота.',[0,1,2,3]]
  ];
  const seen=new Set(J.levels.map(t=>t.goal));
  const bonus=J.titles.map((title,c)=>{
    let seed=7417+c*34211;
    const r=k=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return Math.floor(seed*k/4294967296)};
    const type=c%rules.length,[name,rule,op]=rules[type];
    const n=c<15?4:c%3===0?6:c%3===1?4:6;
    const sources=Array.from({length:n*n},(_,j)=>{
      const x=j%n,y=Math.floor(j/n);
      if(type<2)return x<n/2?-1:(type===0?y*n+n-x-1:j-n/2);
      if(y<n/2)return -1;
      return type===2?(n-y-1)*n+x:type===3?n*n-j-1:j-n*n/2
    });
    let goal;
    do{
      const a=[];sources.forEach(k=>a.push(k<0?r(4):op[a[k]]));goal=a.join('')
    }while(seen.has(goal));
    seen.add(goal);
    const all=sources.map((a,i)=>i).filter(i=>sources[i]>=0),mask=[];
    const count=Math.min(all.length,2+Math.floor(c/2));
    while(mask.length<count)mask.push(all.splice(r(all.length),1)[0]);
    const start=Array.from(goal,(g,i)=>
      mask.includes(i)||r(100)<Math.min(50,22+c)?(+g+3-r(c<2?1:3))%4:+g).join('');
    return {bonus:true,id:c,n,goal,start,palette:c%6,fabric:(c+2)%3,name,rule,op,sources,mask}
  });
  const catalogue=[
    ['cat','Рыжик','pal',65,0],['rabbit','Зайка','pal',180,1],['owl','Совушка','pal',360,2],
    ['gram','Патефон','decor',320,3],['jar','Пионы','decor',60,4],['box','Сундучок','decor',150,5],
    ['bow','Алый бант','pin',10,6],['butterfly','Бабочка','pin',85,7],['flower','Подсолнух','pin',235,8],
    ['dots','Горошек','print',25,3],['hearts','Сердечки','print',85,4],['stars','Звёзды','print',130,5],
    ['leaves','Веточки','print',240,6],['ribbons','Ленты','print',375,7],['lace','Кружево','print',545,8],
    ['berry','Вишня','edge',40,'#8e2348'],['blue','Василёк','edge',70,'#31579b'],['sea','Бирюза','edge',115,'#0c8891'],
    ['pink','Пион','edge',170,'#ce6387'],['purple','Ирис','edge',230,'#704d9f'],['night','Полночь','edge',480,'#24244c']
  ].map(([id,label,slot,cost,value])=>({id,label,slot,cost,value}));
  const item=id=>catalogue.find(o=>o.id===id);
  const maxPage=s=>Math.min(J.titles.length-1,Math.floor(s.won.length/J.per));
  const newCoins=(id,star=false)=>star?35:((id+1)%J.per?10:30);
  function balance(s){
    return 10*s.won.length+20*Math.floor(s.won.length/J.per)+35*s.stars.length-s.owned.reduce((sum,id)=>sum+item(id).cost,0)
  }
  function clean(raw,j){
    const c=maxPage(j),list=a=>Array.isArray(a)?[...new Set(a)]:[];
    const stars=list(raw?.stars).filter(x=>Number.isInteger(x)&&x>=0&&x<=c);
    const owned=[],wear={};
    const m=raw?.mystery,t=Number.isInteger(m?.id)&&bonus[m.id];
    const mystery=t&&m.id<=c&&!stars.includes(m.id)&&typeof m.v==='string'&&m.v.length===t.start.length&&/^[0-3]+$/.test(m.v)&&m.v!==t.goal?{id:m.id,v:m.v}:null;
    const state={...j,stars,owned,wear,mystery};
    for(const id of list(raw?.owned)){
      const it=item(id);
      if(it&&balance(state)>=it.cost){
        owned.push(id);
        if(raw?.wear?.[it.slot]===id)wear[it.slot]=id
      }
    }
    return state
  }
  function buy(s,id){
    const it=item(id);
    if(!it||s.owned.includes(id)||balance(s)<it.cost)return false;
    s.owned.push(id);s.wear[it.slot]=id;return true
  }
  function equip(s,id){
    const it=item(id);
    if(!it||!s.owned.includes(id))return false;
    if(s.wear[it.slot]===id)delete s.wear[it.slot];else s.wear[it.slot]=id;
    return true
  }
  function solve(s,t,v){
    if(!t||!J.solved(v,t))return false;
    if(!t.bonus)return J.finish(s,t.id);
    if(t.id>maxPage(s)||s.stars.includes(t.id))return false;
    s.stars.push(t.id);
    if(s.mystery?.id===t.id)s.mystery=null;
    return true
  }
  const api={bonus,catalogue,item,maxPage,newCoins,balance,clean,buy,equip,solve};
  if(typeof module==='object')module.exports=api;else root.Extras=api;
})(globalThis);

;
// platform.js
window.Host=(()=>{
  const url=new URL(location.href), q=url.searchParams;
  const bridge=window.vkBridge;
  const appId=q.get('vk_app_id'), user=q.get('vk_user_id')||'0';
  const native=!!(bridge && Patterns.vkLink(appId,Patterns.initial) && (q.has('vk_platform')||window.parent!==window||window.AndroidBridge||window.webkit?.messageHandlers?.VKWebAppClose));
  const key='atelier_v1',localKey=key+(native?'_'+appId+'_'+user:'_preview');
  const listeners=[];
  const applyConfig=data=>{
    for(const dir of ['top','bottom','left','right']){
      const n=Number(data?.insets?.[dir]); if(Number.isFinite(n)) document.documentElement.style.setProperty('--vk-'+dir,Math.min(180,Math.max(0,n))+'px');
    }
  };
  const emit=hash=>{let s=Patterns.decode(hash);if(s)listeners.forEach(f=>f(s))};
  window.addEventListener('hashchange',()=>emit(location.hash));
  function send(name,args={},ms=4200) {
    return new Promise((ok,no)=>{
      const timer=setTimeout(()=>no(new Error('timeout')),ms);
      bridge.send(name,args).then(ok,no).finally(()=>clearTimeout(timer));
    });
  }
  let ready=Promise.resolve(false), chain=Promise.resolve();
  if(native){
    bridge.subscribe(e=>{
      const d=e.detail||{};
      if(d.type==='VKWebAppUpdateConfig'||d.type==='VKWebAppUpdateInsets')applyConfig(d.data);
      if(d.type==='VKWebAppChangeFragment')emit(d.data?.location);
    });
    ready=send('VKWebAppInit').then(()=>{send('VKWebAppGetConfig').then(applyConfig).catch(()=>{});return true}).catch(()=>false)
  }
  function readLocal(){try{return JSON.parse(localStorage.getItem(localKey))}catch{return null}}
  function writeLocal(value){try{localStorage.setItem(localKey,JSON.stringify(value));return true}catch{return false}}
  async function load(){
    if(!await ready)return null;
    try{const answer=await send('VKWebAppStorageGet',{keys:[key]});return JSON.parse(answer.keys[0].value)}catch{return null}
  }
  function save(data){
    const local=writeLocal(data),value=JSON.stringify(data);
    chain=chain.catch(()=>false).then(async()=>{
      if(!await ready)return local?'local':'session';
      try{await send('VKWebAppStorageSet',{key,value});return 'cloud'}catch{return local?'local':'session'}
    });
    return chain
  }
  function link(s){return native?Patterns.vkLink(appId,s):url.origin+url.pathname+'#p='+s}
  async function copy(str){
    if(native){try{await send('VKWebAppCopyText',{text:str});return true}catch{}}
    try{await navigator.clipboard.writeText(str);return true}catch{return false}
  }
  async function share(s){
    if(native){try{await send('VKWebAppShare',{link:link(s)},60000);return 'dialog'}catch{return 'fallback'}}
    return 'fallback'
  }
  return {native,initial:Patterns.decode(url.hash),watch:f=>listeners.push(f),readLocal,writeLocal,load,save,link,share,copy}
})();

;
// fabric.js
/* Textiles are painted once at a fixed resolution, then reused for the board, swatches and export. */
window.Cloth=(()=>{
  const {palettes}=Patterns, size=480, cache=new Map();
  function canvas(w=size){const el=document.createElement('canvas');el.width=el.height=w;return el}
  function seed(n){return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)}
  function oval(c,x,y,rx,ry,r,color){
    c.fillStyle=color;c.beginPath();c.ellipse(x,y,rx,ry,r,0,Math.PI*2);c.fill();
  }
  function line(c,x,y,xx,yy,col,w){
    c.lineWidth=w;c.strokeStyle=col;c.beginPath();c.moveTo(x,y);c.lineTo(xx,yy);c.stroke()
  }
  function daisy(c,x,y,r,n,col,heart){
    for(let i=0;i<n;i++){
      const a=i*Math.PI*2/n;
      oval(c,x+Math.cos(a)*r*.58,y+Math.sin(a)*r*.58,r*.52,r*.23,a,col)
    }
    oval(c,x,y,r*.33,r*.33,0,heart)
  }
  function flower(c,x,y,k,light,cols){
    const [,base,,gold,pink]=cols;
    c.save(); c.translate(x,y);c.rotate(k*1.14);c.scale(.7+.1*(k%5),.7+.1*(k%5));
    const leaf=light?'#72876a92':'#ccd998bf';
    line(c,0,0,25,-25,leaf,1.8);
    line(c,3,-3,-9,-24,leaf,1.8);
    oval(c,21,-14,8,3,-.08,leaf);oval(c,11,-18,8,3,-1.51,leaf);
    oval(c,-10,-14,8,3,.44,leaf);oval(c,0,-18,6,3,-.95,leaf);
    daisy(c,26,-26,6,5,light?base:gold,'#fff6db');
    daisy(c,-10,-25,4,5,light?'#bd7963':'#ffb9a2',gold);
    daisy(c,0,0,14,9,light?base:'#fff2d6',light?'#e1a34b':'#df983e');
    daisy(c,17,6,8,5,light?'#dc966e':pink,light?'#fff5da':gold);
    c.restore()
  }
  function cloth(c,p,f,light){
    const cols=palettes[p],rnd=seed(6548+light*126);
    c.fillStyle=cols[1+light];c.fillRect(0,0,size,size);
    if(f>=3){
      const ink=light?cols[1]:'#fff2d6';
      c.save();c.globalAlpha=light?.53:.87;c.fillStyle=ink;
      for(let y=-1;y<10;y++)for(let x=-1;x<10;x++){
        const a=x*60+15+(y%2)*30,b=y*60+15;
        if(f===3)oval(c,a,b,10,10,0,ink);
        if(f===4){
          c.beginPath();c.moveTo(a,b+14);c.bezierCurveTo(a-39,b-11,a-9,b-26,a,b-9);
          c.bezierCurveTo(a+9,b-26,a+39,b-11,a,b+14);c.fill()
        }
        if(f===5){
          c.beginPath();
          for(let k=0;k<10;k++){const t=k*Math.PI/5-Math.PI/2,r=k%2?7:16;c.lineTo(a+r*Math.cos(t),b+r*Math.sin(t))}
          c.closePath();c.fill();oval(c,a+24,b+10,2.7,2.7,0,ink)
        }
        if(f===6){
          line(c,a-9,b+18,a+11,b-16,ink,2.2);
          oval(c,a-3,b-5,4,10,-.4,ink);oval(c,a+6,b+4,10,4,-.17,ink);oval(c,a+10,b-13,5,9,.65,ink)
        }
        if(f===8){
          c.strokeStyle=ink;c.lineWidth=2.8;c.beginPath();c.arc(a,b,32,0,Math.PI*2);c.stroke();
          daisy(c,a,b,13,7,ink,cols[3])
        }
      }
      if(f===7)for(let k=-500;k<520;k+=48){
        line(c,k,0,k+480,480,ink,11);line(c,k+13,0,k+493,480,ink,2.5)
      }
      c.restore()
    }
    if(f===0){
      if(light){
        c.fillStyle='rgba(255,244,218,.35)';c.fillRect(0,0,size,size)
      }
      for(let y=-1;y<8;y++)for(let x=-1;x<8;x++){
        const a=x*88+(y%2)*44+rnd()*14,b=y*78+rnd()*14;
        c.globalAlpha=light?.58:.93;
        flower(c,a,b,Math.floor(rnd()*8),light,cols);
        c.globalAlpha=light?.6:.87;
        daisy(c,a+38,b+9,4.7,5,light?cols[1]:'#fff3df',cols[3]);
        oval(c,a+10,b+39,2.4,2.4,0,light?cols[1]:'#ffdf9c');
        oval(c,a+54,b-28,2.2,2.2,0,light?cols[1]:'#ffdcbd');
      }
      c.globalAlpha=1
    }
    if(f===1){
      c.fillStyle=light?'#fffae39c':'#fff8dd63';
      for(let i=0;i<size;i+=48){c.fillRect(i,0,24,size);c.fillRect(0,i,size,24)}
      for(let i=0;i<size;i+=48){
        line(c,i+12,0,i+12,size,cols[1]+'55',2);
        line(c,0,i+12,size,i+12,cols[1]+'55',2)
      }
    }
  }
  function weave(c){
    const img=c.getImageData(0,0,size,size),a=img.data,r=seed(112);
    const warp=Array.from({length:size},()=>r()*9);
    for(let y=0;y<size;y++){
      const row=r()*8, wobble=Math.sin(y/36)*.38;
      for(let x=0;x<size;x++){
        const u=(x+wobble)*Math.PI/2, v=(y+Math.cos(x/53)*.39)*Math.PI/2;
        const light= .86+ .085*Math.sin(u)*Math.cos(v)+.032*(Math.cos(u)-Math.sin(v))+(warp[x]+row+r()*14)*.008;
        const i=(y*size+x)*4;
        for(let ch=0;ch<3;ch++)a[i+ch]=a[i+ch]*light+r()*9-2
      }
    }
    c.putImageData(img,0,0)
  }
  function seam(c,dark){
    c.save(); c.lineJoin='round'; c.lineCap='round';
    c.beginPath();c.moveTo(13,13);c.lineTo(13,size-13);c.lineTo(size-13,size-13);c.closePath();
    c.setLineDash([9,8]);c.lineWidth=3.6;
    c.strokeStyle='rgba(76,38,19,.33)';c.stroke();c.translate(0,-1.4);
    c.lineWidth=2.4;c.strokeStyle=dark?'#fff6d8e6':'#fff8d9ed';c.stroke();c.restore()
  }
  function block(p,f){
    const id=p+'-'+f;
    if(cache.has(id))return cache.get(id);
    const el=canvas(),c=el.getContext('2d',{willReadFrequently:true});
    cloth(c,p,+f,1);
    c.save();c.beginPath();c.moveTo(0,0);c.lineTo(size,size);c.lineTo(0,size);c.closePath();c.clip();cloth(c,p,+f,0);c.restore();
    weave(c);const a=size;
    for(let i=0;i<4;i++){
      const g=c.createLinearGradient(0,0,22,0);g.addColorStop(0,'#2c160e65');g.addColorStop(.24,'#2c160e1e');g.addColorStop(.72,'#fff8d516');g.addColorStop(1,'#fff8d500');c.fillStyle=g;c.fillRect(0,0,22,a);c.translate(a,0);c.rotate(Math.PI/2)
    }
    line(c,0,0,a,a,'#00000012',8);line(c,0,0,a,a,'#28190977',2);
    line(c,3,0,a,a-3,'#ffffe985',2);
    seam(c,true);c.translate(a,a);c.rotate(Math.PI);seam(c,false);
    if(cache.size>=9)cache.delete(cache.keys().next().value);
    cache.set(id,el);return el
  }
  function swatch(p,f,kind){
    const el=canvas(128),c=el.getContext('2d');const factor=kind==='swatch'?1:.58;
    c.scale(.27/factor,.27/factor);
    cloth(c,p,f,1);c.beginPath();c.moveTo(0,0);c.lineTo(size,size);c.lineTo(0,size);c.closePath();c.clip();cloth(c,p,f,0);
    return el
  }
  function tile(c,b,x,y,w,r){
    c.save();c.translate(x+w/2,y+w/2);c.rotate(r*Math.PI/2);c.drawImage(b,-w/2,-w/2,w+.35,w+.35);c.restore()
  }
  function quilt(code,reps=1,layout=0,w=960,bind=false){
    const el=canvas(w),c=el.getContext('2d'),pad=bind?Math.round(w*.022):0;
    const b=block(+code[0],+code[1]);
    const n=reps*2,s=(w-2*pad)/n;
    c.fillStyle=palettes[code[0]][1];c.fillRect(0,0,w,w);c.imageSmoothingQuality='high';
    if(bind){
      c.strokeStyle='#ffedd3';c.lineWidth=w*.002;c.setLineDash([w*.007,w*.005]);c.strokeRect(pad*.5,pad*.5,w-pad,w-pad);
    }
    for(let y=0;y<reps;y++)for(let x=0;x<reps;x++){
      c.save();c.translate(pad+(2*x+1)*s,pad+(2*y+1)*s);
      if(layout===1)c.scale(x%2?-1:1,y%2?-1:1);
      if(layout===2)c.rotate(((y%2)*2+(x%2))*Math.PI/2);
      for(let i=0;i<4;i++)tile(c,b,(i%2-1)*s,((i>>1)-1)*s,s,+code[i+2]);
      c.restore()
    }
    return el
  }
  return {block,swatch,quilt};
})();

;
// studio.js
'use strict';
const $=s=>document.querySelector(s), make=(tag,cls='',text='')=>{
  const el=document.createElement(tag);el.className=cls;el.textContent=text;return el
};
const icons={
  sound:'<path d="M8 17V5l12-3v12M8 9l12-3"/><ellipse cx="5" cy="18" rx="3.3" ry="2.65" fill="currentColor"/><ellipse cx="17" cy="15" rx="3.3" ry="2.65" fill="currentColor"/>',
  full:'<path d="M3 9V4h5M16 4h5v5M3 15v5h5m8 0h5v-5"/>',
  shrink:'<path d="M8 3v6H2m20 0h-6V3m-8 18v-6H2m20 0h-6v6"/>',
  map:'<path d="m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17"/>',
  home:'<path d="M2 11 12 2l10 9m-17-2v12h14V9M10 21v-7h4v7"/>',
  spool:'<path d="m4 8 4-5 13 11-4 5ZM8 3l-2-2m15 13 2 2M4 8 2 6m15 13 2 2M7 10l5-4m-2 7 5-4m-2 6 5-4M7 11 3 15q-4 4 2 6h6"/>',
  prev:'<path d="m15 5-7 7 7 7" stroke-width="2.5"/>',
  next:'<path d="m9 5 7 7-7 7" stroke-width="2.5"/>',
  restart:'<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7"/>',
  lock:'<rect x="5" y="10" width="14" height="11" rx="3" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke-width="2.5"/><path d="M12 15v2" stroke="#fff9ed"/>',
  tick:'<path d="m4 12 5 5L20 6" stroke-width="3"/>',
  play:'<path d="M6 4q0-2 2-1l13 8q2 1 0 2L8 21q-2 1-2-1Z" stroke="none" fill="currentColor"/>',
  book:'<path d="M5 4a2 2 0 0 1 2-2h12v17H7a2 2 0 0 0 0 4h12M5 4v17m13-2v4"/><path d="M12 14c-6-4-3-8 0-5 3-3 6 1 0 5Z"/>',
  help:'<path d="M8 8a4.05 4.05 0 1 1 6 3.5c-1.6.9-2 1.5-2 3M12 19h.01" stroke-width="2.3"/>',
  heart:'<path d="M20.7 5.7C18.4 3.4 14.5 3.8 12 7c-2.5-3.2-6.4-3.6-8.7-1.3C-1 10 5 16.3 12 21c7-4.7 13-11 8.7-15.3Z"/>',
  spark:'<path d="M10 3c0 7 3 9 8 9-5 0-8 2-8 9 0-7-3-9-8-9 5 0 8-2 8-9ZM19 2v6m-3-3h6m-2 12v4m-2-2h4"/>',
  blocks:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  undo:'<path d="M8 5 3 10l5 5M3 10h11a6 6 0 1 1 0 12" transform="translate(0 -2)"/>',
  redo:'<path d="m16 5 5 5-5 5m5-5H10a6 6 0 1 0 0 12" transform="translate(0 -2)"/>',
  shuffle:'<path d="M3 6h2c6 0 8 12 14 12h2M3 18h2c2 0 3.5-1.4 5-3.5M14 9.5C15.5 7.4 17 6 19 6h2m-3-3 3 3-3 3m0 6 3 3-3 3"/>',
  quilt:'<rect x="2.8" y="2.8" width="18.4" height="18.4" rx="2"/><path d="M12 3 3 12l9 9 9-9-9-9Zm0 0v18m-9-9h18"/>',
  bulb:'<path d="M9 17c0-3-4-4.6-4-9a7 7 0 0 1 14 0c0 4.4-4 6-4 9ZM10 21h4"/>',
  x:'<path d="m6 6 12 12M18 6 6 18"/>',
  download:'<path d="M12 2v13m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  share:'<circle cx="6" cy="12" r="3"/><circle cx="18" cy="5" r="3"/><circle cx="18" cy="19" r="3"/><path d="m9 10.5 6-4m-6 7 6 4"/>'
};
function icon(el,name){
  el.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[name]+'</svg>')
}
document.querySelectorAll('[data-icon]').forEach(el=>icon(el,el.dataset.icon));
function btn(label,fn,cls='',ic){
  const el=make('button',cls,label);if(ic)icon(el,ic);el.onclick=fn;return el
}
const {palettes,fabrics,samples,valid,turn,matches,initial,shuffle}=Patterns;
const modal=$('#modal'),inside=$('#body'),board=$('#board');
let toastTimer, pngUrl;
function cleanupImage(){if(pngUrl){URL.revokeObjectURL(pngUrl);pngUrl=null}}
modal.addEventListener('close',()=>{if(!modal.open)cleanupImage()});
function notify(msg){
  clearTimeout(toastTimer);
  const el=$('#toast');el.textContent=msg;el.classList.add('shown');toastTimer=setTimeout(()=>el.classList.remove('shown'),2600)
}
function close(){modal.close()}
function dialog(title,...children){
  cleanupImage();$('#modalTitle').textContent=title;inside.replaceChildren(...children);
  if(!modal.open)modal.showModal();
  modal.scrollTop=0;$('#close').focus({preventScroll:true})
}
modal.onclick=e=>{if(e.target===modal)close()};$('#close').onclick=close;
const press=(el,on)=>el.setAttribute('aria-pressed',String(!!on));
const p=(s,cls='')=>make('p',cls,s);
const clean=data=>({
  ...Extras.clean(data,Journey.sanitize(data)),
  designs:[...new Set((Array.isArray(data?.designs)?data.designs:[]).filter(valid))].slice(0,30),
  done:[...new Set((Array.isArray(data?.done)?data.done:[]).filter(x=>Number.isInteger(x)&&samples[x]))],
  t:Number.isSafeInteger(data?.t)?data.t:0
});
let saved=clean(Host.readLocal());
let draft=Host.initial||initial,code=draft,challenge=-1,previous=[],future=[],hint=-1,changes=0;
let memory=null, rememberedLevel=0, freeHistory=null;
const goal=()=>samples[challenge]?.[1];
function refreshSaved(){
  const n=saved.designs.length;
  $('#count').hidden=n===0;$('#count').textContent=n;
  const marked=saved.designs.includes(code);
  press($('#save'),marked);
  $('#save').setAttribute('aria-label',marked?'Убрать узор из альбома':'Сохранить узор');
  $('#save').title=$('#save').getAttribute('aria-label')
}
function persist(msg){
  window.Boutique?.refresh();
  saved.t=Date.now();changes++;
  const stamp=changes,action=Host.save(saved);
  if(msg)notify(msg);
  action.then(status=>{
    if(stamp!==changes)return;
    if(status==='session')notify('Сохранено только до закрытия страницы');
    else if(status==='local'&&Host.native)notify('Сохранено только на этом устройстве')
  });
}
Host.load().then(remote=>{
  if(!remote)return;
  const cloud=clean(remote);
  if(!changes&&cloud.t>saved.t){saved=cloud;Host.writeLocal(saved);refreshSaved();window.dispatchEvent(new Event("albumready"));if(modal.open&&$('#collection'))album()}
  else if(!changes&&cloud.t<saved.t)Host.save(saved);
});
function bookmark(){
  const i=saved.designs.indexOf(code);
  if(i>=0)saved.designs.splice(i,1);
  else if(saved.designs.length>=30){album('Альбом заполнен. Удалите один из 30 узоров.');return}
  else saved.designs.unshift(code);
  refreshSaved();persist(i>=0?'Узор убран из альбома':'Узор сохранён в «Мои узоры»')
}
$('#save').onclick=bookmark;
const tiles=Array.from({length:4},(_,i)=>{
  const el=btn('',()=>edit(turn(code,i)),'tile');
  el.setAttribute('aria-label','Повернуть лоскут '+(i+1));const c=make('canvas');c.width=c.height=480;el.append(c);board.append(el);
  return {el,c,r:0}
});
const hues=palettes.map(([name],i)=>{
  const el=btn(name,()=>edit(String(i)+code.slice(1)));$('#colors').append(el);
  el.prepend(Cloth.swatch(i,0,'swatch'));return el
});
const prints=fabrics.slice(0,3).map((name,i)=>{
  const el=btn(name,()=>edit(code[0]+i+code.slice(2)));$('#prints').append(el);return el
});
const special=btn('',()=>{const f=Number(special.dataset.index);if(f>=3)edit(code[0]+f+code.slice(2))});
special.id='special';special.hidden=true;$('#prints').append(special);
function updateSpecial(){
  const f=+code[1]>2?+code[1]:Extras.item(saved.wear.print)?.value;
  special.hidden=!f;
  if(!f)return;
  special.dataset.index=f;special.title=fabrics[f];
  special.setAttribute('aria-label',fabrics[f]);press(special,+code[1]===f);
  if(special.dataset.sig!==code[0]+':'+f){
    special.dataset.sig=code[0]+':'+f;
    special.replaceChildren(Cloth.swatch(+code[0],f,'print'))
  }
}
const tips=[
  'Попробуйте «Лён». Без цветочков легче разглядеть линии узора.',
  'Малина и зелень. Какой цвет вы замечаете первым?',
  'Сравните этот узор с «Морем». Как изменилось настроение?',
  'Переключите «Сирень» на «Лес». Где узор кажется мягче?',
  'Попробуйте собрать из зелёных треугольников один большой ромб.',
  'Теперь выберите «Море». Чувствуете разницу между двумя оттенками?'
];
const opening=$('#tip').textContent;
let rendered='',rewardTimer;
function advice(){
  if(!previous.length){$('#tip').textContent=opening;return}
  const before=previous[previous.length-1];
  let msg='Сшейте одеяло и посмотрите, как повторяется ваш рисунок.';
  if(before[0]!==code[0])msg=tips[+code[0]];
  else if(before[1]!==code[1])msg=+code[1]>2?'Ткань «'+fabrics[+code[1]]+'». Попробуйте её в разных палитрах.':['Попробуйте сменить палитру. У цветов тоже поменяется оттенок.','Сравните клетку с цветочками. В каком узоре лучше видны швы?','На однотонной ткани проще заметить, как сходятся уголки.'][code[1]];
  else if(code.endsWith('3021'))msg='В центре получился ромб! Посмотрите, как он повторится в одеяле.';
  else if(code.endsWith('0132')||code.endsWith('2310'))msg='Видите вертушку? Теперь попробуйте поменять только цвет.';
  else if(previous.length===1)msg='А теперь поменяйте только цвет. Какой вариант вам ближе?';
  $('#tip').textContent=msg
}
function render(){
  const changed=rendered.slice(0,2)!==code.slice(0,2);
  if(changed){
    const block=Cloth.block(+code[0],+code[1]);
    tiles.forEach(t=>t.c.getContext('2d').drawImage(block,0,0));
    prints.forEach((b,i)=>{b.querySelector('canvas')?.remove();b.prepend(Cloth.swatch(+code[0],i,'print'))})
  }
  tiles.forEach((t,i)=>{
    const goalR=+code[i+2];
    let delta=(goalR-t.r%4+4)%4;
    if(delta===3)delta=-1;
    t.r+=delta;t.c.style.transform='rotate('+(90*t.r)+'deg)';
    t.el.classList.toggle('marked',hint===i);
    t.el.setAttribute('aria-label','Лоскут '+(i+1)+', тёмный угол '+['слева внизу','слева вверху','справа вверху','справа внизу'][goalR]+'. Повернуть на четверть оборота')
  });
  rendered=code;
  hues.forEach((el,i)=>press(el,i===+code[0]));
  prints.forEach((el,i)=>press(el,i===+code[1]));updateSpecial();
  $('#undo').disabled=!previous.length;$('#redo').disabled=!future.length;
  press($('#free'),challenge===-1);press($('#puzzle'),challenge!==-1);
  $('.advice').hidden=challenge>=0;$('#challenge').hidden=challenge<0;
  if(challenge>=0){
    const score=matches(code,goal());
    $('#target').replaceChildren(Cloth.quilt(code.slice(0,2)+goal(),1,0,220));
    $('#score').textContent=score===4?'Узор собран!':'Совпало '+score+' из 4';
    $('#levelname').textContent=samples[challenge][0];
    $('#levels').textContent=(challenge+1)+' / '+samples.length+' ▾';
    $('#levels').setAttribute('aria-label','Выбрать образец. Сейчас '+(challenge+1)+' из '+samples.length);
    $('#hint').disabled=score===4
  }else {draft=code;advice()}
  refreshSaved()
}
function reset(s){clearTimeout(rewardTimer);code=s;previous=[];future=[];hint=-1;render()}
function check(){
  clearTimeout(rewardTimer);
  if(challenge<0||matches(code,goal())<4)return;
  if(!saved.done.includes(challenge)){saved.done.push(challenge);persist()}
  rewardTimer=setTimeout(()=>{if(!modal.open)success()},390)
}
function edit(next){
  if(next===code)return;
  previous.push(code);if(previous.length>100)previous.shift();
  future=[];hint=-1;code=next;render();check()
}
function historyMove(from,to){
  if(!from.length)return;to.push(code);code=from.pop();hint=-1;render();check()
}
$('#undo').onclick=()=>historyMove(previous,future);
$('#redo').onclick=()=>historyMove(future,previous);
$('#shuffle').onclick=()=>edit(shuffle(code,goal()));
function start(i){
  close();challenge=i;rememberedLevel=i;memory=null;reset(Patterns.start(i))
}
function backToFree(s){
  if(document.body.dataset.view!=="studio")window.showStudio?.();
  if(challenge>=0){rememberedLevel=challenge;memory={code,previous,future}}
  close();challenge=-1;
  if(!s&&freeHistory){code=draft;hint=-1;({previous,future}=freeHistory);freeHistory=null;render()}
  else{freeHistory=null;reset(s||draft)}
}
$('#free').onclick=()=>{if(challenge!==-1)backToFree()};
$('#puzzle').onclick=()=>{
  if(challenge!==-1){levels();return}
  freeHistory={previous,future};
  if(memory){
    challenge=rememberedLevel;({code,previous,future}=memory);memory=null;hint=-1;render()
  }else start(saved.done.length===samples.length?0:samples.findIndex((_,i)=>!saved.done.includes(i)))
};
$('#hint').onclick=()=>{
  hint=Array.from(goal()).findIndex((g,i)=>code[i+2]!==g);render();
  if(hint!==-1){const n=(+goal()[hint]-code[hint+2]+4)%4;notify('Поверните выделенный лоскут '+n+(n===1?' раз':' раза'))}
};
$('#target').onclick=()=>{
  if(matches(code,goal())===4){success();return}
  const out=make('div','result');out.append(Cloth.quilt(code.slice(0,2)+goal(),1,0,640));
  dialog(samples[challenge][0],out,p('Поверните четыре лоскута так, чтобы получился этот рисунок.'),btn('К игре',close,'primary'),btn('Все образцы',levels,'basic'))
};
function levels(){
  const list=make('div','gallery');
  samples.forEach(([name,g],i)=>{
    const b=btn(name,()=>start(i));b.prepend(Cloth.quilt(Patterns.start(i).slice(0,2)+g,1,0,182));
    if(saved.done.includes(i)){b.append(make('small','','✓'));b.setAttribute('aria-label',name+', собрано')}
    list.append(b)
  });
  dialog('Выберите образец',p('Собрано '+saved.done.length+' из '+samples.length,'note'),list)
}
$('#levels').onclick=levels;
function success(){
  const face=make('div','face');face.style.backgroundPosition='50% 95%';
  const next=Array.from({length:samples.length},(_,i)=>(challenge+i+1)%samples.length).find(i=>!saved.done.includes(i));
  dialog(next===undefined?'Все узоры собраны!':'Получилось!',face,p('«'+samples[challenge][0]+'» готов. Собрано '+saved.done.length+' из '+samples.length+'.'),
    btn(next===undefined?'Выбрать образец':'Следующий образец',()=>next===undefined?levels():start(next),'primary'),
    btn('Сшить одеяло',()=>sew(),'outlined','quilt'),
    btn('Оставить в свободной игре',()=>backToFree(code),'basic'))
}
function album(message=''){
  const list=make('div','gallery');list.id='collection';
  const children=[];
  if(message)children.push(p(message));
  if(!saved.designs.length){
    const face=make('div','face');face.style.backgroundPosition='100% 0%';
    children.push(face,p('Здесь будут ваши узоры. Нажмите на сердечко рядом с кнопкой «Сшить одеяло», чтобы сохранить понравившийся рисунок.'))
  }else saved.designs.forEach((s,i)=>{
    const cell=make('div'),op=btn(palettes[s[0]][0],()=>backToFree(s));
    op.setAttribute('aria-label','Открыть узор '+(i+1)+', '+palettes[s[0]][0]);
    op.prepend(Cloth.quilt(s,1,0,200));
    const del=btn('Удалить',()=>{
      const out=make('div','result');out.append(Cloth.quilt(s,1,0,460));
      dialog('Удалить узор?',out,btn('Удалить из альбома',()=>{saved.designs=saved.designs.filter(x=>x!==s);persist();refreshSaved();album()},'outlined'),btn('Оставить',()=>album(),'basic'))
    },'del');
    cell.append(op,del);list.append(cell)
  });
  children.push(list);
  const label=make('div','join','Открыть узор по коду'),field=make('div','field'),input=make('input'),status=p('','note');
  input.placeholder='Шесть цифр';input.inputMode='numeric';input.maxLength=6;input.setAttribute('aria-label','Код узора');
  status.setAttribute('role','status');
  const op=btn('Открыть',()=>{
    if(valid(input.value))backToFree(input.value);
    else status.textContent='Код не подходит. Проверьте все шесть цифр.'
  });
  input.onkeydown=e=>{if(e.key==='Enter')op.click()};
  field.append(input,op);children.push(label,field,status);
  dialog('Мои узоры',...children)
}
$('#shelf').onclick=()=>album();
$('#help').onclick=()=>{
  if(document.body.dataset.view!=='studio'){window.journeyHelp();return}
  const how=make('ol');
  for(const s of ['Коснитесь лоскутка, чтобы повернуть его на четверть оборота. Стрелки под блоком отменяют и возвращают ход.',
    'Выберите палитру и ткань. Нажмите на сердечко, чтобы положить узор в альбом.',
    'В режиме «По образцу» повторите маленький рисунок. Нажмите на него для увеличения, на лампочку — для подсказки.',
    'Нажмите «Сшить одеяло», чтобы увидеть узор целиком и сохранить картинку.']){
      how.append(make('li','',s))
  }
  dialog('Как играть',how,p(Host.native?'Узоры сохраняются в приложении. Если ВК недоступен, останется копия на устройстве.':'Альбом хранится в этом браузере. В «Моих узорах» можно ввести код другого рисунка.','note'),btn('Понятно',close,'primary'))
};
function sharePanel(s,layout){
  const field=make('div','field'),input=make('input'),status=p('','note');
  input.value=Host.link(s);input.readOnly=true;
  input.setAttribute('aria-label','Ссылка на узор');input.onclick=()=>input.select();
  const copy=btn('Копировать',async()=>{
    if(await Host.copy(input.value))status.textContent='Ссылка скопирована';
    else{input.focus();input.select();status.textContent='Скопируйте выделенный текст вручную.'}
  });
  field.append(input,copy);
  dialog('Ссылка на узор',
    p('По ссылке откроется ваш лоскутный блок. Код узора — '+s+'.'),
    field,status,btn('К одеялу',()=>sew(layout),'basic'))
}
function sew(layout=0){
  const s=code,output=make('div','result'),modes=make('div','modes'),status=p('','note');
  const img=make('img');img.alt='Ваше одеяло';output.append(img);
  let revision=0;
  const download=make('a','primary export','Сохранить PNG');icon(download,'download');
  download.onclick=()=>{status.textContent='Если загрузка не началась, удерживайте картинку и выберите сохранение.'};
  const draw=i=>{
    const v=++revision;layout=i;
    [...modes.children].forEach((el,j)=>press(el,i===j));
    download.removeAttribute('href');download.setAttribute('aria-disabled','true');
    status.textContent='';
    const pic=Cloth.quilt(s,4,i,1536,true);
    pic.toBlob(blob=>{
      if(v!==revision||!output.isConnected||!modal.open)return;
      cleanupImage();
      img.src=blob?(pngUrl=URL.createObjectURL(blob)):pic.toDataURL('image/png');
      download.href=img.src;download.download='Loskutinka-'+s+'-'+layout+'.png';
      download.removeAttribute('aria-disabled');
    },'image/png');
  };
  ['Повтор','Зеркало','Повороты'].forEach((name,i)=>modes.append(btn(name,()=>draw(i))));
  const sharing=btn('Поделиться узором',async()=>{
    sharing.disabled=true;
    const r=await Host.share(s);sharing.disabled=false;
    if(modal.open&&sharing.isConnected&&r==='fallback')sharePanel(s,layout)
  },'outlined','share');
  dialog('Ваше одеяло',output,modes,download,sharing,status,btn('Вернуться к узору',close,'basic'));
  draw(layout)
}
$('#sew').onclick=()=>sew();
Host.watch(s=>{backToFree(s);notify('Узор открыт')});
render();

;
// sound.js
'use strict';
// Sound is unlocked only by a real gesture. No external streams or tracking.
window.AtelierSound=(()=>{
  const music={linen:'Льняное утро',porch:'На веранде',snow:'Снежная шкатулка',night:'Свет в окне'};
  const nature={orchard:'Сад и птицы',water:'Ручей',rain:'Дождь по крыше',hearth:'Треск камина'};
  const prefs={music:52,nature:22,touch:66,muted:false,tune:'auto',place:'auto'};
  const key='atelier_audio_v1';
  try{
    const v=JSON.parse(localStorage.getItem(key))||{};
    for(const k of ['music','nature','touch'])if(Number.isInteger(v[k])&&v[k]>=0&&v[k]<=100)prefs[k]=v[k];
    if(Object.hasOwn(music,v.tune))prefs.tune=v.tune;
    if(Object.hasOwn(nature,v.place))prefs.place=v.place;
    prefs.muted=v.muted===true
  }catch{}
  const store=()=>{try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}};
  let ctx,bus,foley,analyser,chapter=0,song=0,broken=false;
  const tracks={},rand=Math.random;
  const place=()=>prefs.place!=='auto'?prefs.place:chapter===-1||(chapter>=35&&chapter<=43)?'hearth':[3,7,15,16,20,40,45].includes(chapter)?'water':([23,32,33,44].includes(chapter)?'rain':'orchard');
  const tune=()=>prefs.tune==='auto'?Object.keys(music)[song]:prefs.tune;
  function volume(node,to,t=.08){node.gain.setTargetAtTime(to,ctx.currentTime,t)}
  function iconState(){
    const m=document.querySelector('#audio');
    const off=prefs.muted||!(prefs.music||prefs.touch||prefs.nature);
    m.classList.toggle('silent',off);m.title=off?'Звук выключен':'Музыка и звуки';
    const b=document.querySelector('#muteAll');
    if(b){b.textContent=off?'Включить звук':'Выключить весь звук';press(b,!off)}
  }
  async function load(kind,id){
    const channel=tracks[kind];
    if(channel.id===id)return;
    const prev=channel.source;
    if(prev){
      prev.onended=null;volume(channel.fade,0,.135);
      prev.stop(ctx.currentTime+.8);channel.source=null
    }
    channel.ctrl?.abort();channel.id=id;
    if(!id)return;
    const ctrl=channel.ctrl=new AbortController();
    try{
      const data=await fetch(''+id+'.mp3',{signal:ctrl.signal});
      if(!data.ok)throw Error('audio');
      const buf=await ctx.decodeAudioData(await data.arrayBuffer());
      if(ctrl.signal.aborted)return;
      const src=channel.source=ctx.createBufferSource(),fade=channel.fade=ctx.createGain();
      src.buffer=buf;src.connect(fade).connect(channel.gain);
      fade.gain.value=0;volume(fade,1,.28);
      src.loop=kind==='nature'||prefs.tune!=='auto';
      if(!src.loop){
        src.onended=()=>{
          if(channel.source!==src)return;
          channel.source=null;channel.id=null;
          song=(song+1)%Object.keys(music).length;
          sync()
        }
      }
      src.start()
    }catch(err){
      if(ctrl.signal.aborted)return;
      channel.id=null;
      notify('Не удалось загрузить звук. Попробуйте выбрать мелодию ещё раз.')
    }
  }
  function sync(){
    iconState();
    if(!ctx)return;
    volume(bus,prefs.muted?0:.93,.025);
    volume(foley,prefs.touch/100,.025);
    for(const name of ['music','nature']){
      const ch=tracks[name];
      volume(ch.gain,prefs[name]/100*(name==='music'?.94:.8));
      if(!prefs.muted)load(name,!prefs[name]?null:name==='music'?tune():place());
    }
    const now=document.querySelector('#playing');
    if(now)now.textContent=prefs.muted?'Звук выключен':[prefs.music?music[tune()]:'',prefs.nature?nature[place()]:''].filter(Boolean).join('  ·  ')||(prefs.touch?'Только звуки игры':'Звук выключен')
  }
  function unlock(){
    if(!ctx&&!broken){
      try{
        const Audio=window.AudioContext||window.webkitAudioContext;
        ctx=new Audio();
        bus=ctx.createGain();analyser=ctx.createAnalyser();analyser.fftSize=1024;bus.connect(analyser).connect(ctx.destination);
        foley=ctx.createGain();foley.connect(bus);
        for(const k of ['music','nature']){const gain=ctx.createGain();gain.gain.value=0;gain.connect(bus);tracks[k]={gain}}
        sync()
      }catch{broken=true;return}
    }
    if(ctx&&ctx.state!=='running'&&!document.hidden)ctx.resume().catch(()=>{})
  }
  function note(frequency,amp,length,delay=0,slide=1){
    const time=ctx.currentTime+delay, v=ctx.createGain(), o=ctx.createOscillator();
    o.frequency.setValueAtTime(frequency,time);
    o.frequency.exponentialRampToValueAtTime(frequency*slide,time+length*.64);
    v.gain.setValueAtTime(.00001,time);v.gain.exponentialRampToValueAtTime(amp,time+.006);
    v.gain.exponentialRampToValueAtTime(.00001,time+length);
    o.connect(v).connect(foley);o.start(time);o.stop(time+length+.02)
  }
  function cloth(duration,amp,cut,delay=0){
    const time=ctx.currentTime+delay,src=ctx.createBufferSource(),b=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate);
    const x=b.getChannelData(0),phase=rand()*6;
    for(let i=0;i<x.length;i++){
      const u=i/x.length;
      x[i]=(rand()*2-1)*Math.pow(Math.sin(Math.PI*u),1.6)*(.74+.20*Math.sin(56*u+phase)+.06*Math.sin(350*u))*amp
    }
    const filter=ctx.createBiquadFilter();filter.type='bandpass';filter.Q.value=.72;
    filter.frequency.setValueAtTime(cut,time);filter.frequency.exponentialRampToValueAtTime(cut*.47,time+duration);
    src.buffer=b;src.connect(filter).connect(foley);src.start(time)
  }
  function fx(type){
    if(!ctx||prefs.muted||!prefs.touch||document.hidden)return;
    const pitch=1+rand()*.11;
    if(type==='turn'){
      cloth(.245,.39,2140*pitch);cloth(.18,.22,720,.06);
      note(310*pitch,.14,.12,.143,.61);note(912*pitch,.04,.05,.145,.74)
    }else if(type==='page'){
      cloth(.39,.34,2200);cloth(.31,.28,650,.09)
    }else if(type==='win'||type==='chapter'||type==='buy'){
      const tones=type==='win'?[392,493.88,587.33,783.99]:type==='chapter'?[293.66,392,493.88,587.33,783.99,987.77,1174.66]:[587.33,783.99,987.77];
      tones.forEach((f,i)=>{note(f,.144,1.25,i*.116);note(f*2,.036,.69,i*.116+.009)});
      cloth(.4,.21,3900)
    }else if(type==='friend'){
      note(523.25,.126,.52,0,1.06);note(659.25,.127,.7,.13,1.02)
    }else if(type==='sew'){
      for(let i=0;i<5;i++){note(375-i*9,.11,.08,.063*i,.64);cloth(.065,.19,2200,.063*i)}
    }else{
      note(515*pitch,.113,.083,0,.55);note(950*pitch,.056,.064,.005,.76);cloth(.082,.14,1420)
    }
  }
  function settings(){
    const wrap=make('div','mixer');
    const now=p('','note');now.id='playing';
    const all=btn('',()=>{
      if(!(prefs.music||prefs.touch||prefs.nature)){
        Object.assign(prefs,{music:52,nature:22,touch:66,muted:false});
        settings()
      }else prefs.muted=!prefs.muted;
      sync();store();if(!prefs.muted)fx('friend')
    },'outlined');all.id='muteAll';
    for(const [k,label,options,optionKey] of [['music','Музыка',music,'tune'],['nature','Природа',nature,'place'],['touch','Звуки игры']]){
      const row=make('div','channel'),l=make('label','',label),r=make('input'),v=make('output','',prefs[k]+'%');
      r.type='range';r.min=0;r.max=100;r.step=1;r.value=prefs[k];r.id='mix-'+k;l.htmlFor=r.id;
      r.oninput=()=>{prefs.muted=false;prefs[k]=+r.value;v.textContent=r.value+'%';sync();store()};
      r.onchange=()=>{if(k==='touch')fx('turn')};
      row.append(l,r,v);
      if(options){
        const pick=make('select');pick.setAttribute('aria-label',k==='music'?'Мелодия':'Звуки природы');
        for(const [value,title] of Object.entries({auto:k==='music'?'Все мелодии по очереди':'По месту на карте',...options})){
          const o=make('option','',title);o.value=value;pick.append(o)
        }
        pick.value=prefs[optionKey];
        pick.onchange=()=>{
          prefs[optionKey]=pick.value;prefs.muted=false;
          if(!prefs[k]){prefs[k]=k==='music'?52:22;r.value=prefs[k];v.textContent=r.value+'%'}
          if(k==='music')load('music',null);
          sync();store()
        };
        row.append(pick)
      }
      wrap.append(row)
    }
    const signal=make('div','signal');
    const meter=make('span','meterSound');meter.setAttribute('aria-hidden','true');
    for(let i=0;i<5;i++)meter.append(make('i'));
    signal.append(meter,now);wrap.append(signal,all);
    const data=new Uint8Array(512);
    function draw(){
      if(!meter.isConnected||!modal.open||!analyser)return;
      analyser.getByteFrequencyData(data);
      const points=[1,5,10,19,32,63];
      [...meter.children].forEach((el,k)=>{
        const strength=Math.max(...data.subarray(points[k],points[k+1]));
        el.style.height=(prefs.muted?2:2+Math.floor(strength/15))+'px'
      });
      setTimeout(draw,120)
    }
    dialog('Музыка и звуки',wrap);sync();draw();
    if(!ctx)now.textContent='В этом браузере нет поддержки звука.'
  }
  document.addEventListener('pointerdown',unlock,true);
  document.addEventListener('keydown',unlock,true);
  document.addEventListener('click',e=>{
    unlock();
    const b=e.target.closest('button,a.export');
    if(!b||b.id==='muteAll')return;
    fx(b.matches('.tile')?'turn':b.matches('#sew')?'sew':b.matches('.nextPage,.prevPage,#shuffle,.tabs button')?'page':b.id==='friend'?'friend':'click')
  },true);
  document.addEventListener('visibilitychange',()=>{
    if(!ctx)return;
    if(document.hidden)ctx.suspend().catch(()=>{});else unlock()
  });
  window.addEventListener('pagehide',()=>ctx?.suspend().catch(()=>{}));
  window.addEventListener('pageshow',()=>{if(ctx)unlock()});
  document.querySelector('#audio').onclick=settings;
  iconState();
  return {fx,area(n){chapter=n;sync()}}
})();

;
// boutique.js
'use strict';
window.Boutique=(()=>{
  const E=Extras,coin=()=>make('i','coin');
  const sections=[['Лоскутинке','pin'],['Домик','pal','decor'],['Ткани','print'],['Кайма','edge']];
  const tips={
    pin:'Лоскутинка наденет украшение на ушко. Его видно на карте.',
    pal:'Поселится в домике у табурета. Можно выбрать одного друга.',
    decor:'Украсит уголок возле швейной машинки. В любой момент можно сменить.',
    print:'В мастерской рядом со льном появится новая ткань для ваших узоров.',
    edge:'У всех одеял в домике и на открытках появится такая кайма.'
  };
  const names={pin:'Надеть',pal:'Поселить',decor:'Поставить',print:'В мастерскую',edge:'Выбрать'};
  const photo=o=>'shop-'+o.value+'.webp';
  let section=0;
  function refresh(){
    $('#money').textContent=E.balance(saved);
    $('#shop').setAttribute('aria-label','Лавка. Пуговки · '+E.balance(saved));
    for(const [key,selector] of [['pin','.charm'],['pal','#pal'],['decor','#decor']]){
      const el=$(selector),item=E.item(saved.wear[key]);el.hidden=!item;
      if(item){if(el.getAttribute('src')!==photo(item))el.src=photo(item);el.alt=item.label}
    }
    updateSpecial()
  }
  function credits(text){
    const row=make('div','purse');
    row.append(coin(),make('strong','',text));return row
  }
  function preview(o){
    const panel=make('span','itemPic '+o.slot);
    if(o.slot==='print'){
      const image=Cloth.quilt(''+([0,2,5,4,3,1][o.value-3])+o.value+'3021',1,0,216);
      panel.append(image)
    }else if(o.slot==='edge'){
      const image=Cloth.quilt('010132',2,1,210);image.style.borderColor=o.value;panel.append(image)
    }else{
      const image=make('img');image.src=photo(o);image.alt='';panel.append(image)
    }
    return panel
  }
  function show(n=section){
    section=n;const tab=make('div','shopTabs'),gallery=make('div','items');
    sections.forEach(([name],i)=>{const b=btn(name,()=>show(i));press(b,i===n);tab.append(b)});
    for(const o of E.catalogue.filter(it=>sections[n].includes(it.slot))){
      const owned=saved.owned.includes(o.id),active=saved.wear[o.slot]===o.id;
      const b=btn('',()=>detail(o),'product');
      const price=make('span','price',owned?(active?'✓ Выбрано':'Куплено'):String(o.cost));
      if(!owned)price.prepend(coin());
      if(active)b.classList.add('worn');
      b.append(preview(o),make('strong','',o.label),price);gallery.append(b)
    }
    const wrapper=make('div','shopList');
    wrapper.append(tab,gallery,btn('Как заработать пуговки?',info,'howMoney'));
    dialog('Лавка',credits('Пуговки · '+E.balance(saved)),wrapper)
  }
  function info(){
    dialog('Пуговки',credits('У вас · '+E.balance(saved)),
      p('За каждый новый уровень вы получаете 10 пуговок. За готовое одеяло — ещё 20.'),
      p('Нажмите звезду на карте и разгадайте узор. За первую победу в каждой загадке получите 35 пуговок.'),
      p('Все прошлые победы уже учтены. При повторном прохождении награда не начисляется.','note'),
      btn('В лавку',()=>show(),'primary'))
  }
  function detail(o){
    const owned=saved.owned.includes(o.id),active=saved.wear[o.slot]===o.id,remain=o.cost-E.balance(saved);
    const panel=make('div','itemDetails'),foot=make('div','purchase');
    const go=btn(owned?(active?'Убрать':names[o.slot]):'Купить за '+o.cost,()=>{
      const ok=owned?E.equip(saved,o.id):E.buy(saved,o.id);
      if(!ok){detail(o);return}
      if(o.slot==='print'){
        const f=E.item(saved.wear.print)?.value;
        if(f||+code[1]===o.value)backToFree(code[0]+(f||0)+code.slice(2))
      }
      persist();AtelierSound.fx(owned?'turn':'buy');
      window.dispatchEvent(new CustomEvent('displayitem',{detail:o.slot}));
      if(o.slot==='pin')window.greet?.('wave');
      const end=btn(o.slot==='pin'?'На карту':o.slot==='print'?'В мастерскую':'В домик',()=>{
        close();
        if(o.slot==='print')window.showStudio();
        else if(o.slot==='pin'){$('#toMap').click();window.greet('wave')}
        else $('#toRoom').click()
      },'primary');
      dialog(owned?(active?'Убрано':'Выбрано'):'Покупка в лавке',preview(o),
        p('«'+o.label+'»'+(active?' остаётся в вашей коллекции.':' уже на месте!')),
        credits('Осталось · '+E.balance(saved)),end,btn('К другим товарам',()=>show(),'basic'))
    },'primary');
    if(!owned){go.append(coin());go.disabled=remain>0}
    foot.append(credits('У вас · '+E.balance(saved)),p(tips[o.slot]),go);
    if(!owned&&remain>0)foot.append(p('Не хватает пуговок · '+remain,'note'));
    foot.append(btn('Назад в лавку',()=>show(),'basic'));
    panel.append(preview(o),foot);dialog(o.label,panel)
  }
  $('#shop').onclick=()=>show();
  window.addEventListener('albumready',refresh);
  refresh();
  return {show,refresh,credits}
})();

;
// progress.js
'use strict';
// Local backups contain only game data. Never copy a URL or VK launch parameters.
(()=>{
  function openBackup(){
    const a=make('a','primary export','Сохранить в файл');
    const data=JSON.stringify({game:'loskutinka',version:1,state:clean(saved)});
    a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));
    a.download='Loskutinka-'+saved.won.length+'.json';
    const picker=make('input'),status=p('','note');
    picker.type='file';picker.accept='.json,application/json';picker.hidden=true;
    picker.onchange=async()=>{
      const f=picker.files[0];if(!f)return;
      picker.value='';
      try{
        if(f.size>65536)throw Error();
        const raw=JSON.parse(await f.text());
        if(raw?.game!=='loskutinka'||raw.version!==1||!Array.isArray(raw.state?.won))throw Error();
        const next=clean(raw.state);
        if(next.won.length!==raw.state.won.length||next.owned.length!==raw.state.owned?.length||next.stars.length!==raw.state.stars?.length)throw Error();
        dialog('Загрузить сохранение?',p('В файле пройдено уровней — '+next.won.length+', собрано звёзд — '+next.stars.length+'.'),
          p('Сейчас на устройстве пройдено уровней — '+saved.won.length+'. Загрузка заменит текущую игру и альбом.','note'),
          btn('Загрузить',()=>{
            next.t=Date.now();
            if(!Host.writeLocal(next)){notify('Браузер не разрешил сохранение.');return}
            saved=next;location.reload()
          },'primary'),btn('Отмена',openBackup,'basic'));
      }catch{status.textContent='Не удалось прочитать сохранение. Выберите файл игры «Лоскутное тепло».'}
    };
    dialog('Перенос игры',p('Чтобы продолжить игру в другом браузере или на новом устройстве, сохраните файл и откройте его там через «Как играть» → «Перенос игры».'),
      a,btn('Загрузить из файла',()=>picker.click(),'outlined'),picker,status,btn('Назад',window.journeyHelp,'basic'));
    pngUrl=a.href
  }
  window.backupButton=()=>btn('Перенос игры',openBackup,'basic')
})();

;
// adventure.js
'use strict';
(()=>{
const J=Journey, size=J.per;
const next=()=>J.next(saved.won);
const current=()=>next()<0?J.total-1:next();
const chapterOf=i=>Math.floor(i/size);
const playedPage=()=>level.bonus?level.id:chapterOf(level.id);
const areaPic=c=>c?'place-'+(c+1)+'.webp':'meadow.webp';
const E=Extras;
function landscape(el,c){
  el.style.setProperty('--scene','url("'+areaPic(c)+'")');
  el.classList.toggle('firstArea',c===0);
  AtelierSound.area(c)
}
function season(c){
  const area=$('#weather');
  area.className=c===23?'drops':(c===7||c>=35&&c<=43)?'snow':(c>=26&&c<=34)?'autumn':[12,24,41,45].includes(c)?'lights':'pollen';
  if(c===41||c===42)area.className='lights';
  area.replaceChildren();
  for(let i=0;i<18;i++){
    const mote=make('i');
    mote.style.setProperty('--x',((i*37+c*3)%99)+'%');
    mote.style.setProperty('--time',(6+(i*17)%10)+'s');
    mote.style.setProperty('--offset',-(i*41%17+.85)+'s');
    mote.style.setProperty('--y',((i*17+10)%99)+'%');
    area.append(mote)
  }
}
let poseTimer;
const friend=$('#friend'),story=$('#story');
window.greet=(pose='wave')=>{
  clearTimeout(poseTimer);friend.dataset.pose=pose;
  poseTimer=setTimeout(()=>delete friend.dataset.pose,pose==='heart'?2600:1550)
};
friend.onclick=()=>{
  window.greet('heart');
  const img=make('img','hello');img.src='friend3.webp';img.alt='';
  dialog('Лоскутинка',img,p(story.textContent),p('За победы я дарю пуговки. В лавке можно выбрать мне бант или поселить у нас котёнка. А звезда на карте прячет загадку.','note'),btn('Заглянуть в лавку',()=>Boutique.show(0),'primary'),btn('На карту',close,'basic'))
};

const countIn=c=>saved.won.filter(i=>chapterOf(i)===c).length;
const titles=J.titles,here=()=>document.body.dataset.view;
let page=chapterOf(current()), roomPage=page, level, state, undos=[],redos=[], guided=null,finished=false;
let prizeTimer, lastWin=false, tempSave;
const places=[[35.5,77,24.5,76],[47,62.2,46.6,64.7],[63.6,49.5,69.5,54.7],[51.8,38.6,40.5,46],[36.4,28.5,21.5,35.9],[48.5,17.6,67.6,20.5]];
const greetings=[
 'Давайте сошьём первое одеяло для моего домика!',
 'Первые яблоки поспели. Какой лоскуток возьмём для румяного бочка?',
 'Пчёлы шьют из шестиугольников. А мы начнём с треугольников!',
 'Я бросила листик в ручей. Он уже под мостиком!',
 'Чай заварила, малину собрала. За узор?',
 'Под сосной я нашла целую семью грибов в горошек.',
 'Ветер перепутал мой ситец. Смотрите, как пляшут ленты!',
 'Кап-кап! Вот бы поймать в лоскуток звон весны.',
 'Ласточки вьют гнездо. Им тоже пригодится пара ниточек!',
 'Только что солнечный зайчик сидел у меня на носу.',
 'Кто первый найдёт клевер с четырьмя листочками?',
 'Вытянем из рассвета розовую ленточку?',
 'У сирени ищут цветок с пятью лепестками. И я ищу!',
 'Распахнула окно, а там целый сад для нового одеяла!',
 'Один пион похож на сто маленьких юбочек.',
 'В капле росы умещается целая ромашка.',
 'Я привязала лодку у берега. Посидим у воды?',
 'Землянику я собирала в корзинку. Почти всю!',
 'Примерила василёк к ушку. Идёт мне синий?',
 'За сеном спряталось солнце. Успеем сделать пару стежков?',
 'Вон та башенка у озера похожа на напёрсток!',
 'Облака такие пушистые. Чем бы они набили одеяло?',
 'Я нашла две вишенки на одной веточке. Примерю как серёжки!',
 'За окном стучит дождик. Самое время шить.',
 'Светлячки зажгли фонарики. Теперь видно каждый стежок!',
 'У колосков есть свой узор. Посмотрите на них поближе.',
 'Я вижу за деревом рыжий хвост. А вы?',
 'Золотое яблоко так и просится на середину одеяла.',
 'Пирог остывает на столе. Успеем сшить один блок?',
 'Ловите листочек! Я приберегу его для выкройки.',
 'Два кленовых листочка закружились в вальсе.',
 'Собираю янтарные бусины. Они так и светятся на солнце!',
 'В окнах горит тёплый свет. Кому подарим это одеяло?',
 'Дымок над крышей вьётся, как нитка с катушки.',
 'Снегири прилетели за рябиной. Поделимся бусами?',
 'Трава стала серебряной. А у меня как раз есть белая нитка!',
 'Мороз за ночь вышил на окне целую веточку.',
 'Наш снеговик без шарфа. Подберём ему расцветку?',
 'Одна варежка готова. Вторую надо сделать зеркально!',
 'Почтальон принёс письмо. В конверте крошечный узор.',
 'На льду от коньков осталось настоящее кружево.',
 'Если соединить звёзды ниточкой, получится вышивка.',
 'Развесим огоньки от ветки к ветке?',
 'Слышите, как тихо? Снежинки укрыли всю тропинку.',
 'Чай с корицей согреет лапки. Одеяло согреет всех!',
 'За каждой каплей света я загадала по желанию.',
 'Первый подснежник пробил снег. Совсем скоро весна!',
 'Принесли письма из сада. В каждом по лепестку.',
 'На ярмарке столько тканей! Давайте сошьём что-нибудь пёстрое.',
 'Мы у домика! Это одеяло я хочу сшить вместе с вами.'
];
const stories=[
  'Давайте сошьём первое одеяло для моего домика!',
  'Первый лоскут на месте! Загляните в домик, я уже пришила его.',
  'Ещё четыре узора, и у нас будет целое одеяло.',
  'Половина готова! Уже угадывается рисунок?',
  'Осталось пришить два лоскута. Какую кайму выберем?',
  'Один лоскут до последнего стежка!',
  'Одеяло готово! Заглянем в домик, чтобы выбрать кайму?'
];
const setView=v=>{
  clearTimeout(prizeTimer);
  close();
  if(here()==='play'&&v!=='play')flush();
  document.body.dataset.view=v;
  if(v==='room'||v==='studio')AtelierSound.area(-1);
  for(const name of ['map','room','play','studio'])$(name==='studio'?'#studio':'#'+name+'View').hidden=name!==v;
  for(const [name,id] of [['map','toMap'],['room','toRoom'],['studio','toStudio']])press($('#'+id),name===v||(name==='map'&&v==='play'));
  $('#toast').classList.remove('shown');
  window.scrollTo(0,0);
};
function map(c=chapterOf(current())){
  page=c;setView('map');drawMap()
}
function canPlay(i){return saved.won.includes(i)||next()===i}
function arrows(c,max){
  const view=here()==='map'?'#mapView':'#roomView';
  $(view+' .prevPage').disabled=c===0;
  $(view+' .nextPage').disabled=c===max;
}
function drawMap(){
  const score=countIn(page),base=page*size;
  const n=next();
  const hereNow=chapterOf(current())===page;
  landscape($('#mapView'),page);season(page);
  const mystery=$('#starlvl'),wonStar=saved.stars.includes(page);
  mystery.classList.toggle('collected',wonStar);
  mystery.classList.toggle('later',page>E.maxPage(saved));
  mystery.lastChild.textContent=wonStar?'Разгадано':page>E.maxPage(saved)?'Закрыто':'Загадка';
  mystery.setAttribute('aria-label','Загадка со звездой · '+titles[page]+(wonStar?', пройдена':''));
  mystery.onclick=()=>beginMystery(page);
  if(score===size)window.greet('heart');else if(hereNow)window.greet('wave');

  $('#chapNum').textContent='Глава '+(page+1);
  $('#chapName').textContent=titles[page];$('#chapter').setAttribute('aria-label','Выбрать главу. '+titles[page]+'. Собрано лоскутов '+score+' из 6');
  const meter=$('#pieces');meter.replaceChildren();
  const path=$('#trail');path.replaceChildren();
  // Chapter art has a sewn road. Positions follow the bends of each set.
  const path2=[[39,79],[53,65],[62,52],[53,42],[41,31],[56,17]];
  const path3=[[41,79],[57,66],[64,52],[52,42],[42,31],[59,17]];
  const path4=[[44,79],[59,67],[66,54],[55,44],[45,34],[59,18]];
  const path5=[[45,80],[58,69],[63,56],[51,46],[41,36],[58,21]];
  const winterPost=[[50,79],[64,68],[72,55],[61,45],[54,33],[59,18]];
  const points=page===0?places:page===39?winterPost:page<5?path2:page<23?path3:page<32?path5:page<41?path4:path5;
  points.forEach(([x,y,a,b],idx)=>{
    const i=base+idx,won=saved.won.includes(i),active=i===n;
    const mark=make('i',won?'earned':'');meter.append(mark);
    const el=btn('',()=>select(i),'token '+(active?'active':won?'cleared':'locked'));
    if(page>0){
      a=[33,53,72,48,29,60][idx];b=[78,65,54,45,34,21][idx]
    }
    for(const [key,val] of Object.entries({x,y,a,b}))el.style.setProperty('--'+key,val+'%');
    const num=make('span',i>=99?'num long':'num',String(i+1));
    el.append(num);
    if(!active){const badge=make('span','badge');icon(badge,won?'tick':'lock');el.append(badge)}
    else{el.setAttribute('aria-current','step');el.append(make('i','pointer'))}
    el.setAttribute('aria-label','Уровень '+(i+1)+(active?', играть':won?', пройден':', закрыт'));
    path.append(el)
  });
  const welcome=score===0?greetings[page]:stories[score];
  $('#story').textContent=welcome;
  $('#go span').textContent=n<0?'Все одеяла':(hereNow?'Играть · ':'К уровню ')+(n+1);
  $('#go').onclick=()=>n<0?room(page):hereNow?select(n):map(chapterOf(n));
  arrows(page,titles.length-1)
}
$('#toMap').onclick=()=>map(here()==='play'?playedPage():chapterOf(current()));
$('#toRoom').onclick=()=>room(saved.pinned>=0?saved.pinned:chapterOf(current()));
window.showStudio=()=>setView('studio');
$('#toStudio').onclick=window.showStudio;
$('#leave').onclick=()=>map(playedPage());
$('#mapView .prevPage').onclick=()=>map(Math.max(page-1,0));
$('#mapView .nextPage').onclick=()=>map(Math.min(page+1,titles.length-1));
$('#chapter').onclick=()=>chapters(false);
$('#roomTitle').onclick=()=>chapters(true);
$('#roomView .prevPage').onclick=()=>room(Math.max(0,roomPage-1));
$('#roomView .nextPage').onclick=()=>room(Math.min(roomPage+1,lastRoom()));
function chapters(inRoom){
  const list=make('div','chapterList');
  const last=inRoom?lastRoom():titles.length-1;
  const sel=inRoom?roomPage:page;
  for(let i=0;i<=last;i++){
    const item=btn('',()=>inRoom?room(i):map(i));
    const thumb=make('img','miniMap');thumb.loading='lazy';thumb.src=areaPic(i);thumb.alt='';
    item.append(thumb,make('strong','',(i+1)+'. '+titles[i]),make('span','chapterScore',(saved.stars.includes(i)?'★ ':'')+countIn(i)+' / 6'));
    if(i===sel)item.classList.add('present');
    list.append(item)
  }
  dialog(inRoom?'Мои одеяла':'Все главы',p('Пройдено уровней: '+saved.won.length+' из '+J.total,'note'),list);
  if(sel>3)modal.scrollTop=list.children[sel].offsetTop-115
}
function select(i){
  if(!canPlay(i)){
    const msg=make('div','face');msg.style.backgroundPosition='100% 0%';
    dialog('Уровень '+(i+1),msg,p('Чтобы открыть этот узор, пройдите предыдущие уровни по порядку.'),btn('Играть · '+(current()+1),()=>play(current()),'primary'),btn('Остаться на карте',close,'basic'));
    return
  }
  play(i)
}
function blockPic(t,v,width){
  const c=make('canvas');c.width=c.height=width;
  const b=Cloth.block(t.palette,t.fabric),ctx=c.getContext('2d'),s=width/t.n;
  ctx.imageSmoothingQuality='high';
  for(let i=0;i<v.length;i++){
    ctx.save();ctx.translate((i%t.n+.5)*s,(Math.floor(i/t.n)+.5)*s);ctx.rotate(+v[i]*Math.PI/2);
    ctx.drawImage(b,-s/2,-s/2,s+.38,s+.38);ctx.restore()
  }
  return c
}
function beginMystery(c){
  if(c>E.maxPage(saved)){
    dialog('Загадка пока закрыта',p('Сначала дойдите до главы «'+titles[c]+'». У каждой главы своя загадка.'),btn('К моей главе',()=>map(),'primary'));
    return
  }
  const task=E.bonus[c],won=saved.stars.includes(c);
  const example=make('div','result sneak');example.append(samplePic(task,440));
  dialog('Загадка · '+task.name,example,p(task.rule),p(won?'Звезда уже ваша. Можно сыграть ещё раз.':'За первую разгадку получите звезду на открытку и 35 пуговок.','note'),
    btn(won?'Повторить':'Разгадать узор',()=>play(c,true),'primary'))
}
function samplePic(t,w){
  const pic=blockPic(t,t.goal,w);
  if(!t.bonus)return pic;
  const g=pic.getContext('2d'),side=w/t.n;
  for(const id of t.mask){
    const x=(id%t.n)*side,y=Math.floor(id/t.n)*side;
    g.fillStyle='#75513a';g.fillRect(x,y,side+.5,side+.5);
    g.strokeStyle='#ffdead';g.lineWidth=w/265;g.setLineDash([side/15,side/22]);
    g.strokeRect(x+side*.06,y+side*.06,side*.88,side*.88);
    g.fillStyle='#ffedb9';g.textAlign='center';g.textBaseline='middle';
    g.font='700 '+side*.65+'px Lora,serif';g.fillText('?',x+side*.5,y+side*.56)
  }
  return pic
}
function play(i,bonus=false){
  if(bonus?i>E.maxPage(saved):!canPlay(i))return;
  flush();setView('play');
  level=bonus?E.bonus[i]:J.levels[i];
  const pending=bonus?saved.mystery:saved.progress;
  state=pending?.id===i?pending.v:level.start;
  landscape($('#playView'),playedPage());
  $('#playView').classList.toggle('mystery',bonus);
  undos=[];redos=[];guided=null;finished=false;lastWin=false;
  $('#which').textContent=bonus?'★ '+level.name:'Уровень '+(i+1);
  const wrap=$('#levelBoard');wrap.replaceChildren();wrap.style.setProperty('--n',level.n);
  const b=Cloth.block(level.palette,level.fabric);
  for(let j=0;j<state.length;j++){
    const piece=btn('',()=>rotate(j),'tile');
    const pic=make('canvas');pic.width=pic.height=level.n>4?240:480;
    pic.getContext('2d').drawImage(b,0,0,pic.width,pic.height);piece.append(pic);
    piece.pos=+state[j];pic.style.transform='rotate('+90*piece.pos+'deg)';wrap.append(piece)
  }
  $('#example').replaceChildren(samplePic(level,480));paint()
}
function paint(){
  let count=0;
  [...$('#levelBoard').children].forEach((el,j)=>{
    let change=(+state[j]-el.pos%4+4)%4;
    el.pos+=change===3?-1:change;
    el.firstChild.style.transform='rotate('+90*el.pos+'deg)';
    el.classList.toggle('marked',guided===j);
    const right=state[j]===level.goal[j];
    if(right)count++;
    const hidden=level.bonus&&!finished&&level.mask.includes(j);
    el.setAttribute('aria-label','Лоскут '+(j+1)+', '+(hidden?'скрытый фрагмент':right?'совпадает':'нужно повернуть'));
    el.disabled=finished
  });
  $('#correct').textContent='Совпало '+count+' из '+state.length;
  $('.bar i').style.width=(100*count/state.length)+'%';
  $('#goBack').disabled=finished||!undos.length;$('#goAhead').disabled=finished||!redos.length;
  $('#restart').disabled=finished;$('#clue').disabled=false;
  $('#clue').lastChild.textContent=finished?'Готово':'Подсказка';
  $('#direction').textContent=finished?'Все лоскутки на месте!':guided!==null?'Поверните выделенный лоскуток.':level.rule||'Нажимайте на лоскутки, чтобы повторить узор.';
  if(finished&&level.bonus)$('#example').replaceChildren(blockPic(level,level.goal,480));
}
function flush(){
  if(tempSave){clearTimeout(tempSave);tempSave=null;persist()}
}
function saveMove(){
  if(level.bonus?saved.stars.includes(level.id):level.id!==next())return;
  saved[level.bonus?'mystery':'progress']={id:level.id,v:state};saved.t=Date.now();changes++;
  Host.writeLocal(saved);clearTimeout(tempSave);tempSave=setTimeout(flush,450)
}
window.addEventListener('pagehide',flush);
function record(){
  finished=J.solved(state,level);paint();
  if(!finished){saveMove();return}
  clearTimeout(tempSave);tempSave=null;
  lastWin=E.solve(saved,level,state);
  AtelierSound.fx(lastWin&&(level.bonus||level.id%6===5)?'chapter':'win');
  if(lastWin)persist();
  prizeTimer=setTimeout(()=>{if(here()==='play'&&!modal.open)reward()},420)
}
function rotate(j){
  if(finished)return;
  undos.push(state);if(undos.length>180)undos.shift();redos=[];state=J.turn(state,j);
  if(j!==guided||state[j]===level.goal[j])guided=null;
  record()
}
function move(a,b){if(finished||!a.length)return;b.push(state);state=a.pop();guided=null;record()}
$('#goBack').onclick=()=>move(undos,redos);$('#goAhead').onclick=()=>move(redos,undos);
$('#restart').onclick=()=>{
  if(state!==level.start)undos.push(state);state=level.start;redos=[];guided=null;record();notify('Узор возвращён в начало')
};
$('#clue').onclick=()=>{
  if(finished){reward();return}
  const h=J.hint(state,level);if(!h)return;
  guided=h.index;paint();
  $('#direction').textContent='Нажмите на выделенный лоскуток '+h.turns+(h.turns===1?' раз.':' раза.')
};
$('#example').onclick=()=>{
  const ex=make('div','result');ex.append(finished?blockPic(level,level.goal,780):samplePic(level,780));
  dialog('Образец',ex,...(level.rule?[p(level.rule)]:[]),btn('Продолжить',close,'primary'))
};
function reward(){
  clearTimeout(prizeTimer);
  const c=playedPage(),qty=countIn(c),whole=qty===6,complete=saved.won.length===J.total;
  const iconFace=make('div','face');iconFace.style.backgroundPosition='50% 95%';
  const gift=make('div','prize');
  gift.append(iconFace,blockPic(level,level.goal,240));
  if(lastWin){
    const coins=Boutique.credits('+'+E.newCoins(level.id,level.bonus));
    coins.classList.add('gain');coins.setAttribute('aria-label','Получено пуговок · '+E.newCoins(level.id,level.bonus));
    gift.append(coins)
  }
  if(level.bonus){
    dialog(lastWin?'Звезда ваша!':'Узор разгадан!',gift,p(lastWin?'На открытке «'+titles[c]+'» теперь будет золотая звезда.':'Вы уже получили звезду этой главы.'),
      btn('На карту',()=>map(c),'primary'),btn('Заглянуть в лавку',()=>Boutique.show(),'outlined'));
    return
  }
  const txt=lastWin?(complete?'Вы собрали все 50 одеял. Спасибо за каждый стежок!':whole?'Одеяло «'+titles[c]+'» готово. В домике можно выбрать кайму и сохранить открытку.':'Новый лоскуток уже в домике. Собрано '+qty+' из 6.'):'Этот лоскуток уже пришит к одеялу «'+titles[c]+'».';
  const jump=btn(whole?'В домик':'Следующий уровень',()=>whole?room(c):select(level.id+1),'primary');
  const secondary=btn(whole?'На карту':'Посмотреть одеяло',()=>whole?map():room(c),'outlined');
  const actions=[jump,secondary];
  if(!whole||lastWin)actions.push(btn(lastWin&&(saved.won.length===1||whole)?'Заглянуть в лавку':'На карту',lastWin&&(saved.won.length===1||whole)?()=>Boutique.show():()=>map(c),'basic'));
  dialog(lastWin&&whole?'Одеяло готово!':'Узор собран!',gift,p(txt),...actions)
}
const lastRoom=()=>Math.min(titles.length-1,chapterOf(current()));
const order=[0,1,2,3,5,3,2,4,0];
const trims=['#b24835','#276858','#cd8e30'];
const trimColor=()=>E.item(saved.wear.edge)?.value||trims[saved.trim];
window.addEventListener('displayitem',()=>{if(here()==='room')drawRoom()});
function room(c){
  roomPage=Math.min(c,lastRoom());setView('room');drawRoom()
}
function drawRoom(){
  const i=roomPage,q=countIn(i);
  $('#roomTitle').textContent=(saved.stars.includes(i)?'★ ':'')+titles[i];
  const quilt=$('#hanging');quilt.replaceChildren();
  quilt.style.setProperty('--trim',trimColor());
  $('#card').hidden=q!==6;
  const used=new Set();
  for(const k of order){
    const id=i*size+k, t=J.levels[id], won=saved.won.includes(id);
    const patch=btn('',()=>select(id),'roomPatch'+(won?' stitched':''));
    if(won)patch.append(blockPic(t,t.goal,240));
    else if(!used.has(id))patch.textContent=String(id+1);
    else patch.classList.add('echo');
    used.add(id);
    patch.setAttribute('aria-label','Уровень '+(id+1)+(won?', собрать снова':', собрать лоскуток'));
    quilt.append(patch)
  }
  const action=$('#roomAction');
  const pinned=saved.pinned===i;
  $('#roomNote').textContent=q<6?'Лоскутки для одеяла · '+q+' из 6':pinned?'Это одеяло украшает домик':'Все шесть лоскутков на месте';
  action.textContent=q<6?'Играть · '+(current()+1):pinned?(next()<0?'На карту':'Дальше · '+(current()+1)):'Повесить в домике';
  action.onclick=()=>{
    if(q<6)select(current());else if(pinned)map();
    else{saved.pinned=i;persist('Одеяло выбрано для домика');drawRoom()}
  };
  arrows(i,lastRoom())
}
$('#bind').onclick=()=>{
  const box=make('div','modes');
  ['Коралл','Хвоя','Мёд'].forEach((name,i)=>{
    const b=btn(name,()=>{saved.trim=i;delete saved.wear.edge;persist();drawRoom();close()});
    const chip=make('i','sample');chip.style.background=trims[i];b.prepend(chip);press(b,!saved.wear.edge&&i===saved.trim);box.append(b)
  });
  dialog('Кайма одеяла',p('Выберите цвет рамки для одеял в домике.'),box,btn('Кайма из лавки',()=>Boutique.show(3),'basic'))
};
// The card contains no account data, private URL, signature or user ID.
function chapterCard(c,trim){
  const pic=make('canvas');pic.width=1200;pic.height=1440;
  const g=pic.getContext('2d');g.imageSmoothingQuality='high';
  const base=g.createLinearGradient(0,0,1100,1440);
  base.addColorStop(0,'#fffaed');base.addColorStop(1,'#f6dfbd');
  g.fillStyle=base;g.fillRect(0,0,1200,1440);
  g.fillStyle='#9566300a';
  for(let i=0;i<1440;i+=5){g.fillRect(i,0,2,1440);g.fillRect(0,i,1200,2)}
  g.strokeStyle='#bd8968';g.setLineDash([12,9]);g.lineWidth=3;
  g.strokeRect(26,26,1148,1388);
  g.textAlign='center';g.fillStyle='#63351d';g.font='700 68px Lora, Georgia, serif';
  g.fillText(titles[c],600,136,1040);
  g.fillStyle=trim;g.shadowColor='#49211648';g.shadowBlur=23;g.shadowOffsetY=13;
  g.fillRect(78,198,1044,1044);g.shadowColor='transparent';
  g.strokeStyle='#fff1cd';g.strokeRect(96,216,1008,1008);
  const patches=new Map();
  order.forEach((k,i)=>{
    const t=J.levels[c*size+k];
    if(!patches.has(k))patches.set(k,blockPic(t,t.goal,336));
    g.drawImage(patches.get(k),114+(i%3)*324,234+Math.floor(i/3)*324,324,324)
  });
  if(saved.stars.includes(c)){
    g.beginPath();
    for(let i=0;i<10;i++){
      const a=i*Math.PI/5-Math.PI/2,r=i%2?34:73;
      g.lineTo(1066+Math.cos(a)*r,1208+Math.sin(a)*r)
    }
    g.closePath();g.setLineDash([]);g.fillStyle='#ffbf46';g.lineWidth=7;g.strokeStyle='#fff4c9';g.fill();g.stroke()
  }
  const heart=$('.mark img');
  if(heart.naturalWidth)g.drawImage(heart,291,1303,66,63);
  g.fillStyle='#285b4c';g.font='700 42px Lora, Georgia, serif';
  g.fillText('Лоскутное тепло',623,1349,497);
  if(heart.naturalWidth)g.drawImage(heart,843,1303,66,63);
  return pic
}
$('#card').onclick=async()=>{
  const c=roomPage,trim=trimColor();
  if(countIn(c)!==size)return;
  const out=make('div','result postcard'),img=make('img'),info=p('Готовим открытку…','note');
  img.alt='Одеяло «'+titles[c]+'»';out.append(img);
  const download=make('a','primary export','Сохранить PNG');icon(download,'download');
  download.setAttribute('aria-disabled','true');
  dialog('Открытка',out,download,info,btn('В домик',close,'basic'));
  await document.fonts?.ready;
  if(!out.isConnected||!modal.open)return;
  const card=chapterCard(c,trim);
  card.toBlob(blob=>{
    if(!out.isConnected||!modal.open)return;
    cleanupImage();img.src=blob?(pngUrl=URL.createObjectURL(blob)):card.toDataURL('image/png');
    download.href=img.src;download.download='Loskutnoe-teplo-'+(c+1)+'.png';
    download.removeAttribute('aria-disabled');
    info.textContent='Сохраните картинку и прикрепите её к сообщению.';
    download.onclick=()=>{info.textContent='Если загрузка не началась, удерживайте картинку и выберите сохранение.'}
  },'image/png')
};
window.journeyHelp=()=>{
  const portrait=make('div','face');
  dialog('Как играть',portrait,
    p('На карте нажмите на яркую пуговицу с номером. Поворачивайте лоскутки по одному, пока рисунок не совпадёт с образцом.'),
    p('Образец можно увеличить. Лампочка подскажет следующий поворот. Времени сколько угодно.'),
    p('Звезда открывает необязательную загадку. Восстановите закрытые фрагменты по правилу на образце. За победы получаете пуговки для лавки.'),
    p('За шесть уровней вы сошьёте одеяло. В домике можно выбрать кайму, а в мастерской — придумать свой узор.'),
    p(Host.native?'Прогресс сохраняется в приложении.':'Игра сохраняется в этом браузере.','note'),btn('Понятно',close,'primary'),...(!Host.native?[backupButton()]:[]))
};
window.addEventListener('albumready',()=>{
  if(here()==='map'){page=chapterOf(current());drawMap()}
  else if(here()==='room'){roomPage=Math.min(roomPage,lastRoom());drawRoom()}
  else if(here()==='play')play(level.id,!!level.bonus)
});
if(document.fullscreenEnabled){
  const fullscreen=$('#expand');
  fullscreen.hidden=false;
  fullscreen.onclick=async()=>{
    try{
      if(document.fullscreenElement){await document.exitFullscreen();return}
      await document.documentElement.requestFullscreen();
    }catch{notify('Полный экран недоступен. Попробуйте повернуть телефон.');return}
    if(window.matchMedia('(pointer:coarse)').matches){
      try{await screen.orientation.lock('landscape')}catch{}
    }
  };
  document.addEventListener('fullscreenchange',()=>{
    fullscreen.replaceChildren();
    icon(fullscreen,document.fullscreenElement?'shrink':'full');
    fullscreen.setAttribute('aria-label',document.fullscreenElement?'Выйти из полноэкранного режима':'На весь экран')
  })
}
if(Host.initial)window.showStudio();else map()
})();

;window.addEventListener('load',()=>{
  if(!Host.native&&'serviceWorker' in navigator&&window.isSecureContext){
    navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{})
  }
});
