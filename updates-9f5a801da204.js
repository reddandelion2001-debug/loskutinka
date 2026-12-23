/* Two header digits select textile and print. The remaining symbols are squares in row order. */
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
  // Geometry shared by the pattern book, editor, puzzle and print renderer.
  // Clockwise from bottom-left for diagonal halves, from north for geese.
  // LDGY and BCRA change fabric in the editor and stay sewn in a puzzle.
  const groups=['0123','4567','NESW','IJKM','UV','LDGY','BCRA','OX'];
  const families=Object.fromEntries(groups.flatMap(g=>Array.from(g,c=>[c,g])));
  const family=c=>families[c],angle=c=>family(c).indexOf(c);
  const anchor=c=>family(c)==='LDGY'||family(c)==='BCRA';
  const cycle=(c,d=1)=>{
    const g=family(c);
    return g[(angle(c)+d%g.length+g.length)%g.length]
  };
  const rotate=(c,d=1)=>anchor(c)?c:cycle(c,d);
  const flipAcross=Object.fromEntries(groups.flatMap((g,i)=>Array.from(g,(c,j)=>[c,
    ['3210','4765','NWSE','IMKJ','UV','LDGY','BCRA','OX'][i][j]
  ])));
  const across=c=>flipAcross[c],down=c=>rotate(across(c),2);
  const mirror=(line,flip)=>line+Array.from(line.slice(0,-1)).reverse().map(flip).join('');
  // Small charts include the middle column. Medallions include the middle row.
  // Rotating charts specify the north-west quadrant and the ray up to the centre.
  function medallion(name,pair,chart){
    const rows=chart.split(' ').map(row=>mirror(row,across));
    return [name,rows.concat(rows.slice(0,-1).reverse().map(row=>Array.from(row,down).join(''))).join(''),pair]
  }
  function upright(name,pair,chart){
    return [name,chart.split(' ').map(row=>mirror(row,across)).join(''),pair]
  }
  function spinner(name,pair,chart,hub){
    const rows=chart.split(' '),m=rows.length,n=2*m+1,blocks=[];
    blocks[m*n+m]=hub;
    rows.forEach((row,y)=>Array.from(row).forEach((shape,x)=>{
      let a=x,b=y;
      for(let j=0;j<4;j++){
        blocks[b*n+a]=rotate(shape,j);
        [a,b]=[n-1-b,a]
      }
    }));
    return [name,blocks.join(''),pair]
  }
  // Individually drafted odd blocks. The last symbol of each mirrored row
  // sits on the seam of symmetry. All four books are independent designs.
  const oddBooks={
    3:[
      medallion('Звезда Огайо', '50','LU VR'),
      spinner('Дружба', '12','L0','D'),
      medallion('Маслобойка', '40','3I ML'),
      upright('Бутон', '32','06 2G LO'),
      medallion('Оберег', '02','3D LB'),
      spinner('Компас ветров', '51','3L','A'),
      medallion('Четыре луча', '22','L4 7R'),
      upright('Лодочка', '00','L4 34 2D'),
      medallion('Конфета', '31','0L 5G'),
      spinner('Флюгер', '42','2J','C'),
      medallion('Зимнее солнце', '52','3N WG'),
      medallion('Крестик', '10','A6 5C')
    ],
    5:[
      medallion('Двойная звезда','02','L34 3SN 7WR'),
      upright('Тюльпан','10','L4L 3D4 2DG L2D L0O'),
      spinner('Лопасти','50','LL0 302','G'),
      medallion('Свадебное кольцо','30','L3I 31L MLB'),
      upright('Пряничный домик','42','LL4 L3D 3DC LDG LDA'),
      medallion('Колодец','12','3II M3I MMR'),
      medallion('Василёк','52','3L4 L3N 7WA'),
      upright('Сердечко','10','3DS DDD 2DC L2D LL6'),
      spinner('Четыре паруса','02','LL0 L30','B'),
      medallion('Лоскутный бант','31','DL6 2DL L5G'),
      medallion('Полярная звезда','50','LL4 L3S 7ED'),
      medallion('Вышитая салфетка','40','BUI VLA M5R')
    ],
    7:[
      medallion('Звезда швеи','12','BL34 L3DS 3D14 7E7G'),
      upright('Ель на опушке','42','LLL4 LL3D L3DD LL34 L3DD 3DDD ALBD'),
      medallion('Гранатовый браслет','10','LL3I L3DL 3D1A ML5R'),
      spinner('Водоворот','02','LL30 L30I 3013','G'),
      upright('Бабочка','32','3LLL D0L4 2D3D L5DG 3D2D D1L6 2LLL'),
      medallion('Звёздный венок','50','LULB VRVL LUL6 B57G'),
      medallion('Плитка изразца','01','3II4 M3I6 MM3N 75WG'),
      upright('Маяк','52','LLLA LL34 LLDG LL3D LLMR 304D 120D'),
      spinner('Карусель','30','L3I0 LML7 3D10','R'),
      medallion('Цветок клевера','40','L3L4 3C0D L21N 7DWA'),
      medallion('Янтарная брошь','22','A3II 31L4 ML3S M7EG'),
      medallion('Бабушкин коврик','12','B64U 5AD4 7DBN V7WG')
    ],
    9:[
      medallion('Роза Севера','52','ALL34 LL3DS L3D14 3D13N 7E7WR'),
      upright('Дом у реки','10','LALLA LLL34 LL3DD L3DDC 3DDDD LDGDL LDGDR 3DDDD 1204B'),
      spinner('Хоровод','40','BL3I0 L3DL7 3D130 ML303','R'),
      medallion('Морозное окно','50','3IIIL M3IL4 MM34S MLVBN L7EWR'),
      upright('Аленький цветочек','12','LLL4L L4LD4 LD3DG L2DDD LL2DD 30L2D 2D0LO L2D0O LLL2O'),
      medallion('Семейная реликвия','30','3III4 MBL3D ML31L M3L3I 7DLMA'),
      medallion('Солнечное кружево','22','BL4LU L3D04 7R5U4 L215N V57WA'),
      upright('Парусник','02','LLLL4 LLL3D LL3DD L3DDC 3DDDD LLLLG 2DDDD L2DDD 03034'),
      spinner('Шёлковые ленты','32','L3II0 LML37 3D10I 2L302','G'),
      medallion('Кафедральные окна','51','3I4IL M3SN4 7ECA6 MW7RS L75EG'),
      medallion('Ситцевая поляна','40','L4BL4 7R536 L6L7D L3D1N 75DWA'),
      medallion('Царский платок','10','B3IIU 31L3D ML3DV M3D14 VD57R')
    ]
  };
  // Orientation of the dark triangle by the signs of its x/y direction.
  const corner=(x,y)=>x<0?(y<0?1:0):(y<0?2:3);
  const names=['Алмазная россыпь','Крылья мельницы','Плетёнка','Северная звезда','Синие волны','Оконца','Расшитый платок','Калейдоскоп','Еловые ветви','Ковровая дорожка','Витраж','Бабушкин сад'];
  const large=['Сапфировые ромбы','Звёзды над рекой','Корзинка','Роза ветров','Морской зигзаг','Одеяло «Сказка»','Цветная кайма','Лоскутный медальон','Танец ёлочек','Веретено','Мозаика Татьяны','Сад под снегом'];
  function evenMotif(n,k){
    const R=n-1,a=[];
    for(let j=0;j<n*n;j++){
      const x=j%n,y=j/n|0,u=2*x-R,v=2*y-R,X=Math.abs(u),Y=Math.abs(v),r=Math.max(X,Y),s=Math.min(X,Y);
      const dir=corner(u||1,v||-1),d=corner(x%2?1:-1,y%2?1:-1);
      const spin=(u<0?1:0)+(v<0?1:0);
      let t;
      switch(k){
        case 0:t=d+2+2*((x>>1)+(y>>1))%4;break;
        case 1:t=dir+1+2*+(Y>X)+2*(r%4>1);break;
        case 2:t=(y%2?2:0)+(x%2?1:0)+2*((x+y>>1)%2);break;
        case 3:t=dir+2*+(X+Y>=n)+(X===Y?2:0);break;
        case 4:t=[3,0,0,3][x%4]+2*(y%2);break;
        case 5:{
          // Four corner medallions and a central square, as on a nine-patch quilt.
          const q=Math.max(1,Math.floor(n/3)),i=x<q?0:x>=n-q?2:1,h=y<q?0:y>=n-q?2:1;
          const inward=corner([q-1,R,2*n-q-1][i]-2*x,[q-1,R,2*n-q-1][h]-2*y);
          t=(i+h)%2?dir+(X>Y?1:3):inward+2*((x+y)%2);break
        }
        case 6:t=r===R?dir+(Y>X?1:3):r===R-2?dir+2:d;break;
        case 7:t=dir+2*((X+Y>>2)%2)+2*+(X>Y);break;
        case 8:t=(x%4<2?3:0)+2*((y+(x>>2))%2);break;
        case 9:t=corner(((x+y)%4<2)?-1:1,((x-y+4*n)%4<2)?-1:1);break;
        case 10:t=(d+2+((x>>1)+2*(y>>1))%4);break;
        default:t=dir+((r-s)/2%2)*2+(spin===1?2:0);
      }
      a.push(t%4)
    }
    return a.join('')
  }
  const sizes=[2,3,4,5,6,7,8,9,10],side=s=>Math.sqrt(s.length-2);
  const perSize=12;
  const originals=new Set(samples.map(a=>a[1]));
  for(let n=3;n<=10;n++)for(let k=0;k<perSize;k++){
    if(n%2){samples.push(oddBooks[n][k]);continue}
    let g=evenMotif(n,k);
    for(let j=0;originals.has(g);j++)g=Array.from(g,(c,i)=>(Number(c)+1+Number(j>=3&&i===j%g.length))%4).join('');
    originals.add(g);samples.push([(n>=7?large:names)[k],g])
  }
  // Append, never re-index. Older albums store the numeric ids of the first 108 samples.
  const evenBooks=[
    ['Гуси над рекой','00','4756'],
    ['Цветное стекло','35','UVVU'],
    ['Уголки из лент','51','IJMK'],
    ['Кленовые семена','16','3B A1'],
    ['Бабочка','30','0VS2'],
    ['Золотая дорожка','40','OXXO'],
    ['Парусники','53','4LJ4'],
    ['Светлая мельница','20','NWES']
  ];
  evenBooks.forEach(([name,pair,chart])=>samples.push([name,chart.replace(/ /g,''),pair]));
  // Each line is a hand-drafted north-west quarter. Reflect vertical and horizontal
  // grain separately, so a square or a diamond at a seam keeps its own colour.
  const collections=[
    ['Звезда в цвету','10',['L0 2D','L30 3L0 20D','GL30 L330 3320 200D','GL430 L3L30 42330 33220 2000D']],
    ['Перелётные птицы','46',['44 7G','444 L44 7GB','0444 L444 L044 7GGB','30444 04444 LL444 7G044 7GGBD']],
    ['Бабушкин сад','10',['0V BG','L4V 7BG 0GY','4L4V L7BG V0GY GY10','0L4VG LB7BG 47BGY VG0GY GY102']],
    ['Полосатый дворик','52',['IJ MD','IIJ M3J MKG','IIIJ M33J MLGJ MKKD','IIIIJ M333J MLLGJ M3BDJ MKKKG']],
    ['Васильковый венок','56',['L4 7A','LL4 L3B 7B0','LL04 L3B1 0B0L 41LG','LL044 L034B 03B10 441LL 4B0LG']],
    ['Песочные часы','31',['U0 2G','VU0 UGU 23L','UVU0 VUGU UG3U 0UUD','UVUV0 VUGUU UG3U2 VUU1G 0U2GD']],
    ['Солнечная мозаика','20',['3B 0N','34B 4G0 B0N','344B 4GB0 4B00 B00N','3444B 4G4B0 44B00 4B00G B00GN']],
    ['Лоскутное кружево','06',['3O XA','3O4 XBG 5GA','3O44 XBBG 5B01 5G1A','3O444 XBBBG 5B001 5B0GD 5G1DA']]
  ];
  [4,6,8,10].forEach((n,j)=>collections.forEach(([name,pair,charts])=>{
    const quad=charts[j].split(' ');
    const rows=quad.map(row=>row+[...row].reverse().map(across).join(''));
    const goal=rows.concat(rows.slice().reverse().map(row=>[...row].map(down).join(''))).join('');
    samples.push([name,goal,pair])
  }));
  function indices(n){return samples.map((_,i)=>i).filter(i=>samples[i][1].length===n*n)}

  const initial='000132';
  // The original all-diagonal format still works at every size, including old shares.
  const valid=s=>typeof s==='string'&&s.length<=102&&sizes.includes(side(s))&&/^[0-5][0-8]/.test(s)
    &&[...s.slice(2)].every(c=>!!family(c));
  const steps=(from,to)=>(angle(to)-angle(from)+family(from).length)%family(from).length;
  function turn(s,i,step=1){ const k=i+2; return s.slice(0,k)+cycle(s[k],step)+s.slice(k+1) }
  const matches=(s,goal)=>Array.from(goal,(g,i)=>+(s[i+2]===g)).reduce((a,b)=>a+b,0);
  // A gallery tile and its editable copy use exactly the same code.
  function sampleCode(i){
    const k=i%perSize;
    return (samples[i][2]||String([0,1,2,4,3,5][k%6])+String(k%3))+samples[i][1]
  }
  function start(i){
    const t=samples[i][1],k=i%perSize;
    let code=sampleCode(i);
    if(i<12){
      for(let n=0;n<Math.min(4,2+Math.floor(i/3));n++) code=turn(code,(i+n)%4,-1-((i+n)%Math.min(3,1+Math.floor(i/3))));
    }else{
      const positions=Array.from(t,(_,j)=>j).filter(j=>!anchor(t[j]));
      const count=Math.min(positions.length,Math.round(positions.length*(.17+.025*k))+1);
      let seed=87324+i*718;
      for(let j=0;j<count;j++){
        seed=(Math.imul(seed,1664525)+1013904223)>>>0;
        const pos=positions.splice(seed%positions.length,1)[0];
        code=turn(code,pos,-1-(seed>>>8)%Math.min(family(t[pos]).length-1,1+(k>>2)))
      }
    }
    return code
  }
  function shuffle(s,goal=''){
    const before=s.slice(2);
    const tiles=Array.from(before,c=>rotate(c,Math.floor(Math.random()*family(c).length)));
    // A user code can have no movable pieces, or just a single two-way piece.
    // Avoid re-rolling indefinitely if there is no third possible arrangement.
    const distinct=v=>v!==before&&v!==goal;
    let v=tiles.join('');
    for(let i=0;!distinct(v)&&i<tiles.length;i++){
      if(anchor(tiles[i]))continue;
      for(let j=1;j<family(tiles[i]).length&&!distinct(v);j++){
        tiles[i]=rotate(tiles[i]);v=tiles.join('')
      }
    }
    return s.slice(0,2)+(distinct(v)?v:before)
  }
  const decode=(h)=>{
    try{const x=new URLSearchParams(decodeURIComponent(String(h).replace(/^#/,''))).get('p'); return valid(x)?x:null}catch{return null}
  };
  const vkLink=(id,s)=>/^[1-9]\d{0,12}$/.test(id)&&valid(s)?'https://vk.ru/app'+id+'#p='+s:null;
  function validSample(entry,practice=false){
    return !!entry&&Number.isInteger(entry.id)&&!!samples[entry.id]&&valid(entry.value)
      &&samples[entry.id][1].length+2===entry.value.length
      &&Array.from(samples[entry.id][1]).every((c,j)=>{
        const current=entry.value[j+2];
        return practice&&anchor(c)?current===c:family(current)===family(c)
      })
  }
  function unfinished(i,entry){
    return validSample(entry,true)&&entry.id===i&&entry.value.slice(2)!==samples[i][1]
  }
  function openSample(i,practice=false,lesson=null){
    if(!practice)return sampleCode(i);
    return unfinished(i,lesson)?lesson.value:start(i)
  }
  function readWork(raw){
    const drafts={};
    for(const n of sizes){
      const v=raw?.drafts?.[n];
      if(valid(v)&&side(v)===n)drafts[n]=v
    }
    const clean=(e,practice)=>validSample(e,practice)?{id:e.id,value:e.value}:null;
    const work={size:sizes.includes(raw?.size)?raw.size:2,drafts,lesson:clean(raw?.lesson,true)};
    if(validSample(raw?.copy))work.copy=clean(raw.copy);
    // Keep an old diagonal template as free work without replacing an existing draft.
    else if(valid(raw?.copy?.value)){
      const v=raw.copy.value,n=side(v);
      if(n%2&&samples[raw.copy.id]?.[1]?.length===n*n&&/^[0-3]+$/.test(v.slice(2))){
        if(!drafts[n]){drafts[n]=v;work.size=n}
        else if(drafts[n]!==v)work.legacyCopy=v
      }
    }
    if(!work.legacyCopy&&valid(raw?.legacyCopy))work.legacyCopy=raw.legacyCopy;
    return work
  }
  const engine={indices,family,angle,anchor,rotate,across,down,steps,sampleCode,openSample,unfinished,readWork,sizes,side,perSize,palettes,fabrics,samples,initial,valid,turn,matches,start,shuffle,decode,vkLink};
  if(typeof module!=='undefined')module.exports=engine;else root.Patterns=engine;
})(globalThis);

;
/* Each move works on an orbit of *cells*. Reflections change the shape
   as well as its coordinates. All operations preserve the share-code format. */
(function(root){
  const node=typeof module==='object',P=node?require('./core.js'):root.Patterns;
  const modes=['single','left','top','cross','wheel'];
  const shift=(i,n,op)=>{
    const x=i%n,y=Math.floor(i/n);
    return op==='left'?y*n+n-1-x:op==='top'?(n-1-y)*n+x:x*n+n-1-y
  };
  const transform=(c,op)=>op==='left'?P.across(c):op==='top'?P.down(c):P.rotate(c);
  function entire(code,op){
    const n=P.side(code),a=[];
    for(let i=0;i<n*n;i++)a[shift(i,n,op)]=transform(code[i+2],op);
    return code.slice(0,2)+a.join('')
  }
  function axis(n,i,mode){
    if(n%2===0||mode==='single')return '';
    const mid=(n-1)/2,x=i%n,y=Math.floor(i/n);
    if(mode==='wheel')return x===mid&&y===mid?'hub':'';
    const a=mode!=='top'&&x===mid,b=mode!=='left'&&y===mid;
    return a&&b?'both':a?'vertical':b?'horizontal':''
  }
  // Motifs lying on a mirror line must be symmetric about that line.
  // Choose a goose whose base is on the same side as the old dark corner.
  const allowed={vertical:'46NSIKUVOX',horizontal:'57EWJMUVOX',both:'UVOX',hub:''};
  function legal(c,ax){
    if(!ax||P.anchor(c)||allowed[ax].includes(c))return c;
    if(ax==='hub')return 'B';
    if(ax==='both')return 'U';
    if(P.family(c)==='0123')return (ax==='vertical'?'4664':'5577')[+c];
    return P.rotate(c)
  }
  function cycle(c,ax){
    if(P.anchor(c))return P.turn('00'+c,0)[2];
    let v=c;
    for(let j=0;j<4;j++){
      v=P.rotate(v);
      if(legal(v,ax)===v)return v
    }
    return legal(c,ax)
  }
  function orbit(n,i,mode,c){
    const items=new Map([[i,c]]);
    let j=i,d=c;
    if(mode==='wheel'){
      for(let a=1;a<4;a++){j=shift(j,n,'wheel');d=P.rotate(d);items.set(j,d)}
    }else if(mode!=='single'){
      if(mode!=='top')items.set(shift(i,n,'left'),P.across(c));
      if(mode!=='left')for(const [k,v] of [...items])items.set(shift(k,n,'top'),P.down(v))
    }
    return items
  }
  function fold(code,mode){
    if(mode==='single')return code;
    const n=P.side(code),parts=[];
    for(let i=0;i<n*n;i++){
      if(parts[i])continue;
      const c=legal(code[i+2],axis(n,i,mode));
      for(const [k,d] of orbit(n,i,mode,c))parts[k]=d
    }
    return code.slice(0,2)+parts.join('')
  }
  function draw(code,i,mode,brush=''){
    const n=P.side(code),ax=axis(n,i,mode),parts=Array.from(code.slice(2)),old=parts[i];
    if(!P.family(old)||!modes.includes(mode)||brush&&!P.family(brush))return code;
    const shape=brush?legal(brush,ax):old;
    const c=shape===old?cycle(old,ax):shape;
    for(const [k,v] of orbit(n,i,mode,c))parts[k]=v;
    return code.slice(0,2)+parts.join('')
  }
  const api={shift,entire,modes,axis,fold,draw};
  if(node)module.exports=api;else root.Symmetry=api
})(globalThis);

;
/* Each set has an independent entry point. A pair, mirrored quartet or
   pinwheel stays symmetric throughout the puzzle, including after reload. */
(function(root){
  const node=typeof module==='object',P=node?require('./core.js'):root.Patterns,S=node?require('./symmetry.js'):root.Symmetry;
  const sets=[
    ['Небесная стёжка',5,0, [12,17,18,13,14]],
    ['Письмо из лета',1,2, [15,16,19,20,21]],
    ['Северное сияние',3,5, [23,22,27,31,36]],
    ['Сад за калиткой',4,1, [37,40,43,45,42]],
    ['Ветер с моря',0,5, [38,39,44,41,46]],
    ['Лесные кружева',4,2, [47,61,62,64,69]],
    ['Танец на ветру',3,0, [60,63,67,68,65]],
    ['Зимний сад',5,4, [66,70,71,87,84]],
    ['Речные истории',0,2, [85,91,86,92,88]],
    ['Бабушкин сундук',1,3, [89,90,93,94,95]]
  ].map(([title,base,accent,ids],i)=>({title,base,accent,ids,i}));
  const rule={
    left:['Зеркало','Слева и справа детали меняются вместе.'],
    top:['Отражение','Верх и низ повторяют друг друга.'],
    cross:['Четыре угла','Один поворот отражается в остальных углах.'],
    wheel:['Вертушка','Детали поворачиваются вместе вокруг центра.']
  };
  const per=5,slot=i=>Math.floor(i/per),order=[0,1,2,3,4,3,2,1,0],prize=4,bonus=20;
  const tasks=sets.flatMap(({i,ids,base,accent})=>ids.map((sample,j)=>{
    const id=per*i+j,scheme=P.samples[sample][1];
    const goal=''+(j===1||j===3?accent:base)+[0,2,0,1,0][j]+scheme;
    const preferred=['wheel','left','top','cross','wheel'][j];
    const mode=[preferred,'cross','wheel','left','top'].find(key=>S.fold(goal,key)===goal);
    if(!mode)throw Error('Missing symmetry in sample '+sample);
    const groups=[],seen=new Set();
    for(let k=0;k<scheme.length;k++){
      if(P.anchor(scheme[k])||seen.has(k))continue;
      const changed=S.draw(goal,k,mode);
      const group=Array.from(scheme,(ch,index)=>ch===changed[index+2]?-1:index).filter(index=>index!==-1);
      if(!group.length)throw Error('Motionless patch in '+sample);
      for(const q of group)seen.add(q);
      groups.push(group)
    }
    // A replay presents exactly the same board. Scatter mistakes across the
    // different orbits, with a gentler first game for every exhibit.
    groups.sort((a,b)=>b.length-a.length||a[0]-b[0]);
    const edits=Math.min(groups.length,1+i+j);
    let start=goal;
    for(let r=0;r<edits;r++){
      const k=groups[r][0],period=periodOf(goal,k,mode);
      const ticks=1+((r+j)*(i+1))%Math.min(period-1,i<2?1:i<6?2:3);
      for(let a=0;a<period-ticks;a++)start=S.draw(start,k,mode)
    }
    return {id,sample,set:i,name:P.samples[sample][0],n:P.side(goal),goal,mode,groups,start}
  }));
  function periodOf(v,k,mode){
    let next=v;
    for(let m=1;m<=4;m++){next=S.draw(next,k,mode);if(next===v)return m}
    throw Error('Open orbit')
  }
  function next(t,v,i){
    if(!Number.isInteger(i)||i<0||i>=v.length-2||P.anchor(v[i+2]))return v;
    // On the far side of a mirror, clockwise is counterclockwise. Use the
    // same driving cell even if a player chooses its reflected partner.
    const group=t.groups.find(g=>g.includes(i));
    return group?S.draw(v,group[0],t.mode):v
  }
  function gap(t,v,group){
    const i=group[0];let w=v;
    for(let step=0;step<4;step++){
      if(w[i+2]===t.goal[i+2])return step;
      w=next(t,w,i)
    }
    return Infinity
  }
  const hint=(t,v)=>t.groups.find(g=>gap(t,v,g)>0);
  const left=(t,v)=>t.groups.filter(g=>v[g[0]+2]!==t.goal[g[0]+2]).length;
  function valid(t,v){
    if(!t||!P.valid(v)||v.length!==t.goal.length||v.slice(0,2)!==t.goal.slice(0,2))return false;
    if(!Array.from(t.goal.slice(2),(ch,i)=>P.anchor(ch)?ch===v[i+2]:P.family(ch)===P.family(v[i+2])).every(Boolean))return false;
    return S.fold(v,t.mode)===v&&t.groups.every(g=>gap(t,v,g)<4)
  }
  const done=(won,i)=>sets[i].ids.filter((_,k)=>won.includes(i*per+k)).length;
  const earned=won=>won?.length?won.length*prize+sets.filter(s=>done(won,s.i)===per).length*bonus:0;
  const eligible=(won,id)=>Number.isInteger(id)&&!!tasks[id]&&(!(id%per)||won.includes(id-1));
  function read(b){
    const won=[],pending={};
    for(const t of tasks){
      const id=t.id;
      if(!eligible(won,id))continue;
      if(Array.isArray(b.duets)&&b.duets.includes(id))won.push(id);
      const v=b.duetDrafts?.[id];
      if(v&&v!==t.goal&&valid(t,v))pending[id]=v
    }
    const result={duets:won,duetDrafts:pending};
    if(Number.isInteger(b.lastDuet)&&eligible(won,b.lastDuet))result.lastDuet=b.lastDuet;
    return result
  }
  function resume(book){
    if(Number.isInteger(book.lastDuet)&&eligible(book.duets,book.lastDuet))return slot(book.lastDuet);
    const pending=tasks.find(t=>book.duetDrafts[t.id]&&eligible(book.duets,t.id));
    if(pending)return pending.set;
    return Math.max(0,sets.findIndex(s=>done(book.duets,s.i)<per))
  }
  function finish(book,id,v){
    if(!eligible(book.duets,id)||v!==tasks[id].goal)return 0;
    book.lastDuet=id;
    delete book.duetDrafts[id];
    if(book.duets.includes(id))return 0;
    book.duets.push(id);book.duets.sort((a,b)=>a-b);
    return prize+(done(book.duets,slot(id))===per?bonus:0)
  }
  const api={tasks,sets,order,per,slot,prize,bonus,rule,done,next,gap,hint,left,valid,earned,eligible,read,resume,finish};
  if(node)module.exports=api;else root.Duets=api
})(globalThis);

;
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
  function cloth(c,p,f,light,cols=palettes[p]){
    const rnd=seed(6548+light*126);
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
  let texture;
  function weaveTexture(){
    const r=seed(112),map=new Float32Array(size*size*4);
    const warp=Array.from({length:size},()=>r()*9);
    for(let y=0;y<size;y++){
      const row=r()*8, wobble=Math.sin(y/36)*.38;
      for(let x=0;x<size;x++){
        const u=(x+wobble)*Math.PI/2, v=(y+Math.cos(x/53)*.39)*Math.PI/2;
        const light= .86+ .085*Math.sin(u)*Math.cos(v)+.032*(Math.cos(u)-Math.sin(v))+(warp[x]+row+r()*14)*.008;
        const i=(y*size+x)*4;
        map[i+3]=light;
        for(let ch=0;ch<3;ch++)map[i+ch]=r()*9-2
      }
    }
    return map
  }
  function weave(c){
    const img=c.getImageData(0,0,size,size),a=img.data;
    const map=texture||(texture=weaveTexture());
    for(let i=0;i<a.length;i+=4){
      const light=map[i+3];
      for(let j=i;j<i+3;j++)a[j]=a[j]*light+map[j]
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
  // Render each fabric once per colour, including printed accent fabrics.
  // Cache only unrotated pieces. On the board CSS handles quarter turns,
  // and the gallery and all exported images use the same canvases.
  const textiles=new Map(),pieces=new Map();
  function material(p,f,tone){
    const id=[p,f,tone].join('-');
    if(textiles.has(id))return textiles.get(id);
    const el=canvas(),c=el.getContext('2d',{willReadFrequently:true});
    const accent=tone==='G'||tone==='Y';
    const colors=accent?[...palettes[p]]:palettes[p];
    if(accent)colors[1]=tone==='G'?['#eaa42e','#efa933','#fff2ba','#ed9558','#e79738','#efad38'][p]:'#c55b42';
    cloth(c,p,+f,+(tone==='L'),colors);weave(c);
    if(textiles.size>=12)textiles.delete(textiles.keys().next().value);
    textiles.set(id,el);return el
  }
  const goose=[[0,1],[.5,0],[1,1]];
  const shapes={
    '4567':[goose],NESW:[goose],
    IJKM:[[[0,.5],[1,.5],[1,1],[0,1]]],
    OX:[[[.32,0],[.68,0],[.68,1],[.32,1]]],
    UV:[[[0,0],[1,0],[.5,.5]],[[0,1],[1,1],[.5,.5]]],
    BCRA:[[[0,.5],[.5,0],[1,.5],[.5,1]]]
  };
  function piece(p,f,symbol){
    const group=Patterns.family(symbol);
    if(group==='0123')return block(p,f);
    const id=[p,f,Patterns.anchor(symbol)?symbol:group].join('-');
    if(pieces.has(id))return pieces.get(id);
    const el=canvas(),c=el.getContext('2d');
    const base=group==='LDGY'?symbol:group==='NESW'||'CR'.includes(symbol)?'D':'L';
    const inset='RA'.includes(symbol)?'G':base==='D'?'L':'D';
    c.drawImage(material(p,f,base),0,0);
    for(const shape of shapes[group]||[]){
      c.save();c.beginPath();
      shape.forEach(([x,y],j)=>j?c.lineTo(x*size,y*size):c.moveTo(x*size,y*size));
      c.closePath();c.clip();c.drawImage(material(p,f,inset),0,0);
      c.lineJoin='round';c.lineWidth=7;c.strokeStyle='#46200d50';c.stroke();
      c.setLineDash([9,8]);c.lineWidth=4;c.strokeStyle='#fff9dbcd';c.stroke();c.restore()
    }
    for(let i=0;i<4;i++){
      const g=c.createLinearGradient(0,0,18,0);g.addColorStop(0,'#2c160e55');g.addColorStop(.4,'#2c160e14');g.addColorStop(1,'#fff8d500');
      c.fillStyle=g;c.fillRect(0,0,18,size);c.translate(size,0);c.rotate(Math.PI/2)
    }
    c.setLineDash([9,8]);c.lineWidth=4;c.strokeStyle='#4b351550';c.strokeRect(12,12,size-24,size-24);
    c.lineWidth=2.5;c.strokeStyle='#fff6d8d9';c.strokeRect(12,11,size-24,size-24);
    if(pieces.size>=32)pieces.delete(pieces.keys().next().value);
    pieces.set(id,el);return el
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
    const span=w-2*pad;
    c.fillStyle=palettes[code[0]][1];c.fillRect(0,0,w,w);c.imageSmoothingQuality='high';
    if(bind){
      c.strokeStyle='#ffedd3';c.lineWidth=w*.002;c.setLineDash([w*.007,w*.005]);c.strokeRect(pad*.5,pad*.5,w-pad,w-pad);
    }
    // Draw the textile once per design. A 6×6 quilt of 10×10 blocks needs
    // 100 piece draws + 36 placements instead of 3,600 source resamples.
    if(reps>1){
      const patch=quilt(code,1,0,Math.ceil(span/reps));
      const edge=k=>pad+Math.round(k*span/reps);
      for(let y=0;y<reps;y++)for(let x=0;x<reps;x++){
        const dx=edge(x+1)-edge(x),dy=edge(y+1)-edge(y);
        c.save();c.translate(edge(x)+dx/2,edge(y)+dy/2);
        if(layout===1)c.scale(x%2?-1:1,y%2?-1:1);
        const r=layout===2?(y%2)*2+x%2:0;
        if(r)c.rotate(r*Math.PI/2);
        const u=r%2?dy:dx,v=r%2?dx:dy;
        c.drawImage(patch,-u/2,-v/2,u,v);c.restore()
      }
    }else{
      const dim=Patterns.side(code),s=span/dim;
      Array.from(code.slice(2)).forEach((ch,i)=>{
        const a=Patterns.anchor(ch)?0:Patterns.angle(ch);
        tile(c,piece(+code[0],+code[1],ch),pad+i%dim*s,pad+Math.floor(i/dim)*s,s,a)
      })
    }
    return el
  }
  return {block,piece,swatch,quilt,material};
})();

;
'use strict';
(()=>{
  const find=id=>document.getElementById(id);
  const title=find('name'),grid=find('cover'),sets=Duets.sets;
  let index=0;
  function show(n){
    index=(n+sets.length)%sets.length;
    const set=sets[index],pieces=set.ids.map((_,k)=>Cloth.quilt(Duets.tasks[index*5+k].goal,1,0,234));
    grid.replaceChildren();
    for(const k of Duets.order){
      const tile=document.createElement('canvas');
      tile.width=tile.height=pieces[k].width;
      tile.getContext('2d').drawImage(pieces[k],0,0);
      grid.append(tile)
    }
    grid.style.borderColor=Patterns.palettes[set.base][1];
    grid.parentNode.dataset.caption=set.title;
    grid.parentNode.setAttribute('aria-label','Одеяло «'+set.title+'», '+(index+1)+' из '+sets.length);
    title.textContent=set.title;
    document.querySelector('.hero .go').textContent='К серии «'+set.title+'»';
    document.querySelector('.hero .go').href='./#duets-'+(index+1)
  }
  find('previous').onclick=()=>show(index-1);
  find('next').onclick=()=>show(index+1);
  const design=find('design');
  function reveal(){if(location.hash==='#design'){design.open=true;design.scrollIntoView()}}
  window.addEventListener('hashchange',reveal);
  document.querySelector('a[href="#design"]').onclick=()=>{design.open=true};
  reveal();show(0)
})();
