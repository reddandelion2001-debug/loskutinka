'use strict';
// core.js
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
// symmetry.js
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
// mosaic.js
/* A quilt assembled from individual square patterns. Keep the actual pattern
   codes, so changing the favourites album cannot alter an existing quilt. */
(function(root){
  const node=typeof module==='object',P=node?require('./core.js'):root.Patterns,S=node?require('./symmetry.js'):root.Symmetry;
  const dimension=n=>Number.isInteger(n)&&n>=1&&n<=6;
  function clean(raw){
    if(!dimension(raw?.cols)||!dimension(raw?.rows)||!Array.isArray(raw.blocks)||raw.blocks.length!==raw.cols*raw.rows)return null;
    const blocks=Array.from(raw.blocks);
    if(!blocks.every(P.valid))return null;
    const edge=Number.isInteger(raw.edge)&&P.palettes[raw.edge]?raw.edge:+blocks[0][0];
    return {cols:raw.cols,rows:raw.rows,blocks,edge}
  }
  function seed(code,n=3,layout=0){
    if(!P.valid(code)||!dimension(n))return null;
    const blocks=Array.from({length:n*n},(_,i)=>{
      const x=i%n,y=Math.floor(i/n);
      let v=code;
      if(layout===1){
        if(x%2)v=S.entire(v,'left');
        if(y%2)v=S.entire(v,'top')
      }
      if(layout===2)for(let k=0;k<(y%2)*2+x%2;k++)v=S.entire(v,'wheel');
      return v
    });
    return {cols:n,rows:n,blocks,edge:+code[0]}
  }
  function resize(m,cols,rows,brush){
    if(!dimension(cols)||!dimension(rows)||!P.valid(brush)||cols===m.cols&&rows===m.rows)return m;
    const blocks=Array.from({length:cols*rows},(_,i)=>{
      const x=i%cols,y=Math.floor(i/cols);
      return x<m.cols&&y<m.rows?m.blocks[y*m.cols+x]:brush
    });
    return {cols,rows,blocks,edge:m.edge}
  }
  function put(m,k,brush,mode){
    if(!Number.isInteger(k)||!m.blocks[k]||!P.valid(brush))return m;
    const col=k%m.cols,row=Math.floor(k/m.cols);
    let diff=false;
    const blocks=m.blocks.map((val,i)=>{
      const x=i%m.cols,y=Math.floor(i/m.cols);
      const paint=mode==='one'&&k===i||mode==='row'&&row===y||
        mode==='check'&&(x+y)%2===(col+row)%2||mode==='fill';
      const next=paint?brush:mode==='turn'&&k===i?S.entire(val,'wheel'):val;
      if(val!==next)diff=true;
      return next
    });
    return diff?{...m,blocks}:m
  }
  const summary=m=>({count:m.blocks.length,squares:m.blocks.reduce((a,v)=>a+v.length-2,0),sizes:[...new Set(m.blocks.map(P.side))].sort((a,b)=>a-b)});
  const api={clean,seed,resize,put,summary};
  if(node)module.exports=api;else root.Mosaic=api
})(globalThis);

;
// duets.js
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
  // A chapter alternates familiar diagonal puzzles and pieced motifs. The
  // original 300 identifiers, win history and the number of levels stay stable.
  const counts={},newGoals=new Set();
  for(const t of levels){
    const c=Math.floor(t.id/per),pos=t.id%per,n=t.n;
    if(pos%2===1){
      let serial=counts[n]||0;
      const book=basic.indices(n).map(i=>basic.samples[i]).filter(([,v])=>/[^0-3]/.test(v));
      const [label,chart]=book[serial%book.length];
      counts[n]=serial+1;
      let target=chart,variant=Math.floor(serial/book.length);
      // Concentric rings change fabric/shape together, retaining the axes.
      for(let attempt=0;attempt<32;attempt++){
        if(variant>0){
          target=Array.from(chart,(ch,j)=>{
            const x=j%n,y=Math.floor(j/n),ring=Math.min(x,y,n-1-x,n-1-y);
            const r=variant+ring;
            if(basic.anchor(ch)){
              const bank='LDGYBCRA';return bank[(bank.indexOf(ch)+r)%bank.length]
            }
            if(r%5===1)return basic.rotate(ch,2);
            if(r%5===2&&'4567NESW'.includes(ch))return 'NESW4567'['4567NESW'.indexOf(ch)];
            if(r%5===3&&'IVJUKM'.includes(ch))return basic.rotate(ch,2);
            if(r%5===4&&'UV'.includes(ch))return basic.rotate(ch);
            return ch
          }).join('')
        }
        if(!newGoals.has(target))break;
        variant++
      }
      if(!newGoals.has(target)){
        const original=t.goal,r=rng(278328+t.id*911),cells=[...target].map((v,i)=>i).filter(i=>!basic.anchor(target[i]));
        const scramble=target.split('');
        const count=Math.min(cells.length,Math.max(2,Math.round(cells.length*(.28+pos*.045+t.id/1800))));
        for(let i=0;i<count;i++){
          const j=cells.splice(r(cells.length),1)[0];
          scramble[j]=basic.rotate(target[j],-1-r(Math.min(basic.family(target[j]).length-1,t.id<3?1:t.id<12?2:3)))
        }
        t.legacy=original;t.goal=target;t.start=scramble.join('');t.name=label;
        t.rule=label+' · '+([...target].some(basic.anchor)?'Квадраты и ромбы уже пришиты.':'Поверните детали по образцу.');
        newGoals.add(target)
      }
    }
    // Shared palettes let independent blocks read as one textile.
    const harmonies=[[4,2,4,0,1,4],[1,4,1,2,4,1],[2,2,4,2,1,2],[5,0,5,0,5,0],[1,3,1,3,1,1],[4,4,0,4,4,4]];
    const scheme=([15,20,35,41].includes(c)?[5,5,5,5,5,5]:
      [10,23,48].includes(c)?[1,2,4,1,4,2]:c<6?harmonies[c]:null);
    if(scheme)t.palette=scheme[pos];
    else{
      const primary=[4,1,2,0,3,5][c%6];
      t.palette=(pos===1||pos===4)?[5,2,1,1,0,3][primary]:primary
    }
  }
  function resume(stage,v){
    if(typeof v!=='string'||v.length!==stage.goal.length)return null;
    if(stage.legacy&&/^[0-3]+$/.test(v)){
      // Preserve remaining turns for an in-flight diagonal level. Fixed
      // inserts cannot take a turn, and rotations of a bar have two states.
      v=Array.from(stage.goal,(ch,i)=>basic.rotate(ch,-basic.steps(v[i],stage.legacy[i]))).join('');
      if(v===stage.goal)return stage.start
    }
    return v!==stage.goal&&Array.from(stage.goal,(ch,i)=>basic.anchor(ch)?ch===v[i]:basic.family(ch)===basic.family(v[i])).every(Boolean)?v:null
  }
  const next=done=>{const set=new Set(done);return levels.findIndex(x=>!set.has(x.id))};
  const solved=(v,t)=>v===t.goal;
  const turn=(v,j)=>v.slice(0,j)+basic.rotate(v[j])+v.slice(j+1);
  function hint(v,t){const j=[...v].findIndex((a,k)=>a!==t.goal[k]);return j<0?null:{index:j,turns:basic.steps(v[j],t.goal[j])}}
  function sanitize(s){
    const known=new Set(Array.isArray(s?.won)?s.won:[]), done=[];
    for(let i=0;i<total && known.has(i);i++)done.push(i);
    const pinned=Number.isInteger(s?.pinned)&&s.pinned>=0&&(s.pinned+1)*per<=done.length?s.pinned:-1;
    const trim=[0,1,2].includes(s?.trim)?s.trim:0;
    const last=s?.progress;
    const stage=last&&Number.isInteger(last.id)&&levels[last.id];
    const value=stage&&stage.id===next(done)?resume(stage,last.v):null;
    const progress=value?{id:stage.id,v:value}:null;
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
// letters.js
/* Each chapter has a letter, a matching textile, and a reply. The styles are
   independent of daily quests and can always be revisited after delivery. */
(function(root){
  const node=typeof module==='object',P=node?require('./core.js'):root.Patterns;
  const J=node?require('./journey.js'):root.Journey;
  const articles=['Одеяло','Дорожка','Гирлянда','Плед','Сердечко'];
  const chapterSlot=c=>c%articles.length;
  const penPals=['Лоскутинка','Кот Рыжик','Зайка','Совушка','Ёжик Топа','Лисичка Искорка','Панда Бусинка'];
  const pictures=['friend3', 'shop-0','shop-1','shop-2','shop-9','shop-10','shop-11'];
  const notes=[
    [0,12,0,'Я набрала на лугу целую охапку ромашек. А к вечеру они закрылись! Давай сошьём одеяло, на котором лето не кончится?','Я укрылась до самого носа. Кажется, даже зимой теперь будет пахнуть ромашками.'],
    [4,35,1,'Я принёс из сада семь яблок. Одно уже укатилось под стол. Постелем на стол дорожку, чтобы остальные лежали смирно?','Все шесть на месте. Седьмое нашлось в моём кармане!'],
    [2,18,2,'Пчёлы завтра прилетят на чай. Как они узнают наш домик среди жёлтых цветов? Повесим над одеялом флажки!','Пчёлки прилетели точно к чаю. И мёд с собой принесли.'],
    [1,28,0,'Я хотел поймать рыбку, а поймал собственный хвост. Можно сухой плед, пока он сохнет?','Я завернулся в твой плед. Из меня и хвоста получилась булочка.'],
    [3,43,1,'Чай с малиной согрел мне крылья. А чем мне согреть тебя? Давай повесим в окне сердечко, чтобы все знали, куда лететь за теплом.','Из леса сердечко видно даже в сумерках. Я больше не собьюсь с дороги.'],
    [5,32,4,'На тропинке остались следы зайца, ежа и мои. Сшей мне лесное одеяло, чтобы по узорам я могла найти дорогу домой.','Свернулась клубочком, подвела лапкой по тропинке и сразу оказалась дома.'],
    [0,10,3,'Сквозняк рассыпал мои лоскутки. Самые длинные я поймала и разложила полосками. Так и просятся в дорожку!','Ветер заглянул ещё раз. Теперь он только гладит швы.'],
    [6,24,5,'Я слушала капель и считала капли. На двадцать третьей забыла, на какой остановилась. Повесим по флажку на каждую нотку?','Кап-кап, шур-шур. У нас теперь свой оркестр!'],
    [3,25,5,'Ласточки попросили мягкое место для первого полёта. Давай сложим плед на полку под самым гнездом.','Все птенцы долетели сами. А потом прилетели на плед отдохнуть.'],
    [2,38,2,'Сегодня за мной до самого порога бежал солнечный зайчик. Хочу оставить ему в окне маленькое сердце.','Он вернулся с утра и разбудил меня тёплым пятнышком на носу.'],
    [4,69,4,'Я нашёл клевер с четырьмя листочками! Давай спрячем его между слоями одеяла на счастье.','Во сне все мои иголки оказались швейными. Я сшил одеяло за одну ночь!'],
    [0,4,3,'На рассвете небо было полосатым, как мои ленточки. Поможешь перенести эти полоски на стол?','Поставила на рассвет чашку молока. Даже завтрак стал нарядным.'],
    [5,15,3,'На ветке сирени пять цветков в ряд. Можно мне такую же цепочку, только из флажков?','Сирень отцвела, а наша веточка по-прежнему нарядная.'],
    [6,47,4,'Я открыла окно и читала про сад. Ветер перелистнул сразу три страницы. Укроемся с книжкой одним пледом?','Теперь у книжки закладка из ниточки, а у меня ещё одна любимая история.'],
    [2,37,1,'В честь первого пиона устроим праздник. Вместо букета в окошке пусть распустится сердечко.','Пахнет пионами даже издалека. Или это у меня нос в пыльце?'],
    [3,16,5,'К рассвету на траве собираются крошечные огоньки. А я как раз ложусь спать. Можно забрать их с собой на одеяле?','Закрыла глаза и увидела целую поляну маленьких огоньков.'],
    [1,19,0,'Я сложил бумажные кораблики. Нужна тихая река для плавания по столу. Попробуем сшить реку?','Корабли благополучно доплыли от блюдца до сахарницы.'],
    [4,64,1,'Я нёс землянику домой, а нашёл на иголках три красных лоскутка. Украсим ими домик?','Теперь я отличаю ягодки от флажков. Ягодки пахнут!'],
    [0,42,5,'У васильков удивительный синий цвет. Соберём его в плед и достанем зимой, когда захочется лета.','Убрала наш июнь на полку, между двумя тёплыми одеялами.'],
    [5,26,2,'По дороге с сенокоса я сплела косичку из колосков. Нужна мягкая подвеска, чтобы завязать её бантиком.','Получилось сердце с запахом тёплого хлеба.'],
    [6,44,5,'С высоты горы видны озёра, тропки и даже наш дом. Сошьём одеяло, похожее на карту?','Я дошла лапкой до края карты. За ним начинается новое путешествие!'],
    [2,39,0,'Облака зацепились за яблоню. Я собрал клочки в корзинку. Сошьём из них кружевную дорожку?','На краешек облака села бабочка. Я постарался её не спугнуть.'],
    [1,20,1,'У каждой вишенки есть подружка. Повесим над одеялом флажки, чтобы они тоже качались вместе?','Я подул на них. Качаются все до одного!'],
    [4,41,0,'Мои иголки после дождя сохнут быстро. А лапки всё ещё холодные. Заверни их в пёстрый плед.','Перестал дрожать и наконец расслышал, как дождь стучит в крышу.'],
    [3,46,5,'Светлячки ищут место для ночного бала. Сошьём сердце и повесим в окне вместо фонаря?','Бал закончился на рассвете. Самый маленький светлячок уснул на ленточке.'],
    [0,33,2,'Ветер прошёл по полю, и колоски наклонились один за другим. Давай сошьём одеяло в память о золотом лете.','Прилегла на минутку и услышала, как зашуршало поле.'],
    [5,21,2,'Кончик моего хвоста оставляет на столе рыжую полоску. Давай сошьём дорожку ещё краше.','Я села совсем тихо. Пусть сегодня все любуются дорожкой.'],
    [4,14,4,'Одно золотое яблоко так и осталось на верхушке. Для него я придумал праздничные флажки. Сошьём?','Ветер качнул флажки, и яблоко упало прямо в мою корзину.'],
    [6,40,2,'Пирог в духовке. Пока он печётся, можно устроиться у окошка под клетчатым пледом.','Пирог поспел как раз к последнему стежку!'],
    [2,45,2,'Я поймал кленовый листочек в форме сердца. Повторим его на ткани, пока листочек не свернулся?','У листочка теперь есть тёплый двойник.'],
    [1,13,1,'Наловил целую корзинку осенних листьев. Очень хочется завернуться в них, но они колются. А если сшить такое одеяло?','Укутался вместе с хвостом. Листья больше не колются!'],
    [5,23,2,'У меня порвалась нитка с янтарными бусами. Расстели на столе дорожку, я буду собирать их по одной.','Последняя бусинка спряталась в уголке, прямо у золотого шва.'],
    [0,6,1,'Сегодня вечером придут друзья. Повесим над одеялом флажки из самых дорогих обрезков. У каждого своя история.','Рыжик сразу узнал лоскуток от своего первого пледа.'],
    [3,17,3,'Дым над крышей складывается колечками. Повторим их на пледе для вечернего чтения?','Когда закрываешь книжку, история продолжается в узоре.'],
    [4,65,1,'Оставим птицам все ягоды на ветке. А себе сошьём маленькое рябиновое сердце.','Снегири прилетели за ягодами и долго разглядывали окошко.'],
    [6,22,5,'Утром трава стала серебряной от инея. А можно мне такое же одеяло, только тёплое?','Накрылась им и жду. Ни одна льдинка не растаяла!'],
    [3,87,0,'Я запомнила узор на стекле до восхода солнца. Перенеси его на дорожку, пока я не забыла.','Солнце растопило рисунок на окне. На столе он остался.'],
    [0,36,5,'За ночь всё побелело. Хочется добавить к снегу хотя бы несколько ярких треугольничков.','Сразу стало видно, где у нас праздник!'],
    [2,30,1,'Варежки я связал, а лапы всё равно мёрзнут. Оказалось, я забыл про задние. Сошьём для них плед?','Все четыре лапы передают спасибо.'],
    [5,0,1,'Почтальон перепутал два домика с одинаковыми крышами. Давай отметим наше окошко сердечком.','Только что пришло письмо. Впервые без единой лишней остановки.'],
    [1,31,5,'Я нарисовал на льду целых восемь кругов. Скоро их засыплет снегом. Давай сохраним узоры на одеяле?','Укутался на берегу. Сверху это похоже на огромную снежинку с хвостиком!'],
    [3,27,5,'Небо усыпано звёздами. Мне нужна дорожка на стол, чтобы отметить, в каком порядке они зажигаются.','Первой нашлась Полярная. Остальные выстроились за ней.'],
    [4,60,4,'До самой верхушки ёлки я не дотянулся. Давай повесим гирлянду пониже, над нашим одеялом.','Теперь я зажигаю праздник, просто подняв нос.'],
    [6,84,5,'Сегодня снег падает совсем тихо. Я укрою пледом кресло, чтобы даже оно не скрипело.','Слышишь? Это снежинки шепчутся за окном.'],
    [0,70,2,'Я положила в чай корицу и сразу вспомнила, как мы начинали шить. Сделаем маленькое сердце на память?','На ленточке завязала узелок. Чтобы помнить этот вечер.'],
    [2,34,0,'По стене рассыпались блики от чашки. Я насчитал шесть! Поймаем их по одному в каждый узор одеяла?','К вечеру пятнышки ушли со стены и остались на ткани.'],
    [4,88,4,'Нашёл первый подснежник. Рвать не стал, а зарисовал на обороте выкройки. Сошьём дорожку про весну?','У стола теперь тоже наступила весна.'],
    [5,11,3,'В каждом письме от друзей нашёлся лоскуток. Давай натянем нитку и повесим их все вместе.','Теперь даже издалека видно, сколько у нас друзей.'],
    [1,94,1,'На ярмарке я выбрал по кусочку из каждой корзинки. Может, из них получится один большой плед?','Хозяева корзинок пришли посмотреть. Каждый нашёл свой кусочек.'],
    [0,63,1,'Наш самый первый лоскуток всё это время лежал у меня в кармане. Пришьём его к сердцу нашего домика?','Мы начинали с одного пустого кресла. Теперь в каждом уголке есть частичка твоего тепла.']
  ];
  function order(c){
    const [who,,palette,text,reply]=notes[c];
    const slot=chapterSlot(c);
    return {c,slot,name:articles[slot],palette,who:penPals[who],pic:''+pictures[who]+'.webp',text,reply}
  }
  // One source of truth for the letter, victory, fitting room and finished item.
  function parts(c,legacy=false){
    return J.levels.slice(c*J.per,(c+1)*J.per).map(t=>({id:t.id,code:''+(legacy?[0,1,2,4,3,5][(t.id%6+c)%6]:t.palette)+t.fabric+(legacy?t.legacy||t.goal:t.goal)}))
  }
  // Palette and fabric belong only to the hem. The chapter suffix distinguishes
  // orders from single studio designs, even if they use the same palette.
  function options(c){
    const palette=notes[c][2];
    return [0,2,5].map((shift,i)=>String((palette+shift)%6)+[0,2,1][i]+'~'+c)
  }
  const isOrder=(c,v)=>Number.isInteger(c)&&c>=0&&c<notes.length&&options(c).includes(v);
  function chapter(v){
    if(typeof v!=='string'||!v.includes('~'))return -1;
    const c=Number(v.split('~')[1]);return isOrder(c,v)?c:-1
  }
  // 0.5.0 saved a workshop sample instead of a recipe. Only recognize that
  // chapter's three previous stock styles. Keep other studio fabrics intact.
  function upgrade(c,v){
    if(isOrder(c,v))return v;
    if(!P.valid(v))return null;
    const old=P.samples[notes[c][1]][1];
    return options(c).find(s=>s.slice(0,2)+old===v)||null
  }
  const api={order,options,parts,articles,chapterSlot,isOrder,chapter,upgrade,count:notes.length};
  if(node)module.exports=api;else root.Post=api
})(globalThis);

;
// thread.js
/* Player ledger for the studio. Separate from the 300-level path. No network
   or device IDs. All coin sources are derived from earned, deduplicated marks. */
(function(root){
  const node=typeof module==='object',J=node?require('./journey.js'):root.Journey;
  const P=node?require('./core.js'):root.Patterns;
  const D=node?require('./duets.js'):root.Duets;
  const inRange=(x,n)=>Number.isInteger(x)&&x>=0&&x<n;
  const int=(x,max=100000)=>inRange(x,max+1)?x:0;
  const ids=(a,max)=>[...new Set(Array.isArray(a)?a.filter(x=>inRange(x,max)):[])];
  const dayKey=(d=new Date())=>Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/86400000);
  const localDay=d=>new Date(d*86400000).toLocaleDateString('ru-RU',{timeZone:'UTC',day:'numeric',month:'long'});
  const stages=[1,3,6];
  const L=node?require('./letters.js'):root.Post;
  const {articles,chapterSlot}=L;
  const unit=(s,c)=>Math.max(0,Math.min(J.per,s.won.length-c*J.per));
  const stage=(s,c)=>stages.filter(k=>unit(s,c)>=k).length;
  const prizes={order:15,fine:3,studio:5};
  const dayPrizes=[5,6,8,12];
  const seriesGift=30;
  const tags=['Подарок','Стежок','Пары','Крой'];
  const credit=(n,i)=>dayPrizes[i]+(i===0&&(n+1)%7===0?seriesGift:0);
  const earned=b=>!b?0:D.earned(b.duets)+b.given.length*prizes.order+b.fine.length*prizes.fine+b.lessons.length*prizes.studio+
    b.visits.reduce((sum,n,i)=>sum+n*dayPrizes[i],0)+Math.floor(b.visits[0]/7)*seriesGift;
  const turns=(start,goal)=>Array.from(goal,(g,i)=>P.steps(start[i],g)).reduce((a,b)=>a+b,0);
  const duration=t=>turns(t.start,t.goal);
  const bands=t=>t.bonus?'Загадка':duration(t)<=5?'Лёгкий':duration(t)<=14?'Умелый':duration(t)<=32?'Сложный':'Мастер';
  // A fixed deck for each date and difficulty. All openings can be reproduced
  // offline, so resolving half a pair never requires a live timer in the save.
  function random(seed){
    let s=seed>>>0;
    return n=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return Math.floor(n*s/4294967296)}
  }
  function mix(a,r){
    for(let i=a.length-1;i>0;i--){const j=r(i+1);[a[i],a[j]]=[a[j],a[i]]}
    return a
  }
  const pairSizes=[3,6,8];
  function deck(day,size,round=0){
    const r=random((day*196613+round*47+size*9953)>>>0);
    const motifs=mix([12,13,15,18,24,37,40,43,61,64,65,66,69,87,88,91],r).slice(0,pairSizes[size]);
    return mix([...motifs,...motifs],r)
  }
  function dailyPattern(day){
    // Use all four types of patch on approachable 3 × 3 and 4 × 4 boards.
    const id=[12,13,15,18,19,21,22,23,24,25,27,29,30,31,34,35][(day*7)%16];
    const code=P.sampleCode(id),goal=code.slice(2),n=P.side(code),r=random(day*19441);
    const movable=mix(Array.from(goal,(_,i)=>i).filter(i=>!P.anchor(goal[i])),r);
    const active=movable.slice(0,Math.min(movable.length,n===3?4:6));
    let mixed=code;
    for(const i of active)mixed=P.turn(mixed,i,-1-r(Math.min(2,P.family(goal[i]).length-1)));
    // A pin always points to an earlier movable piece. There are no cycles.
    const pins={};
    for(let k=1;k<active.length;k+=2)pins[active[k]]=active[k-1];
    return {id,n,name:P.samples[id][0],goal,code,mixed,pins,limit:turns(mixed.slice(2),goal)}
  }
  const pinSource=(task,v,i)=>{const j=task.pins[i];return j!==undefined&&v[j+2]!==task.goal[j]?j:-1};
  function cut(task,code,i){
    if(!inRange(i,task.goal.length)||P.anchor(code[i+2])||pinSource(task,code,i)>=0)return code;
    return P.turn(code,i)
  }
  function cleanCut(day,c,practice=false){
    if(!c||!P.valid(c.v))return null;
    const t=dailyPattern(day);
    if(c.v.slice(0,2)!==t.code.slice(0,2)||c.v.length!==t.code.length||c.v===t.code||!inRange(c.moves,practice?1000000:t.limit))return null;
    if(!Array.from(t.goal,(ch,i)=>P.family(c.v[2+i])===P.family(ch)&&
       (!P.anchor(ch)||c.v[i+2]===ch)).every(Boolean))return null;
    return {v:c.v,moves:c.moves}
  }
  function cleanPairs(day,p){
    if(!p||!inRange(p.size,3))return null;
    const round=int(p.round),cards=deck(day,p.size,round);
    const found=ids(p.found,P.samples.length).filter(x=>cards.includes(x));
    if(found.length===pairSizes[p.size])return null;
    return {size:p.size,round,found,moves:Math.max(found.length,int(p.moves))}
  }
  function cleanRun(r,t,p){
    if(!t||!p||r?.id!==t.id||r.v!==p.v)return null;
    const touched=ids(r.touched,t.goal.length).filter(i=>t.goal[i]!==t.start[i]);
    return {id:t.id,v:p.v,count:int(r.count),help:!!r.help,used:!!r.used,touched}
  }
  function clean(raw,j,now=dayKey()){
    const b=raw?.book||{},total=j.won.length,completed=Math.floor(total/J.per);
    const given=ids(b.given,completed),fine=ids(b.fine,total);
    const lessons=ids(raw?.done,P.samples.length);
    // A letter keeps its own swatch, even after a later order occupies the same shelf.
    const swatches={};
    for(let i=0;i<Math.min(completed+1,J.titles.length);i++){
      const code=L.upgrade(i,b.swatches?.[i]);
      if(code)swatches[i]=code
    }
    const day=Math.max(now,int(b.day,now+366));
    const same=day===b.day;
    const visits=tags.map((_,i)=>int(b.visits?.[i],day+1));
    const checked=same?ids(b.checked,4).filter(i=>visits[i]>0):[];
    const home=articles.map((_,slot)=>{
      const a=b.home?.[slot];
      if(!a||!given.includes(a.c)||chapterSlot(a.c)!==slot)return null;
      const code=a.personal?null:L.upgrade(a.c,a.code);
      if(code)return {c:a.c,code};
      return P.valid(a.code)?{c:a.c,code:a.code,personal:true}:null
    });
    const main=cleanRun(b.main,J.levels[j.progress?.id],j.progress);
    const goal=b.goal;
    return {given,fine,lessons,visits,day,checked,home,main,swatches,...D.read(b),
      pins:!!b.pins,vibe:!!b.vibe,quiet:!!b.quiet,
      seen:ids(b.seen,J.titles.length),goal:typeof goal==='string'?goal.slice(0,24):'',
      chain:int(b.chain,J.total),record:int(b.record,J.total),
      round:int(b.round),records:pairSizes.map((n,i)=>b.records?.[i]>=n?int(b.records[i]):0),
      pairs:same?cleanPairs(day,b.pairs):null,cut:same?cleanCut(day,b.cut):null,practice:same?cleanCut(day,b.practice,true):null,
      bonus:null}
  }
  function refresh(b,now=dayKey()){
    if(now<=b.day)return false;
    b.day=now;b.checked=[];b.pairs=b.cut=b.practice=null;
    return true
  }
  function mark(b,idx,now=dayKey()){
    refresh(b,now);
    if(now!==b.day||!inRange(idx,4)||b.checked.includes(idx))return 0;
    const coins=credit(b.visits[idx],idx);
    b.visits[idx]++;b.checked.push(idx);
    return coins
  }
  function ready(s,c){return inRange(c,J.titles.length)&&stage(s,c)===3&&!s.book.given.includes(c)}
  function choose(s,c,code){
    if(!inRange(c,J.titles.length)||c*J.per>s.won.length||!L.isOrder(c,code)||s.book.swatches[c]===code)return false;
    s.book.swatches[c]=code;return true
  }
  function deliver(s,c,code){
    if(!L.isOrder(c,code)||!ready(s,c))return false;
    choose(s,c,code);
    s.book.given.push(c);s.book.home[chapterSlot(c)]={c,code};
    return true
  }
  function furnish(s,c,code){
    if(!s.book.given.includes(c))return false;
    if(L.isOrder(c,code)){
      choose(s,c,code);s.book.home[chapterSlot(c)]={c,code}
    }else if(P.valid(code))s.book.home[chapterSlot(c)]={c,code,personal:true};
    else return false;
    return true
  }
  function handwork(s,id){
    if(!inRange(id,P.samples.length)||!s.done.includes(id)||s.book.lessons.includes(id))return 0;
    s.book.lessons.push(id);return prizes.studio
  }
  function newRun(t,v,r){
    if(r?.id===t.id&&r.v===v)return {...r,touched:[...r.touched]};
    return {id:t.id,v,count:0,help:v!==t.start,used:false,touched:[]}
  }
  function track(t,r,v,i){
    r.v=v;
    if(i===null){r.help=true;return}
    r.count++;
    if(v[i]===t.goal[i]&&t.goal[i]!==t.start[i]&&!r.touched.includes(i))r.touched.push(i)
  }
  const charged=r=>!r.used&&r.touched.length>=3;
  function autoRow(t,r){
    if(!charged(r))return null;
    let best=[];
    for(let y=0;y<t.n;y++){
      const row=[];
      for(let x=0;x<t.n;x++){const i=y*t.n+x;if(r.v[i]!==t.goal[i])row.push(i)}
      if(row.length>best.length)best=row
    }
    if(!best.length)return null;
    const v=r.v.split('');
    best.forEach(i=>v[i]=t.goal[i]);
    r.help=r.used=true;r.v=v.join('');
    return best
  }
  function finish(s,t,r,first,now=dayKey()){
    const b=s.book,result={day:0,perfect:false,chain:0};
    if(r.v!==t.goal||r.id!==t.id||!(t.bonus?s.stars:s.won).includes(t.id))return result;
    result.day=mark(b,1,now);
    if(t.bonus){if(b.bonus?.id===t.id)b.bonus=null;return result}
    if(b.main?.id===t.id)b.main=null;
    if(!r.help&&!r.used&&r.count===duration(t)&&!b.fine.includes(t.id)){
      b.fine.push(t.id);result.perfect=true
    }
    if(first){
      b.chain=result.perfect?b.chain+1:0;
      b.record=Math.max(b.record,b.chain);
      result.chain=b.chain
    }
    return result
  }
  const api={dayKey,localDay,unit,stage,stages,articles,chapterSlot,prizes,dayPrizes,seriesGift,tags,credit,earned,turns,duration,bands,
    deck,pairSizes,dailyPattern,pinSource,cut,clean,cleanRun,refresh,mark,ready,choose,deliver,furnish,handwork,newRun,track,charged,autoRow,finish};
  if(node)module.exports=api;else root.Thread=api
})(globalThis);

;
// extras.js
/* Each mystery is defined by a rule and a visible source cell for every
   covered patch. No guessing, purchases or changes to the main quest. */
(function(root){
  const J=typeof module==='object'?require('./journey.js'):root.Journey;
  const T=typeof module==='object'?require('./thread.js'):root.Thread;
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
    ['pink','Пион','edge',170,'#ce6387'],['purple','Ирис','edge',230,'#704d9f'],['night','Полночь','edge',480,'#24244c'],
    ['hedgehog','Ёжик Топа','pal',85,9],['fox','Лисичка Искорка','pal',205,10],['panda','Панда Бусинка','pal',340,11],
    ['lantern','Фонарик','decor',125,12],['teapot','Чаепитие','decor',155,13],['horse','Конёк','decor',220,14],
    ['cherry','Вишенки','pin',35,15],['ribbon','Мятный бант','pin',85,16],['moon','Месяц','pin',155,17],
    ['winter','Зимний вечер','wall',450,'snow'],['coast','Морская дача','wall',620,'sea']
  ].map(([id,label,slot,cost,value])=>({id,label,slot,cost,value}));
  const item=id=>catalogue.find(o=>o.id===id);
  const maxPage=s=>Math.min(J.titles.length-1,Math.floor(s.won.length/J.per));
  const newCoins=(id,star=false)=>star?35:((id+1)%J.per?10:30);
  function balance(s){
    return T.earned(s.book)+10*s.won.length+20*Math.floor(s.won.length/J.per)+35*s.stars.length-s.owned.reduce((sum,id)=>sum+item(id).cost,0)
  }
  function clean(raw,j){
    const c=maxPage(j),list=a=>Array.isArray(a)?[...new Set(a)]:[];
    const stars=list(raw?.stars).filter(x=>Number.isInteger(x)&&x>=0&&x<=c);
    const owned=[],wear={};
    const m=raw?.mystery,t=Number.isInteger(m?.id)&&bonus[m.id];
    const mystery=t&&m.id<=c&&!stars.includes(m.id)&&typeof m.v==='string'&&m.v.length===t.start.length&&/^[0-3]+$/.test(m.v)&&m.v!==t.goal?{id:m.id,v:m.v}:null;
    const book=T.clean(raw,j);
    book.bonus=T.cleanRun(raw?.book?.bonus,t,mystery);
    if(!item(book.goal))book.goal='';
    const state={...j,stars,owned,wear,mystery,book};
    for(const id of list(raw?.owned)){
      const it=item(id);
      if(it&&balance(state)>=it.cost){
        owned.push(id);
        if(raw?.wear?.[it.slot]===id)wear[it.slot]=id
      }
    }
    if(owned.includes(book.goal))book.goal='';
    return state
  }
  function buy(s,id){
    const it=item(id);
    if(!it||s.owned.includes(id)||balance(s)<it.cost)return false;
    s.owned.push(id);s.wear[it.slot]=id;if(s.book?.goal===id)s.book.goal='';return true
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
// patchwork.js
/* A patch is a physical square, a goose (2:1) or one quarter of a curved block.
   Its state is measured relative to the sewn design, never to a different thumbnail. */
(function(root){
'use strict';
const P=typeof module==='object'?require('./core.js'):root.Patterns;
const byId=[
 ['Вертушка','00','0132','Четыре треугольника сходятся в центре, как крылья мельницы.'],
 ['Перелёт','10','4756','У «летящих гусей» большой треугольник летит между двумя маленькими.'],
 ['Звезда в цвету','10','star','В середине звезды целый квадрат. По сторонам пришейте четыре пары лучей.'],
 ['Луговой венок','46','L4L7G5L6L','Соберите листья вокруг золотой серединки. Квадрат в центре уже пришит.'],
 ['Медовые соты','20','3440'+'5BG7'+'5GB7'+'2661','Ромбы уже на месте. Посмотрите, куда направлены клювики по краям.'],
 ['Гуси по кругу','40','ring','На каждой четвертинке три гуся. Соедините их в один непрерывный хоровод.'],
 ['Синяя звезда','55','star','Сначала сшивают сердцевину и боковые лучи, затем добавляют верх и низ.'],
 ['Окошки','30','3GI0'+'MDLJ'+'MLDJ'+'2KK1','Соберите полоски в рамку, как на окне.'],
 ['Веретено','06','4V65U74V6','Два встречных треугольника образуют песочные часы.'],
 ['Ягодный хоровод','10','ring','Составьте из четырёх дуг кольцо. Кончик каждого гуся смотрит на следующего.'],
 ['Маяк','52','L4L'+'MBJ'+'0G3','В этой мозаике сочетаются прямые полосы, ромб и половинки квадратов.'],
 ['Солнечная роза','20','star','Когда летящие гуси окружают квадрат, рождается восьмиконечная звезда.'],
 ['Парусник','52','sail','Найдите мачту между двумя парусами. Совместите волны под лодкой.'],
 ['Земляника','10','berry','Соберите зелёные листочки над ягодой. Острый кончик ягоды смотрит вниз.'],
 ['Махаон','32','butterfly','Найдите две пары крыльев. У верхней пары светлые глазки, у нижней длинные хвостики.']
].map(([name,pair,shape,tip],i)=>{
  let n,tiles=[];
  const add=(x,y,w,h,cycle)=>tiles.push({x,y,w,h,cycle});
  if(shape==='star'){
    n=4;
    for(const x of [0,3])for(const y of [0,3])add(x,y,1,1,1);
    add(1,1,2,2,1);add(1,0,2,1,2);add(3,1,1,2,2);add(1,3,2,1,2);add(0,1,1,2,2)
  }else if(shape==='ring'){
    n=2;for(let j=0;j<4;j++)add(j%2,j>>1,1,1,4)
  }else if(['sail','berry','butterfly'].includes(shape)){
    n=shape==='butterfly'?4:3;
    for(let j=0;j<n*n;j++)add(j%n,Math.floor(j/n),1,1,4)
  }else{
    n=Math.sqrt(shape.length);
    Array.from(shape,(c,j)=>add(j%n,Math.floor(j/n),1,1,P.anchor(c)?1:P.family(c).length))
  }
  return {name,pair,shape,tip,tiles,n,id:i}
});
// Persisted IDs are permanent. Retired colourways keep their own progress and seats.
const patterns=[0,1,2,3,4,5,12,7,8,13,10,14].map(i=>byId[i]);
const retired=byId.filter(d=>!patterns.includes(d));
// Use a sewn colourway as the representative of its motif. An in-progress
// replay must not subtract a previously earned checkmark.
function catalog(a){
  return patterns.map(d=>{
    const alias=retired.find(v=>v.shape===d.shape&&a.sewn[v.id]);
    return {design:a.sewn[d.id]||a.drafts[d.id]?d:alias||d,done:!!(a.sewn[d.id]||alias)}
  })
}
function start(d){
  const v=d.tiles.map(()=>0),free=d.tiles.map((t,i)=>i).filter(i=>d.tiles[i].cycle>1);
  let seed=59415+23*d.id;
  const rand=()=>seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  let k=Math.min(({sail:5,berry:6,butterfly:9})[d.shape]||[2,3,3,4,6,4][d.id%6],free.length);
  while(k--){
    const j=free.splice((rand()>>>8)%free.length,1)[0],c=d.tiles[j].cycle;
    v[j]=c-1-(d.id>0?(rand()>>>12)%Math.min(c-1,1+Math.ceil(d.id/3)):0)
  }
  return v
}
const valid=(d,v)=>Array.isArray(v)&&v.length===d.tiles.length&&d.tiles.every((t,i)=>Number.isInteger(v[i])&&v[i]>=0&&v[i]<t.cycle);
const move=(d,v,i)=>v.map((s,k)=>k===i?(s+1)%d.tiles[i].cycle:s);
// Grid coordinates are in units of the smallest patch. Borders never split a large motif.
function plan(index){
  const kinds=[0,3,2,4,5,1,6,2,4,0,2,5,3,4,1,6,0,2,4,3,6,5,1,2,0,4,3,5,1,2,5,0,3,4,2,6,1,3,5,0,4,6,2,0,5,3,4,1,2,6];
  const kind=kinds[index%kinds.length],n=[3,4,6,3,4,5,6][kind],squares=[];
  const add=(k,x,y,s=1)=>squares.push({k,x,y,s});
  if(kind===0){
    add(5,0,0,2);add(0,2,0);add(1,2,1);add(2,0,2);add(3,1,2);add(4,2,2)
  }else if(kind===2){
    add(0,0,0,3);add(1,3,0,2);add(2,0,3,2);add(3,3,3,3);
    add(4,3,2);add(5,4,2);
    for(let i=0;i<3;i++){add([2,5,4][i],5,i);if(i<2)add([5,4][i],i,5);add([4,1,5][i],2,i+3)}
  }else if(kind===6){
    add(5,2,2,2);
    ['012210','134431','24..42','24..42','134431','012210'].forEach((row,y)=>Array.from(row,(k,x)=>{if(k!=='.')add(+k,x,y)}))
  }else{
    const rows={1:['0123','4554','4554','3210'],3:['012','353','240'],4:['0110','2332','4554','0110'],5:['01230','45554','35551','45554','03210']}[kind];
    const b=kind===1?2:kind===5?3:1;
    if(b>1)add(+rows[1][1],1,1,b);
    rows.forEach((row,y)=>Array.from(row,(k,x)=>{
      if(b<=1||!x||!y||x>=b+1||y>=b+1)add(+k,x,y)
    }))
  }
  return {n,squares,title:['Крупный мотив','Медальон','Сэмплер','Девять блоков','Шестнадцать блоков','Широкая кайма','Двойная кайма'][kind]}
}
function grid(container,index,element){
  const {n,squares}=plan(index);
  container.style.gridTemplateColumns=container.style.gridTemplateRows='repeat('+n+',minmax(0,1fr))';
  for(const {k,x,y,s} of squares){
    const patch=element(k,s);patch.style.gridColumn=(x+1)+' / span '+s;patch.style.gridRow=(y+1)+' / span '+s;container.append(patch)
  }
}
function canvas(w){const e=document.createElement('canvas');e.width=e.height=w;return e}
function art(d,w=720,pair=d.pair){
  if(['sail','berry','butterfly'].includes(d.shape))return applique(d.shape,pair,w);
  if(!['star','ring'].includes(d.shape))return Cloth.quilt(pair+d.shape,1,0,w);
  const el=canvas(w),g=el.getContext('2d'),[p,f]=pair.split('').map(Number);
  g.scale(w/800,w/800);g.imageSmoothingQuality='high';
  function fill(t,x=0,y=0,l=800){
    g.save();g.clip();g.drawImage(Cloth.material(p,f,t),x,y,l,l);g.restore();
    g.setLineDash([]);g.lineWidth=3;g.strokeStyle='#301c0e55';g.stroke();
    g.setLineDash([6,6]);g.lineWidth=1.6;g.strokeStyle='#fff9e3d9';g.stroke()
  }
  function poly(t,coords,...rest){
    g.beginPath();coords.forEach(([x,y])=>g.lineTo(x,y));g.closePath();fill(t,...rest)
  }
  function rect(t,x,y,w){g.beginPath();g.rect(x,y,w,w);fill(t,x,y,w)}
  rect('L',0,0,800);
  if(d.shape==='star'){
    for(let a=0;a<4;a++){
      g.save();g.translate(400,400);g.rotate(a*Math.PI/2);g.translate(-400,-400);
      rect('L',0,0,200);
      poly('D',[[200,200],[200,0],[400,200]],200,0,200);
      poly('D',[[400,200],[600,0],[600,200]],400,0,200);
      poly('L',[[200,0],[600,0],[400,200]],200,0,400);g.restore()
    }
    rect('D',200,200,400)
  }else{
    const pt=(a,r)=>[400+r*Math.cos(a),400+r*Math.sin(a)];
    g.beginPath();g.arc(400,400,377,0,Math.PI*2);fill('D');
    g.beginPath();g.arc(400,400,359,0,Math.PI*2);fill('L');
    for(let j=0;j<12;j++){
      const a=j*Math.PI/6,b=a+Math.PI/6;
      poly(j%3===0?'G':'D',[pt(a,358),pt(a,158),pt(b,250)])
    }
    g.beginPath();g.arc(400,400,153,0,Math.PI*2);fill('D');
    poly('G',[0,1,2,3].map(i=>pt(Math.PI*i/2,126)));
    poly('D',[0,1,2,3].map(i=>pt(Math.PI*i/2,62)));
    g.setLineDash([6,6]);g.lineWidth=2;g.strokeStyle='#624d3544';g.beginPath();g.moveTo(400,0);g.lineTo(400,800);g.moveTo(0,400);g.lineTo(800,400);g.stroke()
  }
  return el
}
// Fabric appliqué. Draw once in cloth coordinates. The board cuts this exact
// image into movable squares, so the finished cover and the goal always agree.
function applique(shape,pair,w){
  const el=canvas(w),g=el.getContext('2d'),[p,f]=pair.split('').map(Number);
  g.scale(w/900,w/900);g.imageSmoothingQuality='high';g.lineJoin=g.lineCap='round';
  const swatches={
    paper:[4,0,'L'],sky:[5,2,'L'],blue:[5,0,'D'],sea:[0,2,'D'],ivory:[4,2,'L'],
    red:[1,2,'D'],leaf:[4,6,'D'],fern:[4,2,'D'],gold:[2,2,'G'],sun:[0,2,'G'],
    main:[p,f,'D'],light:[p,2,'L'],check:[p,1,'D'],linen:[p,2,'D'],dots:[p,3,'D']
  };
  function path(a){
    if(typeof a==='string')return new Path2D(a);
    const q=new Path2D();for(let j=0;j<a.length;j+=2)q.lineTo(a[j],a[j+1]);q.closePath();return q
  }
  function patch(fill,a,small=false){
    const q=path(a);
    g.save();
    g.shadowColor='#43240c70';g.shadowBlur=w*.004;g.shadowOffsetY=w*.003;
    g.fillStyle='#efe2be';g.fill(q);g.restore();
    g.save();g.clip(q);
    const sw=Cloth.material(...swatches[fill]),r=small?205:385;
    for(let y=0;y<900;y+=r)for(let x=0;x<900;x+=r)g.drawImage(sw,x,y,r+.5,r+.5);
    g.strokeStyle='#4b230f52';g.lineWidth=7;g.stroke(q);
    g.setLineDash([6,7]);g.lineWidth=3.6;g.strokeStyle='#fff9dccc';g.stroke(q);
    g.restore()
  }
  const knot=(x,y,r,fill)=>patch(fill,[x,y-r,x+r,y,x,y+r,x-r,y],true);
  function stem(s,ink,width=6){
    const q=new Path2D(s);g.save();g.strokeStyle=ink;g.lineWidth=width;g.stroke(q);
    g.setLineDash([7,6]);g.lineWidth=1.8;g.strokeStyle='#fff3cba6';g.stroke(q);g.restore()
  }
  const bg=[0,0,900,0,900,900,0,900];
  if(shape==='sail'){
    patch('sky',bg);
    patch('sun',[112,98,208,98,270,160,270,246,208,308,112,308,50,246,50,160]);
    stem('M630 142 Q674 121 702 164 Q722 115 777 122 M738 242 Q772 215 793 247 Q807 212 841 216','#384f62',8);
    patch('linen',[411,61,441,61,441,664,411,664]);
    patch('red',[421,47,621,101,421,157]);
    patch('main',[392,203,392,570,86,570]);
    patch('check',[392,397,392,570,249,570]);
    patch('ivory',[457,161,804,570,457,570]);
    patch('main',[457,161,534,251,457,329]);
    patch('gold',[457,570,457,426,582,570]);
    patch('check',[457,570,619,355,804,570]);
    patch('linen',[100,608,822,608,683,768,262,768]);
    patch('red',[100,608,822,608,785,650,142,650]);
    for(const x of [300,450,600])knot(x,700,25,'gold');
    for(let i=0;i<5;i++){
      const x=i*180;
      patch('sea',[x,720,x+180,824,x+180,900,x,900]);
      patch('light',[x,859,x+180,735,x+180,859]);
      patch('main',[x,790,x+180,900,x,900])
    }
  }else if(shape==='berry'){
    patch('paper',bg);
    patch('main',[115,315,242,199,450,260,657,199,785,315,785,489,640,675,450,852,260,675,115,489]);
    patch('linen',[115,315,450,391,260,675,115,489]);
    patch('check',[450,391,785,315,785,489,640,675]);
    patch('linen',[260,675,640,675,450,852]);
    patch('fern',[420,245,453,90,513,50,537,93,489,122,479,245]);
    for(const [x,y,a,b] of [[137,92,288,245],[761,92,611,245],[93,342,274,233],[809,342,626,233]]){
      const high=y<200;
      patch(high?'fern':'leaf',[450,237,a+(high?26:0),high?107:b,x,y,a,high?251:369])
    }
    patch('leaf',[450,175,557,280,450,444,343,280]);
    stem('M451 219 L450 411 M424 225 L172 112 M476 225 L730 113','#d1d97e',4);
    for(const [x,y] of [[212,435],[333,430],[565,430],[690,435],[301,554],[450,544],[601,554],[404,653],[496,653],[450,753]]){
      patch('gold',[x,y-27,x+17,y+2,x+10,y+23,x-10,y+23,x-17,y+2],true)
    }
  }else{
    patch('paper',bg);
    for(let side=0;side<2;side++){
      g.save();if(side){g.translate(900,0);g.scale(-1,1)}
      patch('linen',[445,435,249,153,83,60,27,125,69,362,157,490,340,505]);
      patch('main',[423,431,198,393,95,239,83,100,249,186]);
      patch('gold',[419,425,126,259,92,105,234,189]);
      patch('check',[426,435,201,383,124,259]);
      patch('ivory',[100,172,184,122,263,211,183,294]);
      knot(182,207,51,'linen');knot(181,207,18,'gold');
      patch('linen',[434,453,201,442,90,581,126,707,205,747,196,852,279,772,369,710]);
      patch('main',[422,462,237,484,121,589,171,692,254,707,360,642]);
      patch('gold',[419,470,269,532,220,708,340,645]);
      patch('dots',[418,469,165,580,239,483]);
      knot(217,622,72,'ivory');knot(217,622,44,'red');
      for(const [x,y,r] of [[69,162,12],[82,245,14],[109,326,18],[150,390,21],[172,720,13],[230,758,16]])knot(x,y,r,'gold');
      stem('M448 326 Q432 189 349 157','#492c27',9);knot(342,151,19,'linen');
      g.restore()
    }
    patch('fern',[450,274,497,385,478,609,450,724,422,609,403,385]);
    knot(450,395,39,'gold')
  }
  return el
}
function sampler(index,source,w=840,edge='#285a4a',focus=-1){
  const el=canvas(w),g=el.getContext('2d'),layout=typeof index==='object'?index:plan(index),cache=new Map();
  g.imageSmoothingQuality='high';g.fillStyle=edge;g.fillRect(0,0,w,w);
  const pad=w*.038,step=(w-pad*2)/layout.n;
  g.setLineDash([w*.007,w*.005]);g.lineWidth=w*.0025;g.strokeStyle='#fff5d5';
  g.strokeRect(pad/2,pad/2,w-pad,w-pad);g.setLineDash([]);
  g.fillStyle='#ffedcd';g.fillRect(pad-2,pad-2,w-pad*2+4,w-pad*2+4);
  for(const {k,x,y,s} of layout.squares){
    const l=pad+x*step,t=pad+y*step,b=step*s,border=w*.004;
    if(!cache.has(k))cache.set(k,source(k,Math.ceil(step*Math.max(...layout.squares.filter(a=>a.k===k).map(a=>a.s)))));
    const pic=cache.get(k);
    if(pic)g.drawImage(pic,l+border,t+border,b-2*border,b-2*border);
    else{
      g.fillStyle='#e3cfac';g.fillRect(l+border,t+border,b-2*border,b-2*border);
      g.fillStyle='#775739';g.textAlign='center';g.textBaseline='middle';g.font='700 '+Math.round(b*.36)+'px Lora,serif';g.fillText(String(k+1),l+b/2,t+b/2)
    }
    g.setLineDash([w*.008,w*.005]);g.strokeStyle='#61402180';g.lineWidth=w*.002;g.strokeRect(l+2*border,t+2*border,b-4*border,b-4*border);
    if(k===focus){g.setLineDash([]);g.strokeStyle='#ffad28';g.lineWidth=w*.012;g.strokeRect(l,t,b,b)}
  }
  return el
}
function readPillows(data){
  const raw=data?.pillows, sewn={},drafts={},old=[],custom=[];
  const pair=v=>typeof v==='string'&&/^[0-5][0-8]$/.test(v);
  for(const d of byId){
    if(pair(raw?.sewn?.[d.id]))sewn[d.id]=raw.sewn[d.id];
    const v=raw?.drafts?.[d.id];
    if(valid(d,v)&&v.some(Boolean))drafts[d.id]=v
  }
  const b=data?.book,home=b?.home?.[0],trims={};
  const archive=raw?raw.old:(Array.isArray(b?.given)?b.given:[]);
  if(Array.isArray(archive))for(const id of archive){
    if(Number.isInteger(id)&&id>=0&&id<50&&id%5===0&&!old.includes(id))old.push(id)
  }
  if(Array.isArray(raw?.custom))for(const v of raw.custom){if(custom.length<12&&P.valid(v)&&!custom.includes(v))custom.push(v)}
  let pin=raw?.pin;
  if(!raw&&home&&old.includes(home.c)){
    if(P.valid(home.code)){custom.push(home.code);pin='my:'+home.code}
    else pin='old:'+home.c
  }
  for(const id of old){
    const sw=raw?raw.trims?.[id]:b?.swatches?.[id]||(home?.c===id?home.code:null);
    if(typeof sw==='string'&&pair(sw.slice(0,2)))trims[id]=sw.slice(0,2)+'~'+id
  }
  const allowed=[...old.map(v=>'old:'+v),...custom.map(v=>'my:'+v),...Object.keys(sewn).map(i=>'new:'+i+':'+sewn[i])];
  return {sewn,drafts,custom,old,trims,pin:allowed.includes(pin)?pin:null}
}
const api={grid,readPillows,patterns,byId,retired,catalog,start,move,valid,plan,art,sampler,canvas};
if(typeof module==='object')module.exports=api;else root.Patchwork=api
})(globalThis);

;
// sewing.js
/* Shared, isolated sewing board for the trial and the cushion collection. */
window.Sewing=(()=>{
'use strict';
const M=Patchwork;
function tag(name,cl,text){const el=document.createElement(name);el.className=cl;if(text)el.textContent=text;return el}
function button(cl,text,fn){const b=tag('button',cl,text);b.type='button';b.onclick=fn;return b}
function mount(root,d,{initial,pair,change=()=>{},finish,fx=()=>{}}){
  let state=M.valid(d,initial)&&initial.some(Boolean)?initial.slice():M.start(d),undo=[],done=false;
  const design=M.art(d,720,pair),item=tag('div','stitchPlay'),field=tag('div','stitchField'),panel=tag('section','stitchPanel'),
    swatch=tag('div','stitchRef'),status=tag('div','stitchStatus'),meter=tag('strong','stitchCount'),hintText=tag('span','stitchHow'),
    buttons=tag('div','stitchBtns'),parts=[];
  const pinned=d.tiles.some(t=>t.cycle===1);
  field.setAttribute('role','group');field.setAttribute('aria-label','Ваш блок. Нажмите на деталь, чтобы повернуть её');
  const movable=d.tiles.filter(t=>t.cycle>1).length;
  function paint(show=false){
    const missing=state.filter(Boolean).length;
    meter.textContent=missing?'На месте '+(movable-missing)+' из '+movable:'Блок готов!';
    for(let i=0;i<parts.length;i++){
      const e=parts[i],t=d.tiles[i];if(t.cycle===1)continue;
      e.classList.toggle('guide',show&&i===state.findIndex(Boolean));
      e.setAttribute('aria-label','Деталь '+(i+1)+(state[i]?', повернуть':', на месте'));
      e.firstChild.style.transform='rotate('+(+e.dataset.turn*360/t.cycle)+'deg)'
    }
    hintText.textContent=missing?show?'Нажмите на выделенную деталь':d.shape==='star'?'Нажимайте на лучи вокруг квадрата':d.shape==='ring'?'Поворачивайте четвертинки кольца':'Нажмите на лоскуток, чтобы повернуть его':'Все детали на месте';
    back.disabled=!undo.length;help.disabled=!missing;
    if(!missing&&!done){
      done=true;back.disabled=true;field.classList.add('sewn');fx('win');
      setTimeout(()=>{if(item.isConnected)finish(design)},560)
    }
  }
  function turn(i){
    if(done)return;
    const t=d.tiles[i],b=parts[i];
    undo.push(i);if(undo.length>200)undo.shift();
    b.dataset.turn=+b.dataset.turn+1;state=M.move(d,state,i);
    change(state.slice());fx('turn');paint()
  }
  const help=button('stitchHelp','Подсказка',()=>{
    const i=state.findIndex(Boolean);
    if(i<0)return;
    if(parts[i].classList.contains('guide')){
      while(state[i])turn(i);
    }else paint(true)
  });
  const back=button('stitchUndo','↶ Отменить',()=>{
    if(!undo.length||done)return;
    const i=undo.pop(),t=d.tiles[i];state[i]=(state[i]+t.cycle-1)%t.cycle;
    parts[i].dataset.turn-=1;change(state.slice());paint();fx('turn')
  });
  d.tiles.forEach(({x,y,w,h,cycle},i)=>{
    const b=cycle===1?tag('div','stitchFixed'):button('stitchTile','',()=>turn(i));
    const u=100/d.n,a=720/d.n;
    b.style.cssText='left:'+x*u+'%;top:'+y*u+'%;width:'+w*u+'%;height:'+h*u+'%';
    const cv=M.canvas(w*a);cv.height=h*a;
    cv.getContext('2d').drawImage(design,x*a,y*a,w*a,h*a,0,0,w*a,h*a);
    b.dataset.turn=state[i];b.append(cv);field.append(b);parts.push(b)
  });
  const target=tag('div','stitchSample');target.append(design);
  status.setAttribute('aria-live','polite');status.append(tag('span','stitchEyebrow','Образец'),meter,hintText);
  swatch.append(target,status);buttons.append(back,help);panel.append(swatch,buttons,tag('p','stitchTip',d.tip+(pinned&&d.shape==='star'?' Серединка уже пришита.':'')));
  item.append(field,panel);root.replaceChildren(item);paint();
  if(d.id===0&&!initial)parts[state.findIndex(Boolean)]?.classList.add('guide');
}
function download(canvas,file,label='Сохранить картинку'){
  const wrap=tag('div','stitchSave'),link=tag('a','stitchDownload',label);
  const url=canvas.toDataURL('image/png');link.href=url;link.download=file+'.png';
  const fallback=tag('details','stitchFallback');fallback.append(tag('summary','','Как сохранить на телефоне?'));
  const preview=tag('img','');preview.alt='Готовая работа';preview.src=url;
  fallback.append(tag('p','','Удерживайте картинку ниже и выберите «Сохранить изображение». Если меню не появилось, откройте игру в браузере телефона.'),preview);
  wrap.append(link,fallback);return wrap
}
return {mount,tag,button,download}
})();

;
// year.js
/* One centre piece 6 units across, followed by seven complete rings.
   1 + (20² − 6²) = 365. The calendar never requires a streak or a January start. */
(function(root){
'use strict';
const node=typeof module==='object',P=node?require('./core.js'):Patterns,M=node?require('./patchwork.js'):Patchwork;
function motif(index){
  if(!Number.isInteger(index)||index<0||index>=365)throw RangeError('year block');
  const a=[],put=(row,col,ch)=>{
    for(let i=0;i<4;i++){a[row*4+col]=P.rotate(ch,i);[col,row]=[3-row,col]}
  };
  if(!index){
    put(0,0,'L');put(0,1,'0');put(1,0,'2');put(1,1,'D')
  }else{
    // Four independent paths with different periods give each ornament its own centre and rays.
    let z=((index-1)*173+43)%374;
    if(z>=250)z++; // Reserve the central sawtooth star for day one.
    put(0,0,'L3BGU'[z%5]);z=Math.floor(z/5);
    put(0,1,'04NIX'[z%5]);z=Math.floor(z/5);
    put(1,0,'27WKV'[z%5]);z=Math.floor(z/5);
    put(1,1,'3AD'[z])
  }
  const shape=a.join(''),tiles=a.map((ch,j)=>({x:j%4,y:j>>2,w:1,h:1,cycle:P.anchor(ch)?1:P.family(ch).length}));
  const pair=['50','52','51','50','52','55'][index%6];
  return {id:index%4+1,name:'Блок № '+(index+1),tiles,pair,n:4,shape,
    tip:!index?'У восьмиконечной звезды четыре пары лучей. В центре оставляем цельный квадрат.':
    'Рисунок повторяется через четверть оборота. Сравните уголки или загляните в образец.'}
}
function placement(count){
  let n=6;
  while(n*n-35<count&&n<20)n+=2;
  const squares=[{k:0,x:(n-6)/2,y:(n-6)/2,s:6}];
  for(let size=8;size<=n;size+=2){
    const l=(n-size)/2,r=l+size-1,add=(x,y)=>squares.push({x,y,s:1,k:squares.length});
    for(let x=l;x<r;x++)add(x,l);
    for(let y=l;y<r;y++)add(r,y);
    for(let x=r;x>l;x--)add(x,r);
    for(let y=r;y>l;y--)add(l,y)
  }
  return {n,squares}
}
function read(raw){
  const count=Number.isInteger(raw?.count)&&raw.count>=0&&raw.count<=365?raw.count:0;
  const last=count&&Number.isInteger(raw?.last)&&raw.last>0&&raw.last<1000000?raw.last:0;
  const draft=count<365&&M.valid(motif(count),raw?.draft)&&raw.draft.some(Boolean)?raw.draft:null;
  return {count,last,draft}
}
function earn(state,day){
  if(state.count===365||day<=state.last)return false;
  state.count++;state.last=day;state.draft=null;return true
}
if(node){module.exports={motif,read,placement,earn};return}
function blanket(count,w){
  const layout=placement(count),out=M.canvas(w),g=out.getContext('2d'),pad=Math.round(w*.03),u=(w-2*pad)/layout.n;
  g.fillStyle='#2c425c';g.fillRect(0,0,w,w);
  g.lineWidth=w*.0025;g.strokeStyle='#ffdc90';g.setLineDash([w*.007,w*.005]);g.strokeRect(pad*.5,pad*.5,w-pad,w-pad);g.setLineDash([]);
  for(const {k,x,y,s} of layout.squares){
    const left=pad+x*u,top=pad+y*u,b=s*u;
    if(k<count){
      const d=motif(k);g.drawImage(M.art(d,Math.max(64,Math.ceil(b))),left,top,b+.35,b+.35)
    }else{
      g.fillStyle='#e7e1d3';g.fillRect(left,top,b+.3,b+.3);
      if(k===count){g.fillStyle='#be893f';g.beginPath();g.arc(left+b/2,top+b/2,b*.15,0,Math.PI*2);g.fill()}
    }
    g.lineWidth=Math.max(.7,w/1500);g.strokeStyle='#ead9ad';g.strokeRect(left,top,b,b)
  }
  return out
}
function daily(){
  const q=saved.year,today=Thread.dayKey(),done=q.count===365,ready=q.last<today&&!done;
  const view=make('div','yearPanel'),tools=make('div','yearTools'),art=make('div','yearPic');
  const count=q.count,header=make('strong','',count+' из 365');
  const progress=make('progress');progress.max=365;progress.value=count;
  const txt=done?'Все семь рядов замкнулись вокруг звезды. Одеяло готово!':!count?'Начните с большой звезды. Затем каждый день можно пришивать по одному блоку вокруг неё.':
    ready?'Сегодня можно добавить ещё один блок. Золотая точка показывает его место.':'Сегодняшний блок на месте. Следующий откроется завтра.';
  art.append(count?blanket(count,800):M.art(motif(0),640));
  tools.append(header,progress,p(txt),p('Начать можно в любой день. Пропуски не отнимают уже сшитые блоки.','note'));
  if(ready)tools.append(btn(q.draft?'Продолжить блок':'Собрать блок № '+(count+1),()=>play(count),'primary','quilt'));
  if(count){
    const download=btn('Сохранить одеяло',()=>{
      const save=Sewing.download(blanket(count,1800),'Loskutinka-365-'+count,'Скачать PNG');download.replaceWith(save);save.querySelector('a').click()
    },'outlined','download');
    tools.append(download);
    const last=motif(count-1);
    tools.append(btn('Последний блок в Мастерскую',()=>Worktable.copy(last.pair+last.shape),'basic'))
  }
  tools.append(btn('К делам на сегодня',Postbox.today,'basic'));view.append(art,tools);
  dialog('Одеяло года',view)
}
function play(i){
  const d=motif(i),a=saved.year,board=make('div','pillowGame');
  dialog('Блок № '+(i+1)+' из 365',board,btn('К одеялу',daily,'basic'));
  Sewing.mount(board,d,{
    initial:a.draft,
    change(v){
      if(a.count!==i)return;
      if(v.some(Boolean))a.draft=v;
      else if(earn(a,Thread.dayKey()))AtelierSound.fx('sew');
      persist()
    },
    fx(kind){if(kind==='win')AtelierSound.fx('win')},
    finish(){if(modal.open){daily();Needlework.burst($('.yearPic'))}}
  })
}
root.YearQuilt={motif,read,daily}
})(globalThis);

;
// gifts/state.js
/* Data in the adventure backup is validated independently of the standalone
   presents. No URL, storage key, or supplied HTML can enter an iframe. */
(function(root){
  'use strict';
  const ids=['winter','match','stitch','quilt'];
  const n=(v,last)=>Number.isInteger(v)&&v>=0&&v<=last?v:0;
  const list=(a,length,max)=>Array.isArray(a)&&a.length<=length&&a.every(k=>k===n(k,max))?a.slice():null;
  function clean(raw){
    const s=raw||{},w=s.winter||{},m=s.match||{},st=s.stitch||{},q=s.quilt||{};
    const winter={score:n(w.score,6),centre:Number.isInteger(w.centre)?n(w.centre,5):5,palette:n(w.palette,2),finaleSeen:w.finaleSeen===true,
      drafts:idsWinter.map((max,i)=>list(w.drafts?.[i],max,3))};
    function board(b={}){
      const got={};for(const k of ['all','bonus','ice',0,1,2,3,4])got[k]=n(b.got?.[k],1e12);
      return {cells:list(b.cells,36,4),powers:list(b.powers,36,4),ice:list(b.ice,36,35),left:n(b.left,100),
        turns:n(b.turns,1e12),charge:n(b.charge,6),got}
    }
    const match={...board(m),index:n(m.index,8),version:n(m.version,2),stars:list(m.stars,9,3)||[],
      zen:board(m.zen||{}),quiet:m.quiet===true};
    const stitch={style:n(st.style,2),at:n(st.at,9999)};
    const design=v=>({motif:n(v?.motif,2),palette:n(v?.palette,2)});
    const quilt={version:n(q.version,2),step:n(q.step,6),...design(q),progress:n(q.progress,9999),draft:list(q.draft,20,3),completed:q.completed===true};
    const badges={},hidden={};
    for(const id of ids){badges[id]=s.badges?.[id]===true;hidden[id]=s.hidden?.[id]===true}
    const stitching={};
    for(let i=0;i<50;i++){
      const piece=s.stitching?.[i];if(!piece)continue;
      stitching[i]={style:n(piece.style,2),at:n(piece.at,9999),sewn:n(piece.sewn,3)}
    }
    return {stitching,winter,match,quilt,stitch,badges,hidden,kept:design(s.kept),...(typeof s.off==='boolean'?{off:s.off}:{})}
  }
  const idsWinter=[4,16,9,9,9,16];
  const api={clean,ids};
  if(typeof module==='object')module.exports=api;else root.Parcels=api
})(globalThis);

;
// studio.js
'use strict';
const $=s=>document.querySelector(s), make=(tag,cls='',text='')=>{
  const el=document.createElement(tag);el.className=cls;el.textContent=text;return el
};
const icons={
  pillow:'<path d="M4 3Q12 5 20 3Q22 3 21 6Q19 12 21 18Q22 21 20 21Q12 19 4 21Q2 21 3 18Q5 12 3 6Q2 3 4 3Z"/><path d="m12 7 5 5-5 5-5-5Z"/>',
  mirror:'<path d="M12 2v3m0 4v6m0 4v3M9 4 2 17l7 3ZM15 4l7 13-7 3Z"/>',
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
  parcels:Parcels.clean(data?.parcels),
  pillows:Patchwork.readPillows(data),
  year:YearQuilt.read(data?.year),
  work:Patterns.readWork(data?.work),
  mosaic:Mosaic.clean(data?.mosaic),
  designs:[...new Set((Array.isArray(data?.designs)?data.designs:[]).filter(valid))].slice(0,30),
  done:[...new Set((Array.isArray(data?.done)?data.done:[]).filter(x=>Number.isInteger(x)&&samples[x]))],
  t:Number.isSafeInteger(data?.t)?data.t:0
});
let saved=clean(Host.readLocal());
let draft=Host.initial||saved.work.drafts[saved.work.size]||initial,code=draft,challenge=-1,previous=[],future=[],hint=-1,changes=0;
let freeHistory=null,practicing=false;
if(!Host.initial&&saved.work.copy){
  freeHistory={previous:[],future:[]};
  challenge=saved.work.copy.id;code=saved.work.copy.value
}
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
  window.Boutique?.refresh();window.Postbox?.refresh();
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
const tiles=[];
const side=Patterns.side, sizeText=n=>n+' × '+n;
const fieldSize=$('#fieldSize');
const groupStart=n=>(n-2)*Patterns.perSize;
const memoryBySize=new Map();
function resizeTiles(n){
  if(tiles.length===n*n)return;
  tiles.length=0;board.replaceChildren();board.style.setProperty('--across',n);
  board.setAttribute('aria-label','Поле '+sizeText(n));board.classList.toggle('many',n>4);
  for(let i=0;i<n*n;i++){
    const el=btn('',()=>{
      const next=turn(code,i);
      if(practicing&&goal()[i]===next[i+2])Stitches.match(board,i,next.slice(2),goal(),side(code));
      edit(next)
    },'tile');
    const c=make('canvas');c.width=c.height=Math.min(480,Math.ceil(1152/n));el.append(c);board.append(el);
    tiles.push({el,c,r:0})
  }
}
function remember(){
  delete saved.work.copy;
  if(challenge<0){
    saved.work.drafts[side(code)]=code;saved.work.size=side(code)
  }else if(practicing)saved.work.lesson={id:challenge,value:code};
  else saved.work.copy={id:challenge,value:code};
  saved.t=Date.now();changes++;Host.writeLocal(saved)
}
// The free board always starts with independently rotatable diagonal squares.
function freeBoard(n){
  const blank=n%2?'0'.repeat(n*n):samples[groupStart(n)+1][1];
  return saved.work.drafts[n]||code.slice(0,2)+blank
}
function changeSize(n){
  if(challenge>=0){levels(n);return}
  if(n===side(code)){close();return}
  memoryBySize.set(side(code),{previous,future});
  saved.work.drafts[side(code)]=code;
  const target=freeBoard(n);
  close();reset(target);
  const old=memoryBySize.get(n);
  if(old){previous=old.previous;future=old.future;render()}
  remember()
}
fieldSize.onclick=()=>{
  const sizes=make('div','sizePicker');
  for(const n of Patterns.sizes){
    const select=btn(sizeText(n),()=>changeSize(n));
    const sw=freeBoard(n);
    select.prepend(Cloth.quilt(sw,1,0,148));
    press(select,n===side(code));
    sizes.append(select)
  }
  dialog('Размер блока',sizes,p(challenge<0?'У каждого размера свой черновик. Можно переключаться и возвращаться.':'В чётных размерах по 20 образцов, в нечётных по 12.','note'))
};
const focusWork=$('#focusWork'), enlarged=$('#enlarged');
function focusBoard(on){
  $('#studio').classList.toggle('zoomed',on);
  document.body.classList.toggle('zoomActive',on);
  press(focusWork,on);
  focusWork.setAttribute('aria-label',on?'Вернуть обычный размер':'Увеличить поле');
  focusWork.replaceChildren();icon(focusWork,on?'shrink':'full');
  enlarged.hidden=!on;
  if(on){$('.boardScroll').scrollTo(0,0);$('#studio').scrollIntoView({block:'start'})}
}
focusWork.onclick=()=>focusBoard(!$('#studio').classList.contains('zoomed'));
$('#finishZoom').onclick=()=>focusBoard(false);
window.dismissZoom=()=>focusBoard(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!modal.open&&document.body.classList.contains('zoomActive'))focusBoard(false)});
const hues=palettes.map(([name],i)=>{
  const el=btn(name,()=>edit(String(i)+code.slice(1)));$('#colors').append(el);
  el.prepend(Cloth.swatch(i,0,'swatch'));return el
});
const prints=fabrics.slice(0,3).map((name,i)=>{
  const el=btn(name,()=>edit(code[0]+i+code.slice(2)));$('#prints').append(el);return el
});
const extraFabrics=()=>[...new Set([+code[1],Extras.item(saved.wear.print)?.value,
  ...saved.owned.map(Extras.item).filter(o=>o.slot==='print').map(o=>o.value)].filter(k=>k>=3&&k<fabrics.length))];
const special=btn('',()=>{
  const choices=extraFabrics();
  if(choices.length===1){edit(code[0]+choices[0]+code.slice(2));return}
  const tray=make('div','sizePicker printsTray');
  for(const f of choices){
    const b=btn(fabrics[f],()=>{close();edit(code[0]+f+code.slice(2))});
    b.prepend(Cloth.quilt(code[0]+f+code.slice(2),1,0,196));
    press(b,+code[1]===f);tray.append(b)
  }
  dialog('Мои ткани',tray,p('Ваш узор в каждой ткани. Выберите любимую или вернитесь к текущему варианту.','note'),btn('К узору',close,'basic'))
});
special.id='special';special.hidden=true;$('#prints').append(special);
function updateSpecial(){
  const choices=extraFabrics(),f=choices[0];
  special.hidden=!f;
  if(!f)return;
  special.title=choices.length>1?'Мои ткани · '+choices.length:fabrics[f];
  if(choices.length>1)special.dataset.count=choices.length;else delete special.dataset.count;
  special.setAttribute('aria-label',special.title);press(special,+code[1]===f);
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
let rendered='',rewardTimer,studioBonus=0;
function advice(){
  if(!previous.length){$('#tip').textContent=opening;return}
  const before=previous[previous.length-1];
  let msg='Сшейте одеяло и посмотрите, как повторяется ваш рисунок.';
  if(before[0]!==code[0])msg=tips[+code[0]];
  else if(before[1]!==code[1])msg=+code[1]>2?'Ткань «'+fabrics[+code[1]]+'». Попробуйте её в разных палитрах.':['Попробуйте сменить палитру. У цветов тоже поменяется оттенок.','Сравните клетку с цветочками. В каком узоре лучше видны швы?','На однотонной ткани проще заметить, как сходятся уголки.'][code[1]];
  else if(code.length===6&&code.endsWith('3021'))msg='В центре получился ромб! Посмотрите, как он повторится в одеяле.';
  else if(code.length===6&&(code.endsWith('0132')||code.endsWith('2310')))msg='Видите вертушку? Теперь попробуйте поменять только цвет.';
  else if(previous.length===1)msg='А теперь поменяйте только цвет. Какой вариант вам ближе?';
  $('#tip').textContent=msg
}
function describeTile(ch,group,r){
  const dir=['вверх','вправо','вниз','влево'][r];
  switch(group){
    case '0123':return 'тёмный угол '+['слева внизу','слева вверху','справа вверху','справа внизу'][r];
    case '4567':return 'тёмный треугольник вершиной '+dir;
    case 'NESW':return 'светлый треугольник вершиной '+dir;
    case 'IJKM':return 'тёмная половина '+['снизу','слева','сверху','справа'][r];
    case 'UV':return 'тёмные треугольники '+(r?'по бокам':'сверху и снизу');
    case 'OX':return r?'горизонтальная полоса':'вертикальная полоса';
    case 'LDGY':return ['светлый','тёмный','золотой','коралловый'][Patterns.angle(ch)]+' квадрат';
    case 'BCRA':return ['тёмный ромб','светлый ромб','золотой ромб на тёмном фоне','золотой ромб на светлом фоне'][Patterns.angle(ch)]
  }
}
function render(instant=false){
  const n=side(code),total=n*n,changed=rendered.slice(0,2)!==code.slice(0,2)||rendered.length!==code.length;
  resizeTiles(n);
  fieldSize.textContent=n+'×'+n+' ▾';
  fieldSize.setAttribute('aria-label','Размер блока '+sizeText(n));
  $('#zoomSample').hidden=challenge<0;
  $('#zoomHint').hidden=$('#hint').hidden=!practicing;
  $('#sampleAction').hidden=challenge<0||practicing;
  $('#mirrorTool').hidden=challenge>=0;
  if(changed){
    prints.forEach((b,i)=>{b.querySelector('canvas')?.remove();b.prepend(Cloth.swatch(+code[0],i,'print'))})
  }
  tiles.forEach((t,i)=>{
    const ch=code[i+2],locked=Patterns.anchor(ch),group=Patterns.family(ch);
    const kind=locked?ch:group;
    if(changed||kind!==t.kind){
      t.c.getContext('2d').drawImage(Cloth.piece(+code[0],+code[1],ch),0,0,t.c.width,t.c.height);
      t.kind=kind
    }
    const goalR=locked?0:Patterns.angle(ch);
    t.c.style.transition=instant?'none':'';
    const delta=(goalR-t.r%group.length+group.length)%group.length;
    t.r=instant||locked?goalR:t.r+(delta===3?-1:delta);
    t.c.style.transform='rotate('+(90*t.r)+'deg)';
    const tacked=practicing&&saved.book.pins&&goal()[i]===ch;
    t.el.disabled=practicing&&locked||tacked;
    t.el.classList.toggle('tacked',!!tacked&&!locked);
    t.el.classList.toggle('marked',hint===i);
    const action=tacked?'Уже пришит':locked?(practicing?'Уже пришит':'Сменить цвет'):'Повернуть на четверть оборота';
    t.el.setAttribute('aria-label','Лоскут '+(i+1)+', '+describeTile(ch,group,goalR)+'. '+action);
    t.el.title=locked?action:''
  });
  rendered=code;
  hues.forEach((el,i)=>press(el,i===+code[0]));
  prints.forEach((el,i)=>press(el,i===+code[1]));updateSpecial();
  $('#undo').disabled=!previous.length;$('#redo').disabled=!future.length;
  press($('#free'),challenge===-1);press($('#puzzle'),challenge!==-1);
  $('.advice').hidden=challenge>=0;$('#challenge').hidden=challenge<0;
  if(challenge>=0){
    const score=matches(code,goal());
    if($('#target').dataset.goal!==code.slice(0,2)+goal()){
      $('#target').dataset.goal=code.slice(0,2)+goal();
      $('#target').replaceChildren(Cloth.quilt(code.slice(0,2)+goal(),1,0,340));
      $('#zoomSample').replaceChildren(Cloth.quilt(code.slice(0,2)+goal(),1,0,280))
    }
    $('#score').textContent=practicing&&score===total?'Узор собран!':'Совпало '+score+' из '+total;
    $('#sampleAction').textContent=score!==total?'Вернуть узор':practiceLabel();
    $('#levelname').textContent=samples[challenge][0];
    $('#levels').textContent=(challenge+1)+' / '+samples.length+' ▾';
    $('#levels').setAttribute('aria-label','Выбрать образец. Сейчас '+(challenge+1)+' из '+samples.length);
    $('#zoomHint').disabled=$('#hint').disabled=score===total
  }else {draft=code;advice()}
  refreshSaved()
}
function reset(s){clearTimeout(rewardTimer);studioBonus=0;code=s;previous=[];future=[];hint=-1;render(true)}
function check(){
  clearTimeout(rewardTimer);
  if(!practicing||code.slice(2)!==goal())return;
  if(!saved.done.includes(challenge))saved.done.push(challenge);
  studioBonus=Thread.handwork(saved,challenge)+Thread.mark(saved.book,1);
  persist();AtelierSound.fx('win');Needlework.haptic(18);
  rewardTimer=setTimeout(()=>{if(!modal.open&&document.body.dataset.view==='studio'&&practicing){focusBoard(false);success()}},390)
}
function edit(next){
  if(next===code)return;
  previous.push(code);if(previous.length>100)previous.shift();
  future=[];hint=-1;code=next;render();remember();check()
}
function historyMove(from,to){
  if(!from.length)return;to.push(code);code=from.pop();hint=-1;render();remember();check()
}
$('#undo').onclick=()=>historyMove(previous,future);
$('#redo').onclick=()=>historyMove(future,previous);
$('#shuffle').onclick=()=>edit(shuffle(code,goal()));
function practiceLabel(){
  const lesson=saved.work.lesson;
  return Patterns.unfinished(challenge,lesson)&&lesson.value!==Patterns.start(challenge)?'Продолжить сборку':'Собрать самому'
}
function selectSample(i,practice=false){
  if(challenge===-1)freeHistory={previous,future};
  close();
  const colors=challenge===i?code.slice(0,2):null;
  challenge=i;practicing=practice;
  const lesson=saved.work.lesson;
  let value=Patterns.openSample(i,practice,lesson);
  if(practice&&colors&&!Patterns.unfinished(i,lesson))value=colors+value.slice(2);
  reset(value);remember()
}
function restoreSample(){
  if(practicing){
    // Leave the unfinished puzzle intact. Using a template never awards a win.
    practicing=false;reset(code.slice(0,2)+goal());remember()
  }else edit(code.slice(0,2)+goal())
}
$('#sampleAction').onclick=()=>{
  if(code.slice(2)!==goal())restoreSample();
  else selectSample(challenge,true)
};
function backToFree(s){
  if(document.body.dataset.view!=="studio")window.showStudio?.();
  clearTimeout(rewardTimer);close();challenge=-1;practicing=false;
  if(!s&&freeHistory){code=draft;hint=-1;({previous,future}=freeHistory);freeHistory=null;render()}
  else{freeHistory=null;reset(s||draft)}
  remember()
}
$('#free').onclick=()=>{if(challenge!==-1)backToFree()};
$('#puzzle').onclick=()=>levels(side(code));
$('#hint').onclick=()=>{
  if(!practicing)return;
  hint=Array.from(goal()).findIndex((g,i)=>code[i+2]!==g);render();
  if(hint!==-1){
    const n=Patterns.steps(code[hint+2],goal()[hint]);
    if(document.body.classList.contains('zoomActive'))tiles[hint].el.scrollIntoView({block:'nearest',inline:'nearest'});
    notify('Поверните выделенный лоскут '+n+(n===1?' раз':' раза'))
  }
};
$('#target').onclick=()=>{
  if(practicing&&code.slice(2)===goal()){success();return}
  const out=make('div','result bigSample');out.append(Cloth.quilt(code.slice(0,2)+goal(),1,0,960));
  const note=/[^0-3]/.test(goal())
    ?(practicing?'Цельные квадраты и ромбы уже пришиты. Поворачивайте остальные детали.':'Нажатие на ромб или цельный квадрат меняет его цвет. Остальные детали поворачиваются.')
    :(practicing?'Поворачивайте лоскутки, чтобы повторить узор.':'Можно менять цвета, ткань и расположение лоскутков.');
  const action=practicing||code.slice(2)!==goal()
    ?btn('Взять готовый узор',()=>{close();restoreSample()},'outlined')
    :btn(practiceLabel(),()=>selectSample(challenge,true),'outlined');
  const copy=btn('Изменить копию в свободной игре',()=>Worktable.copy(code.slice(0,2)+goal()),'outlined');
  dialog(samples[challenge][0]+' · '+sizeText(side(code)),out,p(note),btn('К узору',close,'primary'),action,copy,btn('Все образцы',()=>levels(),'basic'))
};
function levels(n=side(code)){
  const list=make('div','gallery sampleBook'),choices=Patterns.indices(n);
  const sizes=make('div','sampleSizes');
  for(const size of Patterns.sizes){
    const pick=btn(size+'×'+size,()=>levels(size));press(pick,size===n);sizes.append(pick)
  }
  let wins=0;
  for(const i of [...choices.slice(12),...choices.slice(0,12)]){
    const [name]=samples[i],b=btn(name,()=>selectSample(i));
    b.prepend(Cloth.quilt(Patterns.sampleCode(i),1,0,238));
    if(saved.done.includes(i)){wins++;b.append(make('small','','✓'));b.setAttribute('aria-label',name+', собрано')}
    if(Patterns.unfinished(i,saved.work.lesson)&&saved.work.lesson.value!==Patterns.start(i))b.append(make('span','continue','Начато'));
    list.append(b)
  }
  const duo=btn('Сыграть в дуэты · '+saved.book.duets.length+' / '+Duets.tasks.length,()=>Exhibit.open(),'outlined','mirror');
  dialog('Образцы · '+sizeText(n),sizes,p(choices.length?'Нажмите на ромб или цельный квадрат, чтобы сменить цвет. При сборке эти детали уже пришиты.':'Выберите готовый узор. Для игры нажмите «Собрать самому» рядом с образцом.','sampleIntro'),list,p('Собрано вручную '+wins+' из '+choices.length+'  ·  Всего '+saved.done.length+' из '+samples.length,'note'),duo)
}
$('#levels').onclick=()=>levels();
function success(){
  if(!practicing||code.slice(2)!==goal())return;
  const face=make('div','face');face.style.backgroundPosition='50% 95%';
  const next=Array.from({length:samples.length},(_,i)=>(challenge+i+1)%samples.length).find(i=>!saved.done.includes(i));
  const gift=make('div','parcel');gift.append(face);if(studioBonus)gift.append(Postbox.rewardIcon(studioBonus));
  dialog(next===undefined?'Все узоры собраны!':'Получилось!',gift,p('Узор «'+samples[challenge][0]+'» готов. Собрано '+saved.done.length+' из '+samples.length+'.'),
    btn(next===undefined?'Выбрать образец':'Следующий образец',()=>next===undefined?levels():selectSample(next,true),'primary'),
    btn('Сшить одеяло',()=>sew(),'outlined','quilt'),
    btn('Оставить в свободной игре',()=>Worktable.copy(code),'basic'));
  Needlework.burst(gift,12)
}
function album(message=''){
  const list=make('div','gallery');list.id='collection';
  const children=[];
  if(message)children.push(p(message));
  if(saved.work.legacyCopy){
    const old=saved.work.legacyCopy;
    const recover=btn('Открыть прежний узор '+sizeText(side(old)),()=>backToFree(old),'outlined');
    children.push(recover)
  }
  if(!saved.designs.length){
    const face=make('div','face');face.style.backgroundPosition='100% 0%';
    children.push(face,p('Здесь будут ваши узоры. Нажмите на сердечко рядом с кнопкой «Сшить одеяло», чтобы сохранить понравившийся рисунок.'))
  }else saved.designs.forEach((s,i)=>{
    const cell=make('div'),op=btn(palettes[s[0]][0]+' · '+sizeText(side(s)),()=>backToFree(s));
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
  input.placeholder='Вставьте код узора';input.inputMode='text';input.autocapitalize='characters';input.spellcheck=false;input.maxLength=102;input.setAttribute('aria-label','Код узора');
  status.setAttribute('role','status');
  const op=btn('Открыть',()=>{
    const value=input.value.trim().toUpperCase();
    if(valid(value))backToFree(value);
    else status.textContent='Код не подходит. Проверьте, все ли символы на месте.'
  });
  input.onkeydown=e=>{if(e.key==='Enter')op.click()};
  field.append(input,op);children.push(label,field,status);
  dialog('Мои узоры',...children)
}
$('#shelf').onclick=()=>album();
function newsLink(){
  const a=make('a','basic editionLink','Что нового в игре · 0.7.0');
  a.href='updates.html';
  return a
}
$('#help').onclick=()=>{
  if(document.body.dataset.view!=='studio'){window.journeyHelp();return}
  const how=make('ol');
  for(const s of ['Кнопка с размером рядом с режимами меняет размер блока. Нажмите на лоскуток, чтобы повернуть его. Стрелки под блоком отменяют и возвращают ход.',
    'Выберите палитру и ткань. Нажмите на сердечко, чтобы положить узор в альбом.',
    'В свободной игре откройте «Симметрию». Выберите, как повторять лоскутки, и коснитесь поля. Все парные детали изменятся вместе. Нажмите «Применить», чтобы перенести рисунок на стол.',
    'В разделе «По образцу» узор сразу появится на поле. Можно менять ткань, палитру и рисунок. Кнопка «Вернуть узор» восстановит рисунок.',
    'В блоках любого размера нажимайте на ромбы и цельные квадраты, чтобы сменить их цвет. В головоломке эти детали уже пришиты.',
    'За каждую первую ручную сборку образца полагается 5 пуговок.',
    'Для головоломки нажмите «Собрать самому». Лампочка подскажет следующий поворот. Нажмите на миниатюру, чтобы рассмотреть образец или взять его целиком.',
    'Через «Сшить одеяло» можно сохранить картинку или сделать чертёж с размерами. Выберите «Из разных узоров», чтобы соединить в одном одеяле несколько работ из альбома.']){
      how.append(make('li','',s))
  }
  dialog('Как играть',...(!Host.native?[newsLink()]:[]),how,btn('Дуэты на выставке',()=>Exhibit.open(),'outlined'),btn('Помощь при сборке',()=>Stitches.options(()=>$('#help').click()),'outlined'),p(Host.native?'Узоры сохраняются в приложении. Если ВК недоступен, останется копия на устройстве.':'Альбом хранится в этом браузере. В «Моих узорах» можно ввести код другого рисунка.','note'),btn('Понятно',close,'primary'))
};
function sharePanel(s,layout,reps){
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
    field,status,btn('К одеялу',()=>sew(layout,s,reps),'basic'))
}
function sew(layout=0,s=code,reps=0){
  const n=side(s);
  if(!reps)reps=n<4?4:n<7?3:2;
  const output=make('div','result studioQuilt'),modes=make('div','modes'),panel=make('div','cardTools'),box=make('div','saveBox');
  let revision=0;
  const draw=i=>{
    const v=++revision;layout=i;
    [...modes.children].forEach((el,j)=>press(el,i===j));
    // Display the actual quilt while the phone encodes the downloadable PNG.
    const preview=Cloth.quilt(s,reps,i,1920,true),img=make('img');
    img.alt='Ваше одеяло';img.style.display='none';
    preview.setAttribute('role','img');preview.setAttribute('aria-label',img.alt);
    output.replaceChildren(preview,img);
    img.onload=()=>{
      if(v!==revision)return;
      preview.remove();img.style.display=''
    };
    QuiltPlan.exportImage(preview,img,box,'Loskutinka-'+n+'x'+n+'-'+i+'-'+reps+'x'+reps,()=>revision===v)
  };
  const names=['Повтор','Зеркало','Повороты'];
  names.forEach((name,i)=>modes.append(btn(name,()=>draw(i))));
  const sharing=btn('Поделиться узором',async()=>{
    sharing.disabled=true;
    const r=await Host.share(s);sharing.disabled=false;
    if(modal.open&&sharing.isConnected&&r==='fallback')sharePanel(s,layout,reps)
  },'basic','share');
  const measured=btn('Чертёж с размерами',()=>{
    const patch=Cloth.quilt(s,1,0,1350);
    QuiltPlan.open({name:'Одеяло «'+palettes[s[0]][0]+'»',reps,mode:layout,color:palettes[s[0]][1],
      patch:()=>patch,
      info:m=>'Блок '+sizeText(n)+'  ·  Квадрат '+QuiltPlan.cm(m.block/n)+' см  ·  '+fabrics[s[1]]+'  ·  '+names[layout]
    },()=>sew(layout,s,reps))
  },'outlined','blocks');
  const amount=make('label','quiltCount','Блоков в одеяле'),select=make('select');
  for(let k=1;k<=6;k++)select.add(new Option(k+' × '+k,String(k),k===reps,k===reps));
  select.onchange=()=>{reps=+select.value;draw(layout)};
  amount.append(select);
  const mix=btn('Из разных узоров',()=>Montage.start(s,reps,layout,()=>sew(layout,s,reps)),'outlined','quilt');
  panel.append(modes,amount,mix,box,measured,sharing);
  panel.append(btn('Сшить подушку из этого блока',()=>Pillows.custom(s),'outlined','pillow'));
  if(saved.book.given.length)panel.append(btn('Примерить в домике',()=>Postbox.fromStudio(s,()=>sew(layout,s,reps)),'outlined','home'));
  panel.append(btn('Вернуться к узору',close,'basic'));
  dialog('Ваше одеяло',output,panel);draw(layout)
}
$('#sew').onclick=()=>{
  if(!practicing||code.slice(2)===goal()){sew();return}
  const choice=make('div','quiltChoice');
  for(const [label,s] of [['По образцу',code.slice(0,2)+goal()],['Как на поле',code]]){
    const pick=btn(label,()=>sew(0,s));
    pick.prepend(Cloth.quilt(s,1,0,292));choice.append(pick)
  }
  dialog('Какой узор сшить?',p('Сборка ещё не закончена. Ваши ходы сохранятся.','note'),choice,btn('Продолжить сборку',close,'basic'))
};
$('#zoomSample').onclick=()=>$('#target').click();
$('#zoomHint').onclick=()=>$('#hint').click();
Host.watch(s=>{backToFree(s);notify('Узор открыт')});
render();

;
// worktable.js
'use strict';
// An independent preview. A single undo in the workshop restores the original.
window.Worktable=(()=>{
  const S=Symmetry,P=Patterns;
  function copy(value){
    if(!P.valid(value))return;
    if(document.body.dataset.view!=='studio')window.showStudio();
    if(challenge>=0)backToFree();
    close();focusBoard(false);
    if(side(value)!==side(code))changeSize(side(value));
    edit(value);notify('Копия на столе. Стрелка назад вернёт ваш черновик.')
  }
  const styles=[
    ['single','По одному','Меняйте любой лоскут. Нажмите ещё раз, чтобы повернуть его.'],
    ['left','Слева направо','Левая половина отражается вправо. Можно нажимать с обеих сторон.'],
    ['top','Сверху вниз','Верхняя половина отражается вниз. Можно нажимать с обеих сторон.'],
    ['cross','Четыре угла','Левый верхний угол отразится в трёх остальных. Нажмите на любой лоскут.'],
    ['wheel','Вертушка','Четыре лоскута поворачиваются вокруг середины. Попробуйте поменять один.']
  ];
  function mirror(){
    if(challenge>=0)return;
    const source=code,n=side(source);
    let mode='single',current=source,brush='';
    const undo=[],redo=[],buttons=[];
    const form=make('div','loom'),block=make('div','loomBlock'),table=make('div','loomGrid'),tools=make('div','loomTools');
    const ways=make('div','loomWays'),brushes=make('div','loomStamps'),hint=p('','note');
    const actions=make('div','loomActions'),finish=make('div','loomFinish');
    table.setAttribute('role','group');table.setAttribute('aria-label','Пробный узор '+sizeText(n));table.style.setProperty('--across',n);
    hint.setAttribute('role','status');
    function operation(label,iconName,fn){
      const el=btn('',fn,'',iconName);el.title=label;el.setAttribute('aria-label',label);
      actions.append(el);return el
    }
    const back=operation('Шаг назад','undo',()=>history(undo,redo));
    const forward=operation('Шаг вперёд','redo',()=>history(redo,undo));
    operation('Повернуть весь узор','restart',()=>{
      const next=mode==='left'?'top':mode==='top'?'left':mode;
      change(S.entire(current,'wheel'),next)
    });
    operation('Отразить весь узор','mirror',()=>change(S.entire(current,'left')));
    const clear=btn('Сбросить',()=>change(source,'single'));actions.append(clear);
    function history(from,to){
      if(!from.length)return;
      to.push([current,mode]);[current,mode]=from.pop();paint()
    }
    function change(next,way=mode){
      if(next===current&&way===mode)return;
      undo.push([current,mode]);if(undo.length>150)undo.shift();
      current=next;mode=way;redo.length=0;paint()
    }
    function swatch(ch,size=104){
      const c=make('canvas');c.width=c.height=size;const g=c.getContext('2d');
      g.translate(size/2,size/2);
      if(!P.anchor(ch))g.rotate(P.angle(ch)*Math.PI/2);
      g.drawImage(Cloth.piece(+source[0],+source[1],ch),-size/2,-size/2,size,size);
      return c
    }
    for(let i=0;i<n*n;i++){
      const b=btn('',()=>change(S.draw(current,i,mode,brush)),'tile');
      buttons.push(b);table.append(b)
    }
    function paint(){
      buttons.forEach((b,i)=>{
        const ch=current[i+2];
        if(b.dataset.ch===ch)return;
        if(b.dataset.ch&&!Needlework.reduced()){
          b.getAnimations().forEach(a=>a.cancel());
          b.animate([{filter:'brightness(1.48)',transform:'scale(.94)'},{filter:'none',transform:'none'}],{duration:245})
        }
        b.dataset.ch=ch;
        b.replaceChildren(swatch(ch,Math.ceil(960/n)));
        b.setAttribute('aria-label','Деталь '+(i+1)+', '+describeTile(ch,P.family(ch),P.angle(ch)))
      });
      const way=S.modes.indexOf(mode);
      [...ways.children].forEach((el,k)=>press(el,k===way));
      hint.textContent=styles[way][2]+(n%2&&mode!=='single'?' В центре форма подбирается под симметрию.':'');
      back.disabled=!undo.length;forward.disabled=!redo.length;
      clear.disabled=current===source&&mode==='single'
    }
    styles.forEach(([key,name])=>{
      const b=btn(name,()=>change(S.fold(current,key),key));
      ways.append(b)
    });
    const choices='04NIUOLB';
    const choose=(ch,label)=>{
      const b=btn('',()=>{
        brush=ch;[...brushes.children].forEach(it=>press(it,it===b));
        hint.textContent=ch?'Коснитесь поля, чтобы поставить деталь. Повторное нажатие меняет её поворот или цвет.':styles[S.modes.indexOf(mode)][2]
      });
      if(ch)b.append(swatch(ch));else icon(b,'restart');
      b.title=label;b.setAttribute('aria-label',label);press(b,!ch);brushes.append(b)
    };
    choose('','Только поворачивать');
    for(const ch of choices)choose(ch,'Поставить · '+describeTile(ch,P.family(ch),P.angle(ch)));
    finish.append(btn('Отмена',close,'basic'),btn('Применить',()=>{
      close();if(current===code)return;
      edit(current);AtelierSound.fx('sew');Needlework.haptic(14);notify('Узор на столе. Изменения можно отменить.')
    },'primary'));
    block.append(table,actions);
    tools.append(make('h3','','Как повторять'),ways,make('h3','','Форма лоскута'),brushes,hint,finish);
    form.append(block,tools);paint();
    dialog('Симметрия · '+sizeText(n),form)
  }
  $('#mirrorTool').onclick=mirror;
  return {copy,mirror}
})();

;
// needlework.js
/* Small illustrations made from the player's actual squares. The same cut
   and trim are used in the letter, in the room and in the fitting preview. */
window.Needlework=(()=>{
  const names=['letter','gift','spool','pairs','hoop','prize','finger','star','book'];
  function photo(src,cls='',alt=''){
    const el=make('img',cls);el.alt=alt;el.src=src;el.draggable=false;return el
  }
  const art=(name,cls='')=>photo('letter-'+names.indexOf(name)+'.webp','needleArt '+cls);
  const surface=wall=>wall?'room-'+Extras.item(wall).value+'.webp':'room.webp';
  const shelves=['На подлокотнике','На столе','Над одеялом','На полке','В окошке'];
  const forms=[
    [340,330,'M33,11 Q175,30 307,11 Q333,8 325,40 Q301,158 323,292 Q330,326 303,317 Q156,302 31,319 Q6,324 16,288 Q37,152 14,40 Q6,7 33,11Z'],
    [320,270,'M13 18 Q173 2 306 16 L303 220 Q158 242 16 222 Z'],
    [720,174,''],
    [450,135,'M51 9 L391 9 Q437 9 437 66 Q437 127 387 126 L54 126 Q10 126 10 69 Q10 9 51 9Z'],
    [295,354,'M146 115 C82 27 -21 116 25 202 Q58 261 146 313 Q227 262 267 201 C319 108 207 31 146 115Z']
  ];
  const cache=new Map();
  // [left, top, side] for each square in reading order. Even on the heart
  // and the flags the seams and cuts stay outside the complete motif.
  function positions(slot){
    return Array.from({length:6},(_,i)=>{
      if(slot===0)return [40+87*(i%3),79+87*Math.floor(i/3),85];
      if(slot===1)return [26+90*(i%3),31+90*Math.floor(i/3),88];
      if(slot===2)return [22+i*118,23+43*Math.sin((i+.5)*Math.PI/6),86];
      if(slot===3)return [39+i*63,37,60];
      return [[49,111],[196,111],[72,161],[123,161],[174,161],[123,212]][i].concat(47)
    })
  }
  function sew(slot,code,count=6,focus=-1,scale=2){
    if(slot===0){
      const c=Post.chapter(code),parts=c>=0?Post.parts(c):null;
      const quilt=parts?Patchwork.sampler(c,(k,w)=>k<count?Cloth.quilt(parts[k].code,1,0,w):null,340*scale,Patterns.palettes[code[0]][1],focus)
        :Cloth.quilt(code,2,1,340*scale,true);
      quilt.className='textile';quilt.setAttribute('aria-hidden','true');return quilt
    }
    // Slot 5 is reserved for restored cushions and is never an order.
    if(slot===5)slot=0;
    const chapter=Post.chapter(code),parts=chapter>=0?Post.parts(chapter,slot===0):null;
    const key=[slot,code,count,focus,scale].join(':');
    let art=cache.get(key);
    if(!art){
      const [w,h,d]=forms[slot];art=make('canvas');art.width=w*scale;art.height=h*scale;
      const ctx=art.getContext('2d'),colors=Patterns.palettes[code[0]],base=colors[1];
      ctx.scale(scale,scale);
      const cloth=parts?Cloth.material(+code[0],+code[1],'D'):Cloth.quilt(code,1,0,410);
      ctx.lineJoin=ctx.lineCap='round';ctx.imageSmoothingQuality='high';
      function thread(path,color,weight,style=[]){
        ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.setLineDash(style);ctx.stroke(path);ctx.setLineDash([])
      }
      function border(path,trim=base,weight=16){
        thread(path,'#703b214e',weight+4);thread(path,trim,weight);
        thread(path,'#fff6ced9',2.4,[6,6])
      }
      function cord(s,w=5,c='#a54a26'){
        const path=new Path2D(s);thread(path,c,w);thread(path,'#fff3c099',w*.42,[4,5])
      }
      function gem(x,y,r=14){
        const path=new Path2D();path.arc(x,y,r,0,Math.PI*2);
        ctx.fillStyle='#ffce62';ctx.fill(path);thread(path,'#954912',2);thread(path,'#fff5b4',1.8,[6,2]);
        for(let v of [-1,1]){ctx.beginPath();ctx.arc(x+v*r*.31,y,2,0,Math.PI*2);ctx.fillStyle='#74351c';ctx.fill()}
      }
      function patch(i,x,y,s){
        const part=parts[i],frame=new Path2D();frame.rect(x,y,s,s);
        ctx.fillStyle='#ffedcd';ctx.fillRect(x-1.6,y-1.6,s+3.2,s+3.2);
        if(i<count){
          ctx.drawImage(Cloth.quilt(part.code,1,0,Math.ceil(scale*s)),x,y,s,s);
          thread(frame,'#54260f75',1.2);
          const seam=new Path2D();seam.rect(x+1.6,y+1.6,s-3.2,s-3.2);
          thread(seam,'#fff6dcb0',1,[3,3])
        }else{
          ctx.fillStyle=i===count?'#ffe5ac':'#f3e7d3';ctx.fill(frame);
          thread(frame,i===count?'#a95b18':'#a3825e',1.6,[5,4]);
          ctx.fillStyle=i===count?'#863909':'#836443';ctx.textAlign='center';ctx.textBaseline='middle';
          ctx.font='bold '+s*.43+'px Nunito, sans-serif';ctx.fillText(String(part.id+1),x+s/2,y+s*.53)
        }
        if(i===focus){
          thread(frame,'#62340b',5);thread(frame,'#ffd156',3.6);thread(frame,'#ffffce',1.7,[5,4])
        }
      }
      if(slot===2&&parts){
        cord('M9 10 Q360 110 711 10',7,base);
        positions(slot).forEach(([x,y,s],i)=>{
          const flag=new Path2D('M'+(x-10)+' '+(y-10)+'h106v102l-53 21 -53 -21Z');
          ctx.save();ctx.clip(flag);ctx.drawImage(cloth,x-10,y-10,123,123);ctx.restore();
          border(flag,base,6);patch(i,x,y,s);gem(x+43,y+99,5)
        })
      }else if(slot===2){
        const dy=x=>10+46*Math.sin(x/720*Math.PI);
        cord('M12 10 Q360 100 708 10',7,base);
        for(let i=0;i<7;i++){
          const x=23+i*98,y=dy(x);
          const f=new Path2D('M'+x+' '+y+' L'+(x+86)+' '+dy(x+86)+' L'+(x+43)+' '+(y+107)+'Z');
          ctx.save();ctx.clip(f);
          ctx.drawImage(cloth,x-12,y-19,119,129);
          ctx.restore();border(f,i%2?colors[3]:base,7);
          gem(x+43,y+60,6)
        }
      }else{
        const outline=new Path2D(d);
        if(slot===4){
          cord('M147 121 Q85 -70 147 40 Q208 -71 147 121',6,base);
          for(let i=-3;i<=3;i++)cord('M147 284 L'+(147+5*i)+' '+(341-Math.abs(i)*2),4,base)
        }
        if(slot===1)for(let i=0;i<24;i++){
          const u=22+i*12;
          cord('M'+u+' 213 l-4 '+(37+10*Math.sin(i/23*Math.PI)),6,i%2?'#f9d597':base)
        }
        ctx.save();ctx.clip(outline);
        ctx.fillStyle=base;ctx.fillRect(0,0,w,h);
        if(parts){
          for(let y=0;y<h;y+=155)for(let x=0;x<w;x+=155)ctx.drawImage(cloth,x,y,155,155);
          if(slot===0||slot===1||slot===3){
            const [x,y,s]=positions(slot)[0],span=slot===3?375:3*s+4,high=slot===3?s:2*s+2;
            for(const a of [y-9,y+high+9]){
              const line=new Path2D();line.moveTo(x-3,a);line.lineTo(x+span+3,a);
              thread(line,'#fff1c8',2,[5,4]);
              if(slot===0){
                const cy=a+(a<y?-15:15);
                for(let k=0;k<7;k++){
                  const cx=50+k*40;ctx.save();ctx.translate(cx,cy);ctx.rotate(Math.PI/4);
                  ctx.fillStyle=k%2?colors[2]:colors[3];ctx.fillRect(-6,-6,12,12);
                  ctx.restore()
                }
              }
            }
          }
          positions(slot).forEach((box,i)=>patch(i,...box))
        }else if(slot===3){
          for(let i=0;i<4;i++)ctx.drawImage(cloth,i*115,9,115,117);
          for(let x of [70,353]){
            ctx.fillStyle=colors[3];ctx.fillRect(x,0,20,h);cord('M'+(x+10)+' 8 v117',4,base)
          }
        }else if(slot===4)ctx.drawImage(cloth,0,50,294,294);
        else if(slot===1)ctx.drawImage(cloth,10,-16,300,292);
        else ctx.drawImage(cloth,6,2,328,328);
        const shade=slot===3?ctx.createLinearGradient(0,8,0,h):ctx.createRadialGradient(w*.44,h*.40,7,w*.48,h*.50,w*.61);
        if(slot===3){
          shade.addColorStop(0,'#2c140069');shade.addColorStop(.24,'#fff4cd61');
          shade.addColorStop(.6,'#ffe9b300');shade.addColorStop(1,'#340b0096')
        }else{
          shade.addColorStop(0,'#fff7dd36');shade.addColorStop(.61,'#fffce600');
          shade.addColorStop(.86,'#4117044a');shade.addColorStop(1,'#2c130754')
        }
        ctx.fillStyle=shade;ctx.fillRect(0,0,w,h);
        if(slot===0){
          ctx.translate(170,165);ctx.scale(.90,.90);ctx.translate(-170,-165);
          thread(outline,'#65301288',4);thread(outline,'#fff7d4ee',2.4,[6,6])
        }
        ctx.restore();border(outline,base,slot===3?7:13);
        if(slot===4)gem(146,111,12);
        if(slot===3&&!parts)cord('M405 23 C456 66 392 155 381 76 C374 17 422 29 403 77',5,base)
      }
      if(cache.size>=20)cache.delete(cache.keys().next().value);
      cache.set(key,art)
    }
    const pic=make('canvas','textile');pic.width=art.width;pic.height=art.height;
    pic.getContext('2d').drawImage(art,0,0);pic.setAttribute('aria-hidden','true');
    return pic
  }
  function furniture(target,home,select,s=saved,wear=s.wear){
    target.replaceChildren();
    const evening=wear.wall==='winter';
    function place(i,pic,label,act){
      const holder=select?btn('',act,'article'):make('span','article');
      holder.dataset.slot=i;holder.append(pic);
      if(select)holder.setAttribute('aria-label',label);
      target.append(holder)
    }
    if(s.pillows.pin&&window.Pillows){
      place(5,Upholstery.seat(Pillows.picture(s.pillows.pin,480),evening),'Рассмотреть подушку',Pillows.place)
    }
    home.forEach((itm,i)=>{
      if(!itm)return;
      const pic=sew(i,itm.code);
      place(i,i===0?Upholstery.drape(pic,evening):pic,'Переоформить · '+Thread.articles[i],()=>select(i))
    })
  }
  function roomPicture(s,wear=s.wear,home=s.book.home,inspect=null){
    const el=make('div','roomPicture');
    el.style.backgroundImage='url("'+surface(wear.wall)+'")';
    const art=make('div','postWall');
    const chapter=s.pinned>=0?s.pinned:Math.max(0,Math.floor((s.won.length-1)/6));
    art.style.borderColor=Extras.item(wear.edge)?.value||['#b24835','#276858','#cd8e30'][s.trim];
    Patchwork.grid(art,chapter,(k,span)=>{
      const t=Journey.levels[6*chapter+k];
      return s.won.includes(t.id)?Cloth.quilt(''+t.palette+t.fabric+t.goal,1,0,150*span):make('span')
    });
    el.append(art);
    const layer=make('div','homeMade');furniture(layer,home,inspect,s,wear);el.append(layer);
    for(const key of ['pal','decor']){
      const it=Extras.item(wear[key]);
      if(it)el.append(photo('shop-'+it.value+'.webp','sample-'+key,it.label))
    }
    return el
  }
  const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||saved.book.quiet;
  function haptic(ms=12){
    if(saved.book.vibe&&navigator.vibrate&&!document.hidden)try{navigator.vibrate(ms)}catch{}
  }
  // Cotton scraps fly only within the win illustration, never over controls.
  function burst(host,n=16){
    if(reduced()||!host.animate)return;
    for(let i=0;i<n;i++){
      const flake=make('i','fabricBit'),a=2*Math.PI*i/n,r=56+Math.random()*65;
      flake.style.backgroundColor=['#f5ba40','#db6646','#247262','#cf4c71','#f4e3b2'][i%5];
      flake.setAttribute('aria-hidden','true');host.append(flake);
      const x=Math.cos(a)*r,y=Math.sin(a)*r*.56;
      const fx=flake.animate([{transform:'scale(.4)',opacity:0},{opacity:1,offset:.12},
        {transform:'translate('+x+'px,'+(y-28)+'px) rotate('+i*61+'deg)',opacity:1,offset:.55},
        {transform:'translate('+(x*1.1)+'px,'+(y+34)+'px) rotate('+i*73+'deg)',opacity:0}],
      {duration:1050+Math.random()*200,easing:'ease-out',fill:'both'});
      fx.onfinish=()=>flake.remove()
    }
  }
  function pulse(el){
    if(!reduced()&&el?.animate)el.animate([{scale:1},{scale:1.13,offset:.32},{scale:1}],{duration:420,easing:'ease-out'})
  }
  return {photo,art,sew,positions,roomPicture,surface,furniture,burst,haptic,pulse,reduced,shelves}
})();

;
// measure.js
/* All measurements describe the finished quilt, never a cutting allowance. */
(function(root){
  function plan(w,h,repeats=3,chapter=false,fill=true,fixed=null){
    if(![w,h].every(z=>Number.isFinite(z)&&z>=30&&z<=400)||!Number.isInteger(repeats)||repeats<1||repeats>6)return null;
    const base=chapter?.n|| (chapter?3:repeats);
    const extra=Math.round((Math.max(w,h)-6)*base/(Math.min(w,h)-6));
    const count=chapter&&!fill?base:Math.min(extra,24);
    if(fixed&&![fixed.cols,fixed.rows].every(n=>Number.isInteger(n)&&n>0&&n<=6))return null;
    const cols=fixed?fixed.cols:(w>h?count:base),rows=fixed?fixed.rows:(w>h?base:count);
    const block=Math.floor(1000*Math.min((w-6)/cols,(h-6)/rows)+1e-6)/1000;
    const result={w,h,cols,rows,block,left:(w-block*cols)/2,top:(h-block*rows)/2};
    if(chapter?.squares){
      result.pieces=[];
      for(let y=0;y<rows;y+=base)for(let x=0;x<cols;x+=base){
        if(y+base<=rows&&x+base<=cols)for(const t of chapter.squares)result.pieces.push({...t,x:x+t.x,y:y+t.y});
        else for(let j=y;j<rows;j++)for(let i=x;i<cols;i++)result.pieces.push({k:(i+j)%6,x:i,y:j,s:1})
      }
    }
    return result
  }
  const cm=v=>String(Math.round(v*100)/100).replace('.',',');
  const dimensions=m=>cm(m.w)+' × '+cm(m.h)+' см';
  const stats=m=>'Сетка '+m.cols+' × '+m.rows+(m.pieces?'  ·  Шаг ':'  ·  Блок ')+cm(m.block)+' см';
  const sides=m=>'Кайма слева и справа по '+cm(m.left)+' см, сверху и снизу по '+cm(m.top)+' см.';
  function at(i,j,mode){
    return {sx:mode===1&&i%2?-1:1,sy:mode===1&&j%2?-1:1,turn:mode===2?(j%2)*2+i%2:0}
  }
  if(typeof module==='object'){module.exports={plan,at,cm};return}
  const buffer=(w,h)=>{const a=make('canvas');a.width=w;a.height=h;return a};
  function draw(model,m){
    const pic=buffer(1800,2180),g=pic.getContext('2d');
    const ink='#402d21',green='#24584c',accent='#94442f';
    const scale=Math.min(1330/m.w,1320/m.h);
    const x=941-m.w*scale/2,y=1004-m.h*scale/2,w=m.w*scale,h=m.h*scale;
    const l=x+m.left*scale,t=y+m.top*scale,u=m.block*scale;
    function line(x1,y1,x2,y2,c=ink,b=3,d=[]){
      g.strokeStyle=c;g.lineWidth=b;g.setLineDash(d);g.beginPath();g.moveTo(x1,y1);g.lineTo(x2,y2);g.stroke();g.setLineDash([])
    }
    function label(str,x,y,size,color=ink,serif=false,max=1570){
      g.fillStyle=color;g.textAlign='center';g.textBaseline='middle';
      g.font='700 '+size+'px '+(serif?'Lora, Georgia, serif':'Nunito, Arial, sans-serif');
      g.fillText(str,x,y,max)
    }
    function dimension(x,y,length,txt,angle){
      g.save();g.translate(x,y);g.rotate(angle);line(0,0,length,0,green,4);
      for(const sign of [1,-1]){
        const end=sign===1?0:length;
        line(end,16,end,-16,green,4);
        line(end,0,end+sign*21,-10,green,4);
        line(end,0,end+sign*21,10,green,4)
      }
      label(txt,length/2,-37,43,green,false,Math.max(145,length+20));g.restore()
    }
    g.fillStyle='#fffbf0';g.fillRect(0,0,1800,2180);
    g.strokeStyle='#c39764';g.lineWidth=3;g.setLineDash([12,10]);g.strokeRect(26,26,1748,2128);g.setLineDash([]);
    label('Л О С К У Т Н О Е   Т Е П Л О    /    Ч Е Р Т Ё Ж   О Д Е Я Л А',900,94,30,accent);
    label(model.name,900,175,70,ink,true);
    dimension(x,y-48,w,cm(m.w)+' см',0);
    dimension(x-50,y+h,h,cm(m.h)+' см',-Math.PI/2);
    g.fillStyle=model.color;g.fillRect(x,y,w,h);
    g.strokeStyle='#ffecc7';g.lineWidth=2;g.setLineDash([8,6]);g.strokeRect(x+6,y+6,w-12,h-12);g.setLineDash([]);
    g.imageSmoothingQuality='high';
    if(m.pieces){
      for(const {x,y,s,k} of m.pieces){
        g.drawImage(model.patch(x,y,k),l+x*u,t+y*u,s*u+.35,s*u+.35);
        g.strokeStyle='#4b3127ad';g.lineWidth=2;g.strokeRect(l+x*u,t+y*u,s*u,s*u);
        g.strokeStyle='#fffbea';g.setLineDash([6,6]);g.strokeRect(l+x*u,t+y*u,s*u,s*u);g.setLineDash([])
      }
    }else for(let row=0;row<m.rows;row++)for(let col=0;col<m.cols;col++){
      const {sx,sy,turn}=at(col,row,model.mode);
      g.save();g.translate(l+(col+.5)*u,t+(row+.5)*u);
      g.scale(sx,sy);g.rotate(turn*Math.PI/2);
      g.drawImage(model.patch(col,row),-u/2,-u/2,u+.45,u+.45);g.restore()
    }
    for(let i=0;i<=m.cols;i++){
      if(!m.pieces)line(l+i*u,t,l+i*u,t+u*m.rows,'#533a2888',2);
      if(!m.pieces)line(l+i*u,t,l+i*u,t+u*m.rows,'#fffbea',1.8,[7,6]);
      if(i<m.cols)label(String(i+1),l+(i+.5)*u,y+h+30,29,green,false,u*.88)
    }
    for(let j=0;j<=m.rows;j++){
      if(!m.pieces)line(l,t+j*u,l+u*m.cols,t+j*u,'#533a2888',2);
      if(!m.pieces)line(l,t+j*u,l+u*m.cols,t+j*u,'#fffbea',1.8,[7,6]);
      if(j<m.rows)label(String(j+1),x+w+32,t+(j+.5)*u,29,green,false,51)
    }
    line(92,1752,1708,1752,'#d1b28e',3,[9,8]);
    label(dimensions(m)+'   ·   '+stats(m),900,1816,50,green,true);
    label(model.info(m),900,1899,39,ink);
    label(sides(m),900,1963,38,ink);
    label('Размеры готового изделия, без припусков на швы. Значения округлены до 0,01 см.',900,2056,30,'#745343');
    label('Эскиз для обсуждения с мастером',900,2104,31,accent);
    return pic
  }
  // One responsive export panel for cards, studio quilts and measured drawings.
  function open(model,back){
    const wrap=make('div','printPlan'),view=make('div','paper'),img=make('img'),tools=make('div','printTools');
    img.alt='Чертёж одеяла с размерами';view.append(img);
    const form=make('div','measureFields');
    function input(text,v){
      const label=make('label','',text),inp=make('input');
      inp.type='text';inp.inputMode='decimal';inp.maxLength=6;inp.value=v;
      label.append(inp);form.append(label);return inp
    }
    let pref={};
    try{pref=JSON.parse(localStorage.getItem('atelier_measure_v1'))||{}}catch{}
    const width=input('Ширина, см',pref.w||150),height=input('Длина, см',pref.h||200);
    const swap=btn('⇄',()=>{[width.value,height.value]=[height.value,width.value];update()},'swap');
    swap.setAttribute('aria-label','Поменять ширину и длину местами');form.append(swap);
    const choices=make('div','quickSizes');
    for(const [w,h] of [[90,120],[150,200],[200,220]])choices.append(btn(w+'×'+h,()=>{width.value=w;height.value=h;update()}));
    const label=make('label','repeatSize',model.chapter?'Композиция':'Блоков по короткой стороне'),select=make('select');
    if(model.chapter){select.add(new Option('Как на открытке','square'));select.add(new Option('Повторить по длине','fill'))}
    else for(let j=1;j<=6;j++)select.add(new Option(String(j),String(j),j===model.reps,j===model.reps));
    label.append(select);label.hidden=!!model.fixed;
    const caption=p('','dims'),desc=p('','note'),box=make('div','saveBox');
    caption.setAttribute('aria-live','polite');
    tools.append(form,choices,label,caption,desc,box,btn('Назад',back,'basic'));
    wrap.append(view,tools);dialog('Чертёж одеяла',wrap);
    let timer,revision=0;
    function update(){
      clearTimeout(timer);
      const n=++revision,read=el=>/^\d{1,3}([.,]\d{1,2})?$/.test(el.value.trim())?Number(el.value.trim().replace(',','.')):NaN;
      const m=plan(read(width),read(height),model.fixed||model.chapter?3:+select.value,model.layout||model.chapter,select.value==='fill',model.fixed);
      box.replaceChildren();img.onclick=null;img.classList.add('loading');
      if(!m){
        img.removeAttribute('src');
        caption.textContent='Укажите оба размера от 30 до 400 см.';desc.textContent='Можно с десятыми и сотыми долями.';return
      }
      caption.textContent=stats(m);desc.textContent=sides(m);
      try{localStorage.setItem('atelier_measure_v1',JSON.stringify({w:cm(m.w),h:cm(m.h)}))}catch{}
      timer=setTimeout(async()=>{
        await document.fonts?.ready;
        if(!wrap.isConnected||n!==revision)return;
        exportImage(draw(model,m),img,box,'Loskutinka-'+m.w+'x'+m.h+'cm',()=>n===revision)
      },135)
    }
    width.oninput=height.oninput=select.onchange=update;update()
  }
  function exportImage(canvas,img,holder,base,valid=()=>true){
    const msg=p('Готовим изображение…','note');holder.replaceChildren(msg);
    canvas.toBlob(blob=>{
      if(!img.isConnected||!holder.isConnected||!valid())return;
      cleanupImage();
      if(!blob){img.src=canvas.toDataURL();img.classList.remove('loading');msg.textContent='Удерживайте картинку и выберите сохранение.';return}
      const url=pngUrl=URL.createObjectURL(blob),name=base+'.png';
      img.src=url;img.classList.remove('loading');img.draggable=false;
      const save=make('a','primary export','Сохранить картинку');icon(save,'download');
      save.download=name;save.href=url;
      const row=make('div','shareRow');
      row.append(save);holder.replaceChildren(row,msg);
      msg.textContent='На телефоне можно зажать картинку и выбрать сохранение.';
      save.onclick=()=>{msg.textContent='Поищите PNG в «Загрузках». Или удерживайте картинку, чтобы сохранить её в фото.'};
      if(navigator.share&&typeof File==='function'){
        const data={files:[new File([blob],name,{type:'image/png'})]};
        try{
          if(navigator.canShare?.(data)){
            const share=btn('Поделиться',async()=>{
              try{await navigator.share(data)}
              catch(e){if(e.name!=='AbortError')msg.textContent='Сохраните картинку и прикрепите её к сообщению.'}
            },'outlined','share');
            row.append(share);
            msg.textContent='В меню «Поделиться» можно выбрать мессенджер или сохранить в фото.'
          }
        }catch{}
      }
      img.onclick=()=>{
        if(img.closest('.zoomSheet'))return;
        const viewer=make('dialog','zoomSheet'),copy=make('img'),end=btn('Закрыть',()=>viewer.close(),'primary');
        copy.src=url;copy.alt=img.alt;viewer.append(copy,end);document.body.append(viewer);
        viewer.onclose=()=>viewer.remove();viewer.showModal()
      };
      img.title='Увеличить изображение'
    },'image/png')
  }
  root.QuiltPlan={open,exportImage,cm}
})(globalThis);

;
// montage.js
'use strict';
window.Montage=(()=>{
  const M=Mosaic,P=Patterns;
  const edge=m=>palettes[m.edge][1];
  function patchReader(m,size){
    const tiles=new Map();
    return (x,y)=>{
      const v=m.blocks[y*m.cols+x];
      if(!tiles.has(v))tiles.set(v,Cloth.quilt(v,1,0,size));
      return tiles.get(v)
    }
  }
  function picture(m,w=2160){
    const unit=Math.floor((w-2*Math.floor(w*.021))/Math.max(m.cols,m.rows)),pad=Math.floor(w*.021);
    const c=make('canvas'),read=patchReader(m,unit);
    c.width=m.cols*unit+pad*2;c.height=m.rows*unit+pad*2;
    const g=c.getContext('2d');g.fillStyle=edge(m);g.fillRect(0,0,c.width,c.height);
    g.strokeStyle='#ffedd3';g.lineWidth=Math.max(1,w/650);g.setLineDash([w*.007,w*.005]);
    g.strokeRect(pad/2,pad/2,c.width-pad,c.height-pad);
    for(let y=0;y<m.rows;y++)for(let x=0;x<m.cols;x++){
      const left=x*unit+pad,top=y*unit+pad;
      g.drawImage(read(x,y),left,top);
      g.strokeStyle='#fffaeab5';g.lineWidth=Math.max(1,w/1250);
      g.strokeRect(left+2,top+2,unit-4,unit-4)
    }
    return c
  }
  function totals(m){
    const {count,squares}=M.summary(m);
    return DailyGames.unit(count,'блок','блока','блоков')+' · '+DailyGames.unit(squares,'лоскут','лоскута','лоскутов')
  }
  function finish(m,edit){
    const panel=make('div','cardTools'),box=make('div','saveBox'),wrap=make('div','result mosaicResult');
    const img=make('img'),canvas=picture(m);
    img.alt='Лоскутная мозаика';img.hidden=true;
    img.onload=()=>{canvas.remove();img.hidden=false};
    wrap.append(canvas,img);
    const chart=btn('Чертёж с размерами',()=>{
      const {sizes}=M.summary(m),read=patchReader(m,Math.ceil(1350/Math.max(m.cols,m.rows)));
      QuiltPlan.open({name:'Лоскутная мозаика',fixed:m,mode:0,color:edge(m),patch:read,
        info:plan=>totals(m)+'  ·  '+(sizes.length===1?'Сторона лоскута '+QuiltPlan.cm(plan.block/sizes[0])+' см':'Сетки '+sizes.map(n=>n+'×'+n).join(', '))
      },()=>finish(m,edit))
    },'outlined','blocks');
    panel.append(make('strong','',totals(m)),box,chart,p('Чертёж сохраняет расположение всех блоков. Размеры указаны без припусков.','note'),
      btn('Изменить раскладку',edit,'outlined'),btn('К узору',close,'basic'));
    dialog('Лоскутная мозаика',wrap,panel);
    QuiltPlan.exportImage(canvas,img,box,'Loskutinka-Mosaic-'+m.cols+'x'+m.rows)
  }
  function start(source,reps,layout,back){
    const seed=M.seed(source,reps,layout);if(!seed)return;
    const undo=[],redo=[];
    let current=saved.mosaic||seed,brush=source,mode='one';
    const summary=make('strong','mosaicCount'),status=p('','note'),root=make('div','mosaicDesk');
    const area=make('div','mosaicArea'),board=make('div','mosaicBoard'),tools=make('div','mosaicTools');
    const browse=make('div','mosaicBrowse'),modes=make('div','mosaicModes'),trim=make('div','mosaicEdge'),actions=make('div','mosaicActions');
    const settings=make('div','mosaicSize'),history=make('div','mosaicHistory');
    status.setAttribute('role','status');
    board.setAttribute('role','group');board.setAttribute('aria-label','Раскладка одеяла');
    const instruction={
      one:'Выберите узор и коснитесь блока, чтобы заменить его.',
      row:'Коснитесь нужного ряда. Весь ряд получит выбранный узор.',
      check:'Коснитесь блока. Узор повторится в шахматном порядке.',
      turn:'Коснитесь любого блока, чтобы повернуть его на четверть оборота.'
    };
    function remember(){
      saved.mosaic=current;persist()
    }
    function change(next){
      if(next===current){status.textContent=mode==='turn'?'Этот рисунок одинаков при повороте.':'Здесь уже выбран этот узор. Попробуйте соседний образец.';return}
      undo.push(current);if(undo.length>90)undo.shift();
      current=next;redo.length=0;remember();paint()
    }
    function step(from,to){
      if(!from.length)return;
      to.push(current);current=from.pop();remember();paint()
    }
    const before=btn('',()=>step(undo,redo),'','undo'),after=btn('',()=>step(redo,undo),'','redo');
    before.setAttribute('aria-label','Отменить изменение одеяла');after.setAttribute('aria-label','Вернуть изменение одеяла');
    const reset=btn('С исходного узора',()=>change(seed));
    history.append(before,reset,after);
    function sizeSelect(label,key){
      const wrap=make('label','',label),sel=make('select');
      for(let i=1;i<=6;i++)sel.add(new Option(String(i),String(i)));
      sel.onchange=()=>change(M.resize(current,key==='cols'?+sel.value:current.cols,key==='rows'?+sel.value:current.rows,brush));
      wrap.append(sel);settings.append(wrap);return sel
    }
    const col=sizeSelect('В ширину','cols'),row=sizeSelect('В длину','rows');
    const options=new Map([[source,'Со стола']]);
    function add(v,name){if(!options.has(v))options.set(v,name)}
    saved.designs.forEach((v,i)=>add(v,'Из альбома '+(i+1)));
    const featured=[12,15,37,18,40,65,21,2,88,45,43,23,17,0,10];
    featured.forEach((id,i)=>add(''+((+source[0]+[1,0,5,0,3,2][i%6])%6)+source[1]+P.samples[id][1],P.samples[id][0]));
    current.blocks.forEach((v,i)=>add(v,'С одеяла '+(i+1)));
    const labels=new Map();
    for(const [v,name] of options){
      const item=btn('',()=>choose(v));
      item.setAttribute('aria-label',name+' · '+sizeText(side(v))+' · '+palettes[v[0]][0]);
      item.append(Cloth.quilt(v,1,0,150));labels.set(v,item);browse.append(item)
    }
    const selected=make('strong','mosaicTitle');
    function choose(v){
      brush=v;
      if(mode==='turn')mode='one';
      for(const [key,el] of labels)press(el,key===v);
      selected.textContent=options.get(v)+' · '+side(v)+'×'+side(v);
      syncMode()
    }
    const commands=[['one','Блок'],['row','Ряд'],['check','Через один'],['turn','Поворот']];
    function syncMode(){
      [...modes.children].forEach((el,i)=>press(el,commands[i][0]===mode));
      status.textContent=instruction[mode]
    }
    for(const [key,label] of commands)modes.append(btn(label,()=>{mode=key;syncMode()}));
    for(let k=0;k<palettes.length;k++){
      const el=btn('',()=>{if(current.edge!==k)change({...current,edge:k})});
      el.style.setProperty('--binding',palettes[k][1]);el.setAttribute('aria-label','Кайма · '+palettes[k][0]);trim.append(el)
    }
    const open=()=>dialog('Лоскутная мозаика',root);
    actions.append(btn('Назад',back,'basic'),btn('Сшить',()=>{remember();finish(current,open)},'primary','quilt'));
    const heads=make('div','mosaicHeads');
    const library=btn('Все узоры',()=>{
      const list=make('div','swatchLibrary');
      for(const [v,name] of options){
        const el=btn(name,()=>{choose(v);open();const target=labels.get(v);
          browse.scrollLeft=target.offsetLeft-browse.offsetLeft-(browse.clientWidth-target.offsetWidth)/2});
        press(el,brush===v);el.prepend(Cloth.quilt(v,1,0,152));list.append(el)
      }
      dialog('Узоры для одеяла',p('Сначала идут узор со стола и ваши работы из альбома. Добавьте любимый узор в альбом сердечком, чтобы он появился в этом списке.','note'),list,btn('Назад',open,'basic'))
    },'basic');
    heads.append(selected,library);
    const edgeLine=make('div','mosaicTrim');edgeLine.append(make('strong','','Кайма'),trim);
    function paint(){
      const m=current;
      col.value=m.cols;row.value=m.rows;
      summary.textContent=totals(m);
      before.disabled=!undo.length;after.disabled=!redo.length;
      reset.disabled=m.cols===seed.cols&&m.rows===seed.rows&&m.edge===seed.edge&&m.blocks.every((v,i)=>v===seed.blocks[i]);
      board.style.setProperty('--across',m.cols);
      board.style.setProperty('--shape',m.cols/m.rows);
      board.style.borderColor=edge(m);
      [...trim.children].forEach((el,i)=>press(el,i===m.edge));
      if(board.children.length!==m.blocks.length){
        board.replaceChildren();
        m.blocks.forEach((_,i)=>board.append(btn('',()=>change(M.put(current,i,brush,mode)),'multiBlock')))
      }
      m.blocks.forEach((v,i)=>{
        const el=board.children[i];
        el.setAttribute('aria-label','Ряд '+(1+Math.floor(i/m.cols))+', блок '+(i%m.cols+1)+' · '+palettes[v[0]][0]+' '+side(v)+'×'+side(v));
        const width=Math.ceil(1080/Math.max(m.cols,m.rows));
        if(el.dataset.code===v&&el.firstChild?.width===width)return;
        if(el.dataset.code&&el.isConnected)Needlework.pulse(el);
        el.dataset.code=v;el.replaceChildren(Cloth.quilt(v,1,0,width))
      });
      syncMode()
    }
    area.append(board,history,summary);
    tools.append(settings,heads,browse,modes,status,edgeLine,actions);
    root.append(area,tools);choose(source);paint();open();
    if(saved.mosaic)status.textContent='Черновик открыт. Первым идёт узор со стола.'
  }
  return {start}
})();

;
// landscape.js
/* Lightweight animated appliqués. Times are seconds, positions are fractions of the map. */
(function(root){
'use strict';
const themes=[
  'grass blossom butterfly cloud', 'branch apples blossom bee', 'grass honey bee pollen', 'willow ripple dragonfly cloud',
  'tea petal butterfly', 'fern dew firefly', 'breeze cotton grass cloud', 'thaw flakes drip',
  'willow birds ripple', 'sunny grass pollen bee', 'clover grass butterfly dew', 'sunrise cloud birds petal',
  'dusk firefly ripple', 'breeze branch blossom', 'peony petal butterfly', 'dew dragonfly grass',
  'lily willow ripple dragonfly', 'strawberry bee grass', 'blue butterfly grass breeze', 'hay grass birds cloud',
  'alpine ripple birds cloud', 'sky cloud balloon', 'cherry branch petal', 'rain drip ripple',
  'forest fern firefly', 'wheat breeze birds grass', 'fox autumn fern', 'gold branch apples pollen',
  'pumpkin tea autumn', 'squirrel maple autumn', 'maple autumn ripple', 'amber ripple gulls',
  'asters firefly cloud', 'chimney cloud smoke', 'rowan branch birds autumn', 'frost dew flakes',
  'ice crystals sparkle', 'winter snow cloud', 'wool breeze snow', 'mail snow birds',
  'skate ripple sparkle snow', 'night stars meteor', 'lights sparkle snow', 'moon stars flakes',
  'cinnamon tea snow', 'lantern firefly ripple stars', 'snowdrop dew grass drip', 'post blossom birds',
  'fair cotton butterfly cloud', 'home hearts sparkle smoke'
];
if(typeof module!=='undefined') {module.exports=themes;return}
const PI=Math.PI,TAU=2*PI,{sin,cos}=Math;
const random=k=>{const n=Math.sin(128.921*k+918.23)*9387.231;return n-Math.floor(n)};
let surface,ctx,w,h,u,features,chapter,busy=0,epoch=0,last=0;
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let enabled=true;
try{enabled=localStorage.getItem('loskut-motion')!=='off'}catch{}
const has=k=>features.includes(k);
function oval(x,y,rx,ry,c,angle=0){
  ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(x,y,Math.abs(rx),Math.abs(ry),angle,0,TAU);ctx.fill()
}
function thread(x,y,bx,by,X,Y,c,d=1){
  ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(bx,by,X,Y);ctx.lineWidth=d;ctx.strokeStyle=c;ctx.stroke()
}
function halo(x,y,r,alpha,shade='255,219,106'){
  let g=ctx.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'rgba('+shade+','+alpha+')');g.addColorStop(1,'rgba('+shade+',0)');ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r)
}
function star(x,y,r,c='#fffce5'){
  ctx.beginPath();ctx.moveTo(x-r,y);
  for(let k=0;k<4;k++){let a=PI+(k+1)*PI/2;ctx.quadraticCurveTo(x,y,x+cos(a)*r,y+sin(a)*r)}
  ctx.closePath();ctx.fillStyle=c;ctx.fill()
}
function leaf(x,y,angle,r,light,dark){
  ctx.save();ctx.translate(x,y);ctx.rotate(angle);
  for(let s of [-1,1]){
    ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(r*.36,s*r*.46,r,0);ctx.quadraticCurveTo(.56*r,.05*r,0,0);ctx.fillStyle=s<0?light:dark;ctx.fill()
  }
  thread(0,0,.4*r,.035*r,r*.93,0,'#ffecaaac',.7*u);ctx.restore()
}
function greenery(t){
  const wind=sin(t*1.65)+.36*sin(t*3.1), gold=has('wheat')||has('hay'), willow=has('willow');
  if(has('branch')||willow){
    for(let i=0;i<8;i++){
      const side=i>3?-1:1, len=h*(.12+random(i+chapter)*.25);
      const x=(side>0?0:w)+side*w*(.014+.032*(i%4)), drift=side*len*.16+wind*len*.08;
      thread(x,-8,x-side*len*.08,len*.56,x+drift,len,'#735127',2*u);
      for(let j=1;j<10;j++){
        const a=j/10,s=j%2?1:-1,r=(willow?29:36)*u*(1-.45*a);
        leaf(x-side*len*.16*(1-a)*a+drift*a*a,len*a,PI/2+s*(willow?.42:1.04)+.24*sin(t*1.8+i+j*.24),r,has('rowan')?'#ffc459':'#b4ce4a',has('rowan')?'#ae5721':'#598330')
      }
    }
  }
  if(has('grass')||has('fern')){
    for(let i=0;i<82;i++){
      const f=random(i+chapter*5),x=(i%2?1-f*.29:f*.22)*w, len=(18+random(i*3)*68)*u*(1.15-f*.78);
      const d=(.35*sin(t*1.9+x*.014)+.22*wind+random(i*11)-.54)*len;
      ctx.beginPath();ctx.moveTo(x,h+2);ctx.quadraticCurveTo(x+d*.18-6*u,h-len*.55,x+d,h-len);
      ctx.quadraticCurveTo(x+d*.3+3*u,h-len*.54,x+5*u,h+2);ctx.fillStyle=gold?(i%2?'#e1a93b':'#ffe289'):(i%2?'#95bb39':'#5f892e');ctx.fill();
      thread(x+u,h,x+d*.27,h-len*.54,x+d,h-len,'#ffedaa9c',.85*u);
      if(i%8===0){
        if(gold){for(let j=0;j<8;j++)oval(x+d+(j%2?2:-2)*u,h-len-j*2*u,2*u,4*u,'#ffe696',j%2?.42:-.42)}
        else{
          for(let k=0;k<5;k++)oval(x+d+cos(k*TAU/5)*4*u,h-len+sin(k*TAU/5)*4*u,4*u,2.4*u,has('blue')?'#7db7ff':'#fff7da',k*TAU/5);
          oval(x+d,h-len,2.6*u,2.6*u,'#ffb024')
        }
      }
    }
  }
}
function cloudBank(t){
  const sky=has('sky');
  for(let i=0;i<(sky?5:3);i++){
    let a=(t*(.014+random(i)*.005)+random(i+chapter))%1,x=w*(a*1.65-.34),y=h*(.048+i*.062)+sin(t*.66+i)*4*u;
    ctx.save();ctx.translate(x,y);ctx.scale(u*(sky?1.25:.84),u*(sky?1.25:.84));ctx.globalAlpha=sky?.78:.47;
    ctx.beginPath();ctx.moveTo(-66,11);ctx.bezierCurveTo(-75,-7,-56,-19,-39,-15);ctx.bezierCurveTo(-34,-43,9,-45,15,-18);ctx.bezierCurveTo(32,-30,44,-20,49,-7);ctx.bezierCurveTo(80,-10,78,19,55,19);ctx.lineTo(-54,19);ctx.quadraticCurveTo(-63,18,-66,11);
    const g=ctx.createLinearGradient(0,-38,0,20);g.addColorStop(0,'#fffef9');g.addColorStop(.7,'#fff3d4');g.addColorStop(1,'#e1b8ab');
    ctx.fillStyle=g;ctx.fill();ctx.strokeStyle='#fff9eb';ctx.lineWidth=2;ctx.setLineDash([3,5]);ctx.stroke();ctx.restore()
  }
}
function flight(t){
  const bee=has('bee'),dragon=has('dragonfly');
  for(let i=0;i<2;i++){
    const a=t*(.48+i*.11)+i*4.3+chapter;
    const x=(i?.80:.19)*w+sin(a)*.12*w+cos(a*3)*u*24;
    const y=h*(.52+i*.08+.19*sin(1.38*a))+cos(a*5)*13*u;
    const hue=bee?'#ffd35a':dragon?'#a1f7ff':has('blue')?'#61dbff':['#ffa6ca','#ffd77b','#ffeace'][chapter%3];
    ctx.save();ctx.translate(x,y);ctx.scale(u*(i?.86:1.04),u*(i?.86:1.04));ctx.rotate(.45*sin(a*2)+(bee?1.6:0));
    const flap=.16+.84*Math.abs(sin(t*(bee?25:dragon?21:8)+i));
    for(let s of [-1,1]){
      ctx.save();ctx.scale(flap*s,1);ctx.globalAlpha=(bee||dragon)?.83:1;
      for(let j=0;j<2;j++){
        const X=dragon?14:j?6:9,Y=j?4:-5;
        oval(X,Y,dragon?15:j?6:10,dragon?3:6,'#67352b',j?.36:-.57);
        oval(X,Y,dragon?14:j?5:9,dragon?2:5,bee?'white':hue,j?.36:-.57);
        oval(X+2,Y,2,1.8,'#fffada')
      }ctx.restore()
    }
    oval(0,0,bee?5:2,dragon?15:8,'#603e2b');oval(0,-7,3,3,'#472e26');
    if(bee)for(let k=-3;k<=3;k+=5)oval(0,k,4,1.5,hue);
    else for(let j of [-1,1])thread(0,-7,j*3,-12,j*5,-12,'#603529',1);
    ctx.restore()
  }
}
function birds(t){
  for(let i=0;i<4;i++){
    const x=(1.19-((t*.052+chapter*.14)%1)*1.5)*w+i*26*u,y=h*.23+sin(t*.72)*11*u+Math.abs(i-2)*14*u;
    const col=has('gulls')?'#fff9e6':'#56433b',flap=sin(t*5+i*1.6);
    for(let s of [-1,1])thread(x,y,x+s*4*u,y-7*u,x+s*13*u,y+flap*7*u,col,2*u)
  }
}
function drifting(t){
  const rain=has('rain'),snow=has('snow')||has('flakes')||has('crystals'),fall=has('autumn'),heart=has('hearts');
  const n=rain?93:snow?54:fall?10:17;
  for(let i=0;i<n;i++){
    let k=i+chapter*123,j=random(k+139);
    const a=(random(k+2)+t*(.7+j*.6)*(rain?.54:fall?.083:snow?.064:.055))%1;
    const x=(random(k)*1.16-.08)*w+u*(rain?-a*44:sin(k+t*.86)*32+sin(5*a)*51);
    const y=((heart?1-a:a)*1.14-.07)*h,r=(.53+j*.78)*u;
    if(rain){thread(x,y,x-2*u,y+8*u,x-4*u,y+17*u,'#f1ffffb3',1.55*u);continue}
    if(snow){
      oval(x,y,2.7*r,2.7*r,'#ffffffcd');
      if(j>.8||has('crystals')){
        const z=has('crystals')?10:5;
        for(let l=0;l<3;l++){
          const b=l*PI/3+t*.6,dx=r*z*cos(b),dy=r*z*sin(b);
          thread(x-dx,y-dy,x,y,x+dx,y+dy,'#fffefaec',1.4*r)
        }
      }continue
    }
    if(fall){
      const color=has('maple')?'#e04818':j<.5?'#ffcd3f':'#eb8623';
      if(has('maple'))for(let l=-1;l<=1;l++)leaf(x,y,t+j*12+l*.7,15*r,color,'#bb381f');
      else leaf(x,y,t*1.62+k,19*r,color,'#b7471c');continue
    }
    if(heart){
      ctx.save();ctx.translate(x,y);ctx.scale(r,r);ctx.beginPath();ctx.moveTo(0,7);ctx.bezierCurveTo(-17,-3,-5,-12,0,-6);ctx.bezierCurveTo(5,-12,17,-3,0,7);ctx.fillStyle='#ff8272';ctx.fill();ctx.restore();continue
    }
    if(has('pollen')){halo(x,y,9*r,.55);oval(x,y,r*2,r*2,'#fff4ad');continue}
    oval(x,y,r*5.8,r*(2+.98*sin(t*3+i)),has('cotton')?'#fff9df':'#ffb3bb',t+i);
    oval(x+r,y,r*4,r*1.68,'#fff3e1cc',t+i)
  }
}
function lights(t){
  const bugs=has('firefly');
  for(let i=0;i<(bugs?22:31);i++){
    const a=i+chapter*19,x=random(a)*w+(bugs?26*u*sin(t+a):0),y=(has('stars')?.44:1)*random(a+125)*h+(bugs?29*u*cos(t*.81+a):0),v=Math.pow(.5+.5*cos(t*(1.3+random(a+7))+i*3.4),3);
    if(v<.02)continue;
    ctx.globalAlpha=Math.min(1,v*1.8);halo(x,y,(bugs?25:19)*u,v*.88,has('ice')?'188,247,255':'255,213,89');
    if(bugs)oval(x,y,3*u,3*u,'#fffbc1');else star(x,y,(3+v*9)*u);
    ctx.globalAlpha=1
  }
  if(has('meteor')){
    const phase=(t+6.6)%8;
    if(phase<1.46){
      let x=w*(.78-phase*.45),y=h*(.01+.235*phase);
      let g=ctx.createLinearGradient(x,y,x+w*.16,y-h*.09);
      g.addColorStop(0,'#fffae7');g.addColorStop(1,'#ffedb000');
      ctx.globalAlpha=sin(phase/1.46*PI);thread(x,y,x+w*.078,y-h*.05,x+w*.16,y-h*.09,g,3*u);
      halo(x,y,24*u,.85);star(x,y,9*u);ctx.globalAlpha=1
    }
  }
}
function mist(t){
  const tea=has('tea'),point=({5:[.855,.38],29:[.686,.48],34:[.21,.19],45:[.203,.455],50:[.83,.08]})[chapter];
  const board=document.body.dataset.view==='play';
  const fx=board?Math.max(1,1.5*h/w):(w<h?1.78:1),fy=board?Math.max(1,w/h/1.5):1;
  let x=w*(.5+(point[0]-.5)*fx),y=h*(.5+(point[1]-.5)*fy);
  if(x<0||x>w){lights(t);return}
  for(let i=0;i<3;i++){
    const a=i*2.08;
    ctx.beginPath();
    for(let j=0;j<=22;j++){
      const d=j/22,X=x+u*((tea?6:17)*sin(8*d-t*2+a)*d+(tea?8:40)*d*d+10*(i-1)),Y=y-d*h*(tea?.16:.23);ctx.lineTo(X,Y)
    }
    const g=ctx.createLinearGradient(0,y,0,y-h*(tea?.16:.23));
    g.addColorStop(0,'#fff8e400');g.addColorStop(.28,'#fff6dd9c');g.addColorStop(1,'#ffffff00');
    ctx.strokeStyle=g;ctx.lineWidth=u*(tea?3:7);ctx.stroke()
  }
}
// Anchor the ripples on visible stretches of water, accounting for the mobile crop.
const banks={4:[.12,.60,.125,.11],9:[.90,.74,.08,.11],13:[.84,.49,.11,.08],
  17:[.73,.54,.11,.15],21:[.87,.53,.10,.10],31:[.86,.68,.095,.07],
  32:[.88,.39,.09,.055],41:[.13,.53,.10,.10],46:[.81,.72,.10,.09]};
function water(t){
  const area=banks[chapter];
  const board=document.body.dataset.view==='play',fx=board?Math.max(1,1.5*h/w):(w<h?1.78:1),fy=board?Math.max(1,w/h/1.5):1;
  for(let i=0;i<7;i++){
    const k=chapter*7+i,a=(t*.36+random(k))%1;
    const [cx,cy,dx,dy]=area||[i%2?.83:.17,.72,.13,.16];
    const x=w*(.5+(cx+(random(k)-.5)*2*dx-.5)*(area?fx:1));
    const y=h*(.5+(cy+(random(k+4)-.5)*2*dy-.5)*(area?fy:1));
    if(x<-45*u||x>w+45*u)continue;
    ctx.globalAlpha=sin(PI*a)*.85;ctx.strokeStyle='#fff9d8';ctx.lineWidth=1.5*u;
    ctx.beginPath();ctx.ellipse(x,y,(5+a*30)*u,(2+a*5)*u,0,0,TAU);ctx.stroke();ctx.globalAlpha=1;
    if(has('drip')&&a>.78)oval(x,y-(1-a)*.84*h,2*u,5*u,'#d7f8ff')
  }
}
function paint(ms){
  ctx.clearRect(0,0,w,h);ctx.lineCap='round';
  const t=(ms-epoch)/1000;
  if(has('cloud'))cloudBank(t);
  if(has('apples')||has('lantern')||has('sunny')||has('amber')||has('cherry')){
    const locations={2:[[.125,.14],[.25,.072],[.3,.24]],10:[[.17,.23],[.88,.5]],23:[[.22,.11],[.82,.33]],28:[[.09,.15],[.21,.2],[.7,.74]],32:[[.21,.15],[.8,.22]],46:[[.16,.42],[.83,.24]]};
    for(const [x,y] of locations[chapter]||[]){
      const glow=.15+.3*Math.pow(.5+.5*sin(t*1.78+x*39),2);
      halo(w*(.5+(x-.5)*(w<h?1.78:1)),h*y,52*u,glow)
    }
  }
  if(has('balloon')){
    const x=(-.10+1.20*((t*.012+.62)%1))*w,y=(.33-.19*((t*.012+.62)%1))*h+8*u*cos(.74*t);
    ctx.save();ctx.translate(x,y);ctx.rotate(.09*sin(t*1.22));ctx.scale(u,u);
    for(const sign of [-1,1])thread(sign*13,6,sign*8,15,sign*5,28,'#944522',1.5);
    for(let i=0;i<3;i++)oval(0,0,[20,14,6][i],23,['#be4e55','#ffdc91','#eb7963'][i]);
    ctx.setLineDash([2,3]);thread(-19,4,0,15,19,4,'#fff5cd',1.8);ctx.setLineDash([]);
    ctx.fillStyle='#96542d';ctx.fillRect(-6,27,12,8);ctx.fillStyle='#febb64';ctx.fillRect(-7,26,14,3);ctx.restore()
  }
  if(has('birds')||has('gulls'))birds(t);
  if(has('ripple')||has('drip'))water(t);
  if(has('tea')||has('smoke'))mist(t);
  greenery(t);
  if(features.some(k=>['blossom','cotton','petal','snow','crystals','autumn','flakes','rain','pollen','hearts','breeze'].includes(k)))drifting(t);
  if(has('firefly')||has('stars')||has('dew')||has('sparkle'))lights(t);
  if(has('bee')||has('butterfly')||has('dragonfly'))flight(t)
}
function frame(ms){
  busy=0;if(!running())return;
  if(ms-last>36){last=ms;paint(ms)}
  busy=requestAnimationFrame(frame)
}
function running(){
  return surface&&enabled&&!reduce.matches&&!document.hidden&&['map','play'].includes(document.body.dataset.view)&&!document.querySelector('#modal[open]')&&!document.querySelector('.holiday-window')?.open
}
function resume(){
  if(!surface)return;
  if(busy)cancelAnimationFrame(busy);busy=0;
  if(!enabled||reduce.matches){ctx.clearRect(0,0,w,h);return}
  if(!running())return;
  const box=surface.parentElement.getBoundingClientRect();
  if(!box.width||!box.height)return;
  if(w!==box.width||h!==box.height){
    w=box.width;h=box.height;u=Math.max(.68,Math.min(1.65,Math.min(w,h)/700));
    const dpr=Math.min(devicePixelRatio||1,2,1900/Math.max(w,h));
    surface.width=Math.ceil(w*dpr);surface.height=Math.ceil(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0)
  }
  busy=requestAnimationFrame(frame)
}
function show(index){
  if(!surface){
    surface=document.createElement('canvas');surface.setAttribute('aria-hidden','true');
    surface.style.cssText='display:block;width:100%;height:100%;pointer-events:none';
    const wrap=document.getElementById('weather');wrap.replaceChildren(surface);ctx=surface.getContext('2d');
    const observer=new MutationObserver(resume);
    observer.observe(document.body,{attributes:true,attributeFilter:['data-view']});
    observer.observe(document.getElementById('modal'),{attributes:true,attributeFilter:['open','hidden','class']});
    const holiday=document.querySelector('.holiday-window');
    if(holiday)observer.observe(holiday,{attributes:true,attributeFilter:['open']});
    new ResizeObserver(resume).observe(wrap);
    document.addEventListener('visibilitychange',resume);reduce.addEventListener?.('change',resume)
  }
  const wrap=document.getElementById('weather');
  const target=document.querySelector(document.body.dataset.view==='play'?'#playView':'#mapView .scenery');
  if(wrap.parentElement!==target)target.prepend(wrap);
  if(target.classList.contains('scenery'))target.querySelector('.fieldArt').after(wrap);
  chapter=index+1;features=themes[index].split(' ');epoch=performance.now();resume()
}
root.Landscape={show,get enabled(){return enabled},toggle(){enabled=!enabled;try{localStorage.setItem('loskut-motion',enabled?'on':'off')}catch{}resume()}}
})(globalThis);


;
// gifts/foley.js
/* One small, local bank of textile sounds. All gestures use the same volume bus. */
window.Foley=(()=>{
 'use strict';
 const gift=!!window.Parcel;
 const path=gift?'../studio-08.mp3':'studio-08.mp3';
 const slices=[[0,.22],[.295,.244],[.615,.26],[.95,.18],[1.205,.28],[1.561,.315]];
 let ctx,bus,buffer,noise,off=gift&&Parcel.muted(),cut=0;
 const levels=()=>gift?Parcel.levels():{music:1,touch:1};
 const last=new Map();
 function unlock(){
   if(document.hidden||off||!gift)return;
   try{
     if(!ctx){
       ctx=new (window.AudioContext||window.webkitAudioContext)();
       bus=ctx.createGain();bus.gain.value=levels().touch*.82;bus.connect(ctx.destination);
       load(ctx)
     }
     if(ctx.state==='suspended')ctx.resume().catch(()=>{})
   }catch{}
 }
 function load(c){
   if(!gift)ctx=c;
   noise=c.createBuffer(1,Math.floor(c.sampleRate*.35),c.sampleRate);
   const v=noise.getChannelData(0);for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1;
   fetch(path).then(r=>r.arrayBuffer()).then(a=>c.decodeAudioData(a)).then(b=>buffer=b).catch(()=>{})
 }
 function tone(hz,vol,len,drift,delay=0){
   const t=ctx.currentTime+delay,v=ctx.createGain(),o=ctx.createOscillator();
   o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(hz*drift,t+len);
   v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(vol,t+.005);
   v.gain.exponentialRampToValueAtTime(.0001,t+len);
   o.connect(v).connect(bus);o.start(t);o.stop(t+len)
 }
 function rustle(freq,vol,len){
   if(!noise)return;
   const t=ctx.currentTime,v=ctx.createGain(),src=ctx.createBufferSource(),f=ctx.createBiquadFilter();
   src.buffer=noise;f.type='bandpass';f.frequency.value=freq;f.Q.value=.85;
   v.gain.setValueAtTime(.0001,t);v.gain.linearRampToValueAtTime(vol,t+.012);v.gain.exponentialRampToValueAtTime(.0001,t+len);
   src.connect(f).connect(v).connect(bus);src.start(t);src.stop(t+len)
 }
 function play(i,amp,pitch=1,output=bus){
   if(!buffer){if(gift)rustle(i===5?1200:3200,.29,.12);return}
   const [start,len]=slices[i],src=ctx.createBufferSource(),v=ctx.createGain();
   src.buffer=buffer;src.playbackRate.value=pitch;v.gain.value=amp;
   src.connect(v).connect(output);src.start(0,start,len)
 }
 function mute(value){
   off=value;if(!off)unlock();
   if(bus){bus.gain.cancelScheduledValues(ctx.currentTime);bus.gain.setTargetAtTime(off?0:levels().touch*.82,ctx.currentTime,.009)}
   if(!off)fx('tap')
 }
 function fx(type,amount=1){
   if(!gift||off||document.hidden)return;
   unlock();if(!ctx||!bus)return;
   const now=performance.now(),gap={cut:85,machine:85,pin:45,sew:62,tap:35,turn:40}[type]||0;
   if(now-(last.get(type)??-1000)<gap)return;last.set(type,now);
   const r=.93+Math.random()*.14;
   switch(type){
     case 'cut':play(cut++%2,.87,r*1.12);tone(3110,.029,.045,.66,.08);break;
     case 'pin':play(2,.76,r);tone(1680*r,.049,.097,1.05);break;
     case 'catch':play(3,.67,r);tone(2410*r,.054,.14,.95,.034);break;
     case 'machine':case 'sew':
       play(4,type==='sew'?.34:.27,r*1.72);
       tone(210*r,.113,.065,.37);tone(930*r,.054,.058,.7,.033);rustle(2100,.15,.08);break;
     case 'lay':case 'turn':case 'swap':
       play(5,type==='lay'?.72:.51,r*(type==='lay'?1:1.55));
       tone(370*r,.086,.102,.41,.068);break;
     case 'miss':tone(198,.11,.14,.52);rustle(705,.19,.09);break;
     case 'pop':tone(342+amount*70,.18,.18,2.1);tone(890+amount*55,.052,.11,.65,.028);break;
     case 'drop':rustle(960,.13,.11);tone(304*r,.087,.07,.45);tone(412*r,.056,.07,.51,.035);break;
     case 'bonus':case 'burst':case 'win':
       if(type==='burst')rustle(520,.43,.27);
       (type==='win'?[392,494,587,784]:type==='bonus'?[659,988]:[512,324]).forEach((h,j)=>{
         tone(h,.109,.56,1,j*.082);tone(h*2,.031,.24,.99,j*.082)
       });break;
     case 'thread':tone(890,.049,.19,.52);rustle(2140,.2,.13);break;
     default:tone(586*r,.092,.084,.45);tone(1120*r,.046,.054,.58);rustle(1800,.13,.069)
   }
 }
 if(gift){
   document.addEventListener('pointerdown',unlock,true);document.addEventListener('keydown',unlock,true);
   document.addEventListener('click',e=>{
     const node=e.target.closest('button,a,summary,select');
     if(!node||node.matches('#mute,#sound,.stitchTile,.cut,.swatch'))return;
     fx(node.matches('.pick,.startHere,#back')?'lay':'tap')
   },true);
   document.addEventListener('visibilitychange',()=>{if(document.hidden)ctx?.suspend().catch(()=>{});else if(ctx)unlock()});
   window.addEventListener('pagehide',()=>ctx?.suspend().catch(()=>{}))
 }
 return {fx,mute,levels,load,play}
})();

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
  let inHoliday=false;
  function unlock(){
    if(inHoliday)return;
    if(!ctx&&!broken){
      try{
        const Audio=window.AudioContext||window.webkitAudioContext;
        ctx=new Audio();Foley.load(ctx);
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
    if(type==='pin'){
      Foley.play(3,.8,pitch,foley);note(2120*pitch,.077,.14,0,.91)
    }else if(type==='turn'){
      Foley.play(5,.39,1.4*pitch,foley);
      cloth(.245,.39,2140*pitch);cloth(.18,.22,720,.06);
      note(310*pitch,.14,.12,.143,.61);note(912*pitch,.04,.05,.145,.74)
    }else if(type==='thread'){
      note(659.25,.073,.27,.055,.65);note(987.77,.035,.28,.108,.45)
    }else if(type==='line'){
      [493.88,659.25,783.99].forEach((f,i)=>note(f,.093,.37,.09*i,.75));
      cloth(.25,.15,2170)
    }else if(type==='page'){
      cloth(.39,.34,2200);cloth(.31,.28,650,.09)
    }else if(type==='win'||type==='chapter'||type==='buy'){
      const tones=type==='win'?[392,493.88,587.33,783.99]:type==='chapter'?[293.66,392,493.88,587.33,783.99,987.77,1174.66]:[587.33,783.99,987.77];
      tones.forEach((f,i)=>{note(f,.144,1.25,i*.116);note(f*2,.036,.69,i*.116+.009)});
      cloth(.4,.21,3900)
    }else if(type==='friend'){
      note(523.25,.126,.52,0,1.06);note(659.25,.127,.7,.13,1.02)
    }else if(type==='sew'){
      Foley.play(4,.54,1.1,foley);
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
    const b=e.target.closest('button,a,summary,select,[role=button]');
    if(!b||b.id==='muteAll')return;
    fx(b.matches('.hasPin')?'pin':b.matches('.tile,.stitchTile')?'turn':b.matches('#sew')?'sew':b.matches('.nextPage,.prevPage,#shuffle,.tabs button,.memoryCard,#giftsGate,#cornerGate')?'page':b.id==='friend'?'friend':'click')
  },true);
  document.addEventListener('visibilitychange',()=>{
    if(!ctx)return;
    if(document.hidden)ctx.suspend().catch(()=>{});else unlock()
  });
  window.addEventListener('pagehide',()=>ctx?.suspend().catch(()=>{}));
  window.addEventListener('pageshow',()=>{if(ctx)unlock()});
  document.querySelector('#audio').onclick=settings;
  iconState();
  return {fx,area(n){chapter=n;sync()},levels:()=>({music:prefs.muted?0:prefs.music/52,touch:prefs.muted?0:prefs.touch/66}),quiet:()=>prefs.muted||!(prefs.music||prefs.touch),holiday(on){
    inHoliday=on;
    if(on)ctx?.suspend().catch(()=>{});else if(ctx)unlock()
  }}
})();

;
// boutique.js
'use strict';
window.Boutique=(()=>{
  const E=Extras,coin=()=>make('i','coin');
  const sections=[['Лоскутинке','pin'],['Домик','pal','decor'],['Ткани','print'],['Кайма','edge'],['Интерьер','wall']];
  const tips={
    wall:'Меняет всю комнату. К твоим одеялам, вещам и друзьям всегда можно вернуться.',
    pin:'Лоскутинка наденет украшение на ушко. Его видно на карте.',
    pal:'Поселится в домике у табурета. Можно выбрать одного друга.',
    decor:'Украсит уголок возле швейной машинки. В любой момент можно сменить.',
    print:'В мастерской рядом со льном появится новая ткань для ваших узоров.',
    edge:'У всех одеял в домике и на открытках появится такая кайма.'
  };
  const names={pin:'Надеть',pal:'Поселить',decor:'Поставить',print:'В мастерскую',edge:'Выбрать',wall:'Обставить'};
  const photo=o=>o.slot==='wall'?Needlework.surface(o.id):'shop-'+o.value+'.webp';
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
  function tryOn(o){
    const sample=make('div','shopTry');
    if(o.slot==='pin'){
      const model=make('div','earModel');
      model.append(Needlework.photo('friend0.webp'),Needlework.photo(photo(o),'earPin'));
      sample.append(model)
    }else if(o.slot==='print'){
      const swatch=Cloth.quilt(code[0]+o.value+code.slice(2),2,1,680,true);
      swatch.className='trySwatch';sample.append(swatch)
    }else sample.append(Needlework.roomPicture(saved,{...saved.wear,[o.slot]:o.id}));
    dialog('Примерка · '+o.label,sample,p('Примерка бесплатна. Выбранные вещи не изменятся.','note'),
      btn('К товару',()=>detail(o),'primary'),btn('Назад в лавку',()=>show(),'basic'))
  }
  function show(n=section){
    section=n;const tab=make('div','shopTabs'),gallery=make('div','items');
    sections.forEach(([name],i)=>{const b=btn(name,()=>show(i));press(b,i===n);tab.append(b)});
    gallery.classList.toggle('interiors',n===4);
    for(const o of E.catalogue.filter(it=>sections[n].includes(it.slot))){
      const owned=saved.owned.includes(o.id),active=saved.wear[o.slot]===o.id;
      const b=btn('',()=>detail(o),'product');
      const price=make('span','price',owned?(active?'✓ Выбрано':'Куплено'):String(o.cost));
      if(!owned)price.prepend(coin());
      if(active)b.classList.add('worn');
      if(saved.book.goal===o.id)b.append(make('i','wishlist','Коплю'));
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
      p('Дополнительно за ровный шов — 3, за каждый образец мастерской, собранный вручную, — 5, за заказ для домика — 15. Каждая награда начисляется один раз.','note'),
      p('Дуэт на выставке даёт 4 пуговки, полная серия — ещё 20. За дела дня можно получить до 31 пуговки. Каждый седьмой подарок приносит ещё 30.','note'),
      btn('Дела на сегодня',()=>Postbox.today(),'outlined'),
      btn('В лавку',()=>show(),'primary'))
  }
  function detail(o){
    section=sections.findIndex(a=>a.includes(o.slot));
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
    foot.append(btn('Примерить',()=>tryOn(o),'outlined'));
    if(!owned){
      const chosen=saved.book.goal===o.id;
      const wish=btn(chosen?'Снять цель':saved.book.goal?'Заменить цель':'Копить на карте',()=>{
        saved.book.goal=chosen?'':o.id;persist();
        if(!chosen){Route.map();notify('На карте видно, сколько осталось накопить.')}
        else detail(o)
      },'wishButton');
      foot.append(wish)
    }
    foot.append(btn('Назад в лавку',()=>show(),'basic'));
    panel.append(preview(o),foot);dialog(o.label,panel)
  }
  $('#shop').onclick=()=>show();
  window.addEventListener('albumready',refresh);
  refresh();
  return {show,refresh,credits,detail,preview}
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
// postbox.js
'use strict';
window.Postbox=(()=>{
  const T=Thread,N=Needlework,E=Extras,L=Post,J=Journey;
  const book=()=>saved.book;
  const chapters=()=>Math.min(J.titles.length,Math.floor(saved.won.length/6)+1);
  const unread=()=>J.titles.findIndex((_,i)=>T.ready(saved,i));
  const lead=()=>unread()>=0?unread():chapters()-1;
  const swatch=c=>book().swatches[c]||L.options(c)[0];
  const currency=n=>DailyGames.unit(n,'пуговка','пуговки','пуговок');
  function day(){
    if(T.refresh(book()))Host.writeLocal(saved);
    return book().day
  }
  function refresh(){
    day();
    const c=window.Route?.page()??lead(),pending=J.titles.filter((_,i)=>T.ready(saved,i)).length;
    const unseen=c<chapters()&&!book().seen.includes(c);
    $('#mailGate small').textContent=pending||'!';
    $('#mailGate small').hidden=!unseen&&!pending;
    $('#mailGate').setAttribute('aria-label','Письма и заказы'+(pending?', готово '+pending:''));
    $('#todayGate small').hidden=book().checked.includes(0);
    $('#todayGate').setAttribute('aria-label','Сегодня'+(!book().checked.includes(0)?', есть подарок':''));
    const o=E.item(book().goal),target=$('#wishGate');
    target.hidden=!o;
    if(o){
      const amount=E.balance(saved);
      target.replaceChildren(Boutique.preview(o),make('span','',amount>=o.cost?'Купить':Math.floor(100*amount/o.cost)+'%'));
      target.classList.toggle('ready',amount>=o.cost);
      target.setAttribute('aria-label','Коплю на «'+o.label+'» · '+amount+' из '+o.cost);
      target.onclick=()=>Boutique.detail(o)
    }
    const here=document.body.dataset.view;
    if(here==='room')applyHome();
    document.body.classList.toggle('quietThread',book().quiet);
  }
  function applyHome(){
    const room=$('.roomArt');
    room.style.backgroundImage='url("'+N.surface(saved.wear.wall)+'")';
    const layer=$('#homeMade');
    const key=JSON.stringify([book().home,saved.pillows.pin,saved.pillows.trims,saved.wear.wall]);
    if(layer.dataset.look!==key){
      layer.dataset.look=key;N.furniture(layer,book().home,i=>fitting(i));
      const gate=$('#chairGate'),pin=saved.pillows.pin;
      gate.hidden=!pin&&!book().home[0];
      gate.querySelector('canvas')?.remove();
      if(!gate.hidden)gate.prepend(pin?Pillows.picture(pin,112):N.sew(0,book().home[0].code,6,-1,1))
    }
    $('#dressGate small').hidden=unread()<0;
  }
  function tabs(index){
    const row=make('div','journalTabs');
    [['Заказы',()=>letter(lead())],['Сегодня',today],['Успехи',stats],['Выставка',()=>Exhibit.open()]].forEach(([name,fn],i)=>{
      const b=btn(name,fn);press(b,i===index);row.append(b)
    });
    return row
  }
  function card(name,title,description,action,extra=''){
    const el=btn('',action,'journalRow');
    const body=make('span','rowText');body.append(make('strong','',title),make('span','',description));
    el.append(N.art(name),body);
    if(extra)el.append(typeof extra==='string'?make('b','rowState',extra):extra);
    return el
  }
  function rewardIcon(amount){
    const el=Boutique.credits('+'+amount);el.setAttribute('aria-label','Награда · '+currency(amount));return el
  }
  function today(){
    const now=day(),b=book(),list=make('div','dayList');
    const claimed=b.checked.includes(0),last=b.visits[0];
    const stamps=make('div','calendarThread');
    const length=claimed?(last-1)%7+1:last%7;
    for(let i=0;i<7;i++){
      const tag=make('span',i<length?'stampDone':!claimed&&length===i?'stampNow':'');
      tag.append(i===6?N.art('gift'):make('b','',String(i+1)));
      if(i<length)tag.append(make('i','','✓'));
      stamps.append(tag)
    }
    const banner=make('div','calendarTop');
    banner.append(stamps,p('Каждый седьмой подарок приносит ещё 30 пуговок. Дни можно пропускать.','note'));
    const daily=T.dailyPattern(now);
    const descriptors=[
      [claimed?'Подарок получен':'Распаковать подарок',claimed?'Новый свёрток будет завтра.':'Внутри пуговки для лавки.',()=>claimGift(now)],
      ['Добрый стежок','Пройти уровень, дуэт или вручную собрать образец.',()=>Route.resume()],
      ['Лоскутные пары',b.pairs?'Продолжить поиски пар.':'Переворачивайте карточки и ищите двойников.',()=>DailyGames.pairs()],
      ['Точный крой',daily.name+' · '+(b.cut?'продолжить':b.practice?'тренировка':DailyGames.moves(daily.limit))+'.',()=>DailyGames.precision(!b.cut&&!!b.practice)]
    ];
    descriptors.forEach(([title,desc,act],i)=>{
      const done=b.checked.includes(i);
      const part=card(['gift','spool','pairs','hoop'][i],title,done&&i>0?'Выполнено. Можно сыграть снова.':desc,act,done?'✓':rewardIcon(T.credit(last,i)));
      if(i===0&&done){part.disabled=true;part.classList.add('paid')}
      if(i===0&&!done)part.classList.add('waiting');
      list.append(part)
      if(i===0){
        const year=saved.year;
        const note=year.count===365?'Все блоки сшиты!':year.last>=now?'Сегодняшний блок пришит.':'Один новый блок в день. Начните со звезды.';
        list.append(card('star','Одеяло года',note,YearQuilt.daily,year.count+' / 365'))
      }
    });
    dialog('Сегодня, '+T.localDay(now),tabs(1),banner,list)
  }
  function claimGift(date){
    if(date!==day()||book().checked.includes(0)){today();return}
    const coins=T.mark(book(),0);if(!coins){today();return}
    persist();AtelierSound.fx('buy');N.haptic(18);
    const prize=make('div','parcel');prize.append(N.art('gift'),rewardIcon(coins));
    dialog(coins>5?'Седьмой подарок!':'Подарок от Лоскутинки',prize,p('Теперь в кошельке '+currency(E.balance(saved))+'.'),
      btn('К делам на сегодня',today,'primary'),btn('Заглянуть в лавку',()=>Boutique.show(),'basic'));
    N.burst(prize)
  }
  function stats(){
    const box=make('div','progressStats'),b=book();
    const rows=[
      ['spool','Путь по карте',saved.won.length+' / '+J.total],
      ['prize','Ровный шов',b.fine.length+' / '+J.total],
      ['star','Загадки',saved.stars.length+' / '+J.titles.length],
      ['letter','Заказы',b.given.length+' / '+L.count],
      ['hoop','Мастерская',saved.done.length+' / '+Patterns.samples.length],
      ['gift','Дней с подарком',String(b.visits[0])]
    ];
    for(const [name,title,value] of rows){
      const cell=make('div');cell.append(N.art(name),make('strong','',value),make('span','',title));box.append(cell)
    }
    const missing=saved.won.find(i=>!b.fine.includes(i));
    const a=btn(missing!==undefined?'Улучшить уровень '+(missing+1):'На карту',()=>missing!==undefined?Route.play(missing):Route.map(),'primary');
    dialog('Книга мастера',tabs(2),box,p('Ровных швов подряд · '+b.chain+'    /    Рекорд · '+b.record,'recordText'),
      p('Соберите узор на карте за наименьшее число поворотов без подсказки, катушки и отмены хода. За первую такую сборку на каждом уровне получите ещё 3 пуговки.','note'),
      a,btn('Дуэты на выставке · '+b.duets.length+' / '+Duets.tasks.length,()=>Exhibit.open(),'outlined'),btn('Архив заказов',archive,'basic'))
  }
  function archive(){
    const list=make('div','archiveList'),n=chapters();
    const chaptersShown=Array.from({length:n},(_,i)=>i);
    chaptersShown.sort((a,b)=>+T.ready(saved,b)-+T.ready(saved,a)||b-a);
    for(const c of chaptersShown){
      const o=L.order(c),b=btn('',()=>letter(c),'archiveLine');
      const thumb=N.sew(o.slot,swatch(c),T.unit(saved,c)||6,-1,1);
      const text=make('span','rowText');text.append(make('strong','',o.name+' · '+(c+1)),make('span','',J.titles[c]));
      b.append(thumb,text,make('span','rowState',book().given.includes(c)?'✓':T.ready(saved,c)?'+15':T.unit(saved,c)+' / 6'));list.append(b)
    }
    dialog('Архив заказов',tabs(0),list)
  }
  function complete(c,design){
    const o=L.order(c),given=book().given.includes(c);
    if(!(given?T.furnish(saved,c,design):T.deliver(saved,c,design)))return;
    persist();N.haptic(25);AtelierSound.fx(given?'sew':'chapter');
    if(given){fitting(o.slot);return}
    const prize=make('div','parcel articlePrize');
    prize.append(N.sew(o.slot,design),rewardIcon(T.prizes.order));
    const another=unread()>=0;
    dialog(o.name+' · готово!',prize,p(o.reply),p(o.who,'note'),btn('Посмотреть в домике',()=>{Route.room(c);fitting(o.slot)},'primary'),
      btn(another?'Ещё готовые заказы':saved.won.length===J.total?'На карту':'К следующей главе',()=>another?letter(lead()):Route.map(),'basic'));
    N.burst(prize)
  }
  function levelStrip(c,select){
    const steps=make('div','levelStrip'),q=T.unit(saved,c);
    L.parts(c).forEach(({id,code},i)=>{
      const state=i<q?'Пришито':i===q&&c<chapters()?'Следующий блок':'Впереди';
      const cell=btn('',()=>select(i),i<q?'stitched':i===q&&c<chapters()?'upNext':'');
      cell.setAttribute('aria-label','Уровень '+(id+1)+'. '+state+'. Показать на изделии');
      cell.append(Cloth.quilt(code,1,0,126),make('strong','',String(id+1)));
      steps.append(cell)
    });
    return steps
  }
  function inspect(c,design,i,back){
    const q=T.unit(saved,c),o=L.order(c),parts=L.parts(c);
    const stage=make('div','inspectOrder'),piece=make('div','detailBlock'),holder=make('div','finishedPreview');
    const status=p('','note'),actions=make('div','detailActions');
    status.setAttribute('aria-live','polite');
    const steps=levelStrip(c,select);
    function select(k){
      const {id,code}=parts[k];
      [...steps.children].forEach((el,j)=>press(el,j===k));
      piece.replaceChildren(Cloth.quilt(code,1,0,420),make('span','','Уровень '+(id+1)));
      holder.replaceChildren(N.sew(o.slot,design,6,k));
      status.textContent=Patterns.palettes[code[0]][0]+' · '+Patterns.fabrics[code[1]]+' · '+(k<q?'Уже пришито':k===q&&c<chapters()?'Следующий блок':'Впереди');
      actions.replaceChildren();
      if(c>=chapters())actions.append(p('Заказ откроется на уровне '+(c*6+1)+'.','note'));
      else if(k<q)actions.append(btn('Взять блок в мастерскую',()=>Worktable.copy(code),'primary'));
      else if(k===q)actions.append(btn('Играть · '+(id+1),()=>Route.play(id),'primary'));
      else actions.append(p('Сначала пройдите уровень '+(c*6+q+1)+'.','note'));
      actions.append(btn('К письму',back,'basic'))
    }
    select(i);stage.append(piece,holder);
    dialog('Образец · '+o.name,stage,steps,status,actions)
  }
  function stitched(c,i){
    const o=L.order(c),q=T.unit(saved,c);
    const view=btn('',()=>letter(c),'wonItem');view.setAttribute('aria-label','К заказу · '+o.name);
    view.append(N.sew(o.slot,swatch(c),q,i));return view
  }
  function letter(c,choice=null,preview=false){
    if(!Number.isInteger(c)||c<0||c>=L.count)c=lead();
    const locked=c>=chapters();
    if(locked&&!preview)return letter(lead());
    const o=L.order(c),b=book(),given=b.given.includes(c),q=T.unit(saved,c);
    if(!locked&&!b.seen.includes(c)){b.seen.push(c);persist()}
    const available=L.options(c);
    let design=L.isOrder(c,choice)?choice:swatch(c);
    const page=make('div','storyLetter'),front=make('div','letterText'),aside=make('div','letterAside');
    const seal=N.photo(o.pic,'authorPortrait',o.who),from=make('div','fromLine');
    const heading=make('div','rowText');heading.append(make('strong','',o.who),make('span','','Глава '+(c+1)+' · '+J.titles[c]));
    from.append(seal,heading);front.append(from,p(given?o.reply:o.text,'handLine'));
    const show=i=>inspect(c,design,i,()=>letter(c,design,preview));
    const steps=levelStrip(c,show);
    front.append(steps,p('Пришито '+q+' из 6 · Нажмите на блок','note'));
    const sketch=btn('',()=>show(Math.max(0,q-1)),'stitchSketch'),chips=make('div','colorways');
    sketch.setAttribute('aria-label','Рассмотреть все блоки на изделии');
    const caption=make('strong','choiceCaption');
    const draw=()=>{
      sketch.replaceChildren(N.sew(o.slot,design,q||6));
      const badge=make('span','enlargeOrder',q===0?'Образец':'');
      icon(badge,'full');sketch.append(badge)
    };
    const choose=v=>{
      design=v;draw();
      [...chips.children].forEach((el,i)=>press(el,v===available[i]));
      caption.textContent='Кайма · '+Patterns.palettes[v[0]][0];
    };
    available.forEach(v=>{
      const pick=btn('',()=>{choose(v);if(!locked&&!given&&T.choose(saved,c,v))persist()});pick.setAttribute('aria-label','Кайма · '+Patterns.palettes[v[0]][0]+' · '+Patterns.fabrics[v[1]]);
      pick.append(Cloth.swatch(+v[0],+v[1],'swatch'));chips.append(pick)
    });
    choose(design);aside.append(sketch,caption,chips);
    page.append(front,aside);
    const footer=make('div','letterActions');
    if(locked){
      footer.append(btn('На карту',()=>Route.map(),'primary'),
        p('Можно посмотреть сейчас. Заказ откроется на уровне '+(6*c+1)+'.','note'))
    }else if(q===6){
      const apply=btn(given?'Поместить в домике':'Закончить заказ',()=>complete(c,design),'primary');
      if(!given)apply.append(rewardIcon(T.prizes.order));
      footer.append(apply,btn('Примерить в домике',()=>fitting(o.slot,{c,code:design},()=>letter(c,design)),'outlined'))
    }else{
      footer.append(btn('Играть · '+(saved.won.length+1),()=>Route.play(saved.won.length),'primary'),
        btn('Готовый образец',()=>show(q),'outlined'))
    }
    dialog(o.name+' · '+J.titles[c],tabs(0),page,footer,btn('Все письма',archive,'basic'))
  }
  function fitting(slot=0,preview=null,back=null){
    const b=book(),fitted=preview||b.home[slot],items=b.given.filter(c=>T.chapterSlot(c)===slot);
    let design=fitted?.code,index=fitted?.c;
    const root=make('div','fitPanel'),stage=make('div','lookStage'),tool=make('div','lookTools'),bar=make('div','fitTabs');
    const free=!preview;
    const returnBtn=back||(()=>{close();if(document.body.dataset.view!=='room')Route.room()});
    const before=btn('Было',()=>{original=!original;refreshPic()},'compareLook');
    let original=false;
    const view=()=>{
      const home=[...b.home];if(design)home[slot]={c:index,code:design};
      return N.roomPicture(saved,saved.wear,original?b.home:home,free?i=>fitting(i):null)
    };
    function refreshPic(){
      stage.replaceChildren(view());
      if(design&&(b.home[slot]?.code!==design||index!==b.home[slot]?.c)){
        before.textContent=original?'Стало':'Было';stage.append(before)
      }
    }
    if(free)T.articles.forEach((name,i)=>{
      const pick=btn(name,()=>fitting(i));press(pick,i===slot);
      if(!b.given.some(c=>T.chapterSlot(c)===i))pick.className='futureLook';
      bar.append(pick)
    });
    function controls(){
      tool.replaceChildren();
      if(index===undefined&&items.length){index=items.at(-1);design=swatch(index)}
      if(index===undefined){
        const ready=slot<chapters();
        tool.append(p('Эта вещь откроется за заказ главы «'+J.titles[slot]+'».','note'),
          btn(ready?'Прочитать письмо':'К уровню '+(saved.won.length+1),()=>ready?letter(slot):Route.resume(),'primary'))
      }else{
        const sw=make('div','fitSwatches');
        const showSample=(v,i)=>{
          const b=btn('',()=>{
            design=v;original=false;
            for(const other of sw.children)press(other,other===b);
            refreshPic()
          });
          const stock=L.isOrder(index,v);
          b.append(stock?N.sew(slot,v,6,-1,1):Cloth.quilt(v,1,0,124));
          b.setAttribute('aria-label',(stock?'Блоки главы · Кайма ':saved.designs.includes(v)?'Из альбома · ':'Ваш рисунок · ')+Patterns.palettes[v[0]][0]+' '+(i+1));press(b,design===v);sw.append(b)
        };
        if(!preview?.fromStudio){
          if(items.length>1&&free){
            const menu=make('select');menu.setAttribute('aria-label','Выбрать заказ');
            for(const i of items)menu.add(new Option(J.titles[i],String(i),i===index,i===index));
            menu.onchange=()=>{index=+menu.value;design=swatch(index);original=false;controls();refreshPic()};tool.append(menu)
          }
          [...new Set([...L.options(index),...(b.given.includes(index)?saved.designs:[]),...(design?[design]:[])])].forEach(showSample);
          tool.append(sw)
          requestAnimationFrame(()=>{
            const selected=sw.querySelector('[aria-pressed=true]');
            if(selected&&sw.isConnected)sw.scrollLeft=selected.offsetLeft-(sw.clientWidth-selected.offsetWidth)/2
          })
        }
        const ok=btn(T.ready(saved,index)?'Закончить заказ':'Оставить',()=>{
          if(T.ready(saved,index)){complete(index,design);return}
          if(T.furnish(saved,index,design)){
            persist();AtelierSound.fx('sew');notify('В домике · '+T.articles[slot].toLowerCase());
            if(preview?.fromStudio)fitting(slot,null,back);else returnBtn()
          }
        },'primary');
        if(T.ready(saved,index))ok.append(rewardIcon(T.prizes.order));
        tool.append(ok);
        if(free&&b.home[slot]){
          tool.append(btn('Убрать',()=>{b.home[slot]=null;persist();returnBtn()},'outlined'))
        }
      }
      tool.append(btn('Назад',returnBtn,'basic'))
    }
    controls();refreshPic();
    root.append(stage);if(free)root.append(bar);root.append(tool);
    dialog(T.articles[slot]+' · '+N.shelves[slot].toLowerCase(),root)
  }
  function fromStudio(design,back){
    const b=book(),list=make('div','archiveList');
    T.articles.forEach((name,i)=>{
      const c=b.home[i]?.c??b.given.filter(j=>T.chapterSlot(j)===i).at(-1);
      const item=btn('',()=>fitting(i,{c,code:design,fromStudio:true},()=>fromStudio(design,back)),'archiveLine');
      item.disabled=c===undefined;
      item.append(N.sew(i,design),make('strong','',name),make('small','rowState',item.disabled?'Глава '+(i+1):'Примерить'));
      list.append(item)
    });
    dialog('Примерка узора',list,btn('К одеялу',back,'basic'))
  }
  $('#mailGate').onclick=()=>{
    const page=Route.page();
    letter(page,null,true)
  };
  $('#todayGate').onclick=today;
  // Adapt to multi-line chapter names and the user's text scaling.
  if(window.ResizeObserver)new ResizeObserver(([entry])=>{
    if(entry.contentRect.height>0)$('#mapView').style.setProperty('--bar-h',Math.ceil(entry.contentRect.height)+'px')
  }).observe($('.chapterBar'));
  $('#dressGate').onclick=()=>fitting(Math.max(0,book().home.findIndex(Boolean)));
  window.addEventListener('albumready',refresh);
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden){refresh();if(modal.open&&$('.dayList'))today()}
  });
  // Re-arm at device midnight rather than polling every animation frame.
  function midnight(){
    const d=new Date();d.setHours(24,0,0,300);
    setTimeout(()=>{refresh();if(modal.open&&$('.dayList'))today();midnight()},Math.max(1000,d-Date.now()))
  }
  midnight();
  return {day,refresh,applyHome,today,stats,archive,letter,stitched,fitting,fromStudio,rewardIcon,card,tabs,lead}
})();

;
// dailies.js
'use strict';
window.DailyGames=(()=>{
  const T=Thread,N=Needlework,P=Patterns,B=Postbox;
  const unit=(n,one,two,many)=>n+' '+(n%100>=11&&n%100<=14?many:n%10===1?one:n%10>=2&&n%10<=4?two:many);
  const moves=n=>unit(n,'ход','хода','ходов'),pairCount=n=>unit(n,'пара','пары','пар');
  let saveTimer;
  function checkpoint(){
    saved.t=Date.now();changes++;Host.writeLocal(saved);
    clearTimeout(saveTimer);
    saveTimer=setTimeout(()=>{saveTimer=null;Host.save(saved)},550)
  }
  window.addEventListener('pagehide',()=>{if(saveTimer){clearTimeout(saveTimer);saveTimer=null;Host.save(saved)}});
  function expired(d,b){
    if(d===B.day()&&b===saved.book)return false;
    B.today();notify('Уже новый день. Открыли свежие задания.');return true
  }
  function finish(title,note,index,replay,other){
    const prize=T.mark(saved.book,index);
    persist();AtelierSound.fx(prize?'chapter':'win');N.haptic(18);
    const hero=make('div','parcel');hero.append(N.art(index===2?'pairs':'hoop'));
    if(prize)hero.append(B.rewardIcon(prize));
    dialog(title,hero,p(note),p(prize?'Пуговки уже в кошельке.':'Сегодняшний приз за это задание уже получен.','note'),
      btn('К делам на сегодня',B.today,'primary'),other,btn('Сыграть ещё',replay,'basic'));
    N.burst(hero)
  }
  function pairs(){
    const d=B.day(),b=saved.book,table=make('div','memoryHome');
    const chosen=b.pairs?.size;
    const go=size=>{
      if(expired(d,b))return;
      if(size===chosen){memory();return}
      const begin=()=>{
        if(expired(d,b))return;
        b.round=(b.round+1)%99999;b.pairs={size,round:b.round,moves:0,found:[]};
        checkpoint();memory()
      };
      if(b.pairs?.moves){
        dialog('Сменить раскладку?',p('Начатая партия на '+pairCount(T.pairSizes[chosen])+' сменится новой. Рекорды останутся.'),
          btn('Начать заново',begin,'primary'),btn('Оставить текущую',memory,'basic'));
      }else begin()
    };
    for(let i=0;i<3;i++){
      const n=T.pairSizes[i];
      const label=chosen===i?'Продолжить · '+b.pairs.found.length+' из '+n:['Для разминки','За чашкой чая','Целая корзинка'][i];
      const item=btn('',()=>go(i),'deckChoice');
      const cover=make('span','memoryFan');
      T.deck(d,i).filter((v,j,a)=>j===a.indexOf(v)).slice(0,3).forEach(id=>cover.append(Cloth.quilt(P.sampleCode(id),1,0,168)));
      item.append(cover,make('strong','',pairCount(n)),make('span','',label),make('small','',b.records[i]?'Лучший результат · '+moves(b.records[i]):''));
      if(chosen===i)item.classList.add('waiting');
      table.append(item)
    }
    dialog('Лоскутные пары',p('Открывайте по две карточки и ищите одинаковые узоры. Спешить некуда.'),table,
      p(b.checked.includes(2)?'Сегодняшний приз уже получен. Можно улучшить рекорд.':'Любая раскладка приносит 8 пуговок один раз за день.','note'),
      btn('К делам на сегодня',B.today,'basic'))
  }
  function memory(){
    const d=B.day(),b=saved.book,round=b.pairs;
    if(!round){pairs();return}
    const {size}=round,values=T.deck(d,size,round.round),n=T.pairSizes[size];
    const game=make('div','pairGame'),grid=make('div','pairGrid'),stat=make('strong','miniStat'),live=p('Откройте две карточки.','miniLive');
    grid.dataset.size=size;live.setAttribute('role','status');
    let first=null,busy=false;
    const cards=[];
    const render=()=>{
      stat.textContent='Найдено '+round.found.length+' из '+n+'   ·   '+moves(round.moves);
      cards.forEach((card,i)=>{
        const id=values[i],ok=round.found.includes(id);
        card.classList.toggle('found',ok);card.classList.toggle('faceup',ok||first===i);
        card.setAttribute('aria-label','Карточка '+(i+1)+(ok||first===i?', '+P.samples[id][0]+(ok?', пара найдена':''):', открыть'));
        card.disabled=ok;
      })
    };
    const reveal=i=>{
      if(busy||first===i||round.found.includes(values[i])||expired(d,b))return;
      if(first===null){
        first=i;live.textContent='Ищите пару · '+P.samples[values[i]][0];render();return
      }
      round.moves++;
      const found=values[i]===values[first];
      if(found){
        round.found.push(values[i]);AtelierSound.fx('thread');N.haptic();
        live.textContent='Пара нашлась!';first=null;render();
        if(round.found.length===n){
          busy=true;const record=!b.records[size]||b.records[size]>round.moves;
          if(record)b.records[size]=round.moves;
          b.pairs=null;
          const again=btn('Другая раскладка',pairs,'outlined');
          finish(record?'Личный рекорд!':'Все пары на месте!',pairCount(n)+' за '+moves(round.moves)+'. Рекорд · '+moves(b.records[size])+'.',
            2,()=>{b.round=(b.round+1)%99999;b.pairs={size,round:b.round,moves:0,found:[]};checkpoint();memory()},again);
          return
        }
      }else{
        busy=true;render();cards[i].classList.add('faceup');
        cards[i].setAttribute('aria-label','Карточка '+(i+1)+', '+P.samples[values[i]][0]);
        live.textContent='Разные узоры. Запомните их места.';
        setTimeout(()=>{
          if(!grid.isConnected||!modal.open)return;
          first=null;busy=false;render();live.textContent='Выберите ещё две карточки.'
        },940)
      }
      checkpoint()
    };
    values.forEach((v,i)=>{
      const card=btn('',()=>reveal(i),'memoryCard');
      const front=make('span','memoryFront'),back=make('span','memoryBack');
      front.append(Cloth.quilt(P.sampleCode(v),1,0,208));back.append(N.art('star'));
      card.append(back,front);cards.push(card);grid.append(card)
    });
    render();game.append(stat,grid,live);
    dialog('Лоскутные пары',game,btn('Выбрать раскладку',pairs,'basic'))
  }
  function precision(casual=false){
    const d=B.day(),b=saved.book,task=T.dailyPattern(d),n=task.n;
    const key=casual?'practice':'cut';
    let v=b[key]?.v||task.mixed,num=b[key]?.moves||0,ended=false;
    const root=make('div','precisionGame'),field=make('div','cutBoard'),help=make('div','cutHelp');
    const count=make('strong','miniStat'),rule=p('Сначала поверните свободные детали. Нажмите на булавку, чтобы узнать, какой лоскут её держит.','cutNote');
    rule.setAttribute('role','status');field.style.setProperty('--across',n);
    const buttons=[],target=Cloth.quilt(task.code,1,0,410);
    const retry=()=>{if(expired(d,b))return;b.cut=null;checkpoint();precision()};
    const reset=btn('Сначала',()=>{if(expired(d,b))return;b[key]=null;checkpoint();precision(casual)},'outlined','restart');
    const switcher=btn(casual?'На точность':'Без лимита',()=>{if(!expired(d,b))precision(!casual)},'outlined');
    const sub=make('div','twoButtons');sub.append(reset,switcher);
    const paint=()=>{
      count.textContent=casual?'Ходов · '+num:'Осталось · '+moves(task.limit-num);
      buttons.forEach((el,i)=>{
        const pinned=T.pinSource(task,v,i)>=0,locked=P.anchor(v[i+2]);
        const pic=el.firstChild,angle=locked?0:P.angle(v[i+2]);
        const step=(angle-el.pos+4*1000)%P.family(v[i+2]).length;
        if(!locked)el.pos+=step===3?-1:step;
        pic.style.transform='rotate('+90*el.pos+'deg)';
        el.classList.toggle('hasPin',pinned);
        el.disabled=locked||ended;
        el.setAttribute('aria-label','Деталь '+(i+1)+(locked?', уже пришита':pinned?', булавка':v[i+2]===task.goal[i]?', совпадает':', повернуть'))
      })
    };
    function pressTile(i){
      if(ended||expired(d,b))return;
      buttons.forEach(el=>el.classList.remove('guideCut'));
      const pin=T.pinSource(task,v,i);
      if(pin>=0){
        buttons[pin].classList.add('guideCut');N.pulse(buttons[pin]);
        rule.textContent='Совместите выделенный лоскут с образцом. Тогда булавка снимется.';return
      }
      const next=T.cut(task,v,i);if(next===v)return;
      v=next;num++;
      const matched=v[i+2]===task.goal[i];
      if(matched){AtelierSound.fx(Object.values(task.pins).includes(i)?'pin':'thread');N.haptic()}
      rule.textContent=matched?(Object.values(task.pins).includes(i)?'Булавка снята!':'Стежок на месте.'):'Каждое нажатие поворачивает лоскут вправо.';
      ended=v===task.code||(!casual&&num>=task.limit);
      paint();
      b[key]=ended?null:{v,moves:num};
      if(ended&&v===task.code){
        const studio=btn('Открыть в мастерской',()=>Worktable.copy(task.code),'outlined');
        if(!casual)finish('Точный крой!',task.name+' · '+moves(num)+' без лишнего поворота.',3,retry,studio);
        else{checkpoint();AtelierSound.fx('win');dialog('Узор собран!',target,p('Тренировка · '+moves(num)+'. Приз можно получить в режиме «На точность».'),
          btn('На точность',()=>precision(),'primary'),studio,btn('К делам на сегодня',B.today,'basic'))}
        return
      }
      checkpoint();
      if(ended){
        const left=Array.from(task.goal,(ch,i)=>+(ch!==v[i+2])).reduce((r,x)=>x+r,0);
        const pic=make('div','cutComparison');
        pic.append(Cloth.quilt(v,1,0,330),target);
        dialog('Ходы закончились',pic,p('Осталось совместить '+unit(left,'лоскут','лоскута','лоскутов')+'. Можно попробовать ещё раз или потренироваться без лимита.'),
          btn('Попробовать ещё раз',retry,'primary'),btn('Дошить без награды',()=>{
            if(expired(d,b))return;
            b.practice={v,moves:num};checkpoint();precision(true)
          },'outlined'),btn('К делам на сегодня',B.today,'basic'))
      }
    }
    Array.from(v.slice(2),(ch,i)=>{
      const el=btn('',()=>pressTile(i),'tile cutTile'),pic=make('canvas');
      pic.width=pic.height=260;el.pos=P.anchor(ch)?0:P.angle(ch);
      pic.getContext('2d').drawImage(Cloth.piece(+v[0],+v[1],ch),0,0,260,260);
      el.append(pic);buttons.push(el);field.append(el)
    });
    paint();
    help.append(make('strong','',task.name),target,count,rule);root.append(field,help);
    dialog(casual?'Тренировка':'Точный крой',root,sub,btn('К делам на сегодня',B.today,'basic'))
  }
  return {pairs,precision,unit,moves}
})();

;
// exhibit.js
'use strict';
window.Exhibit=(()=>{
  const D=Duets,P=Patterns,B=Postbox,N=Needlework;
  const wins=()=>saved.book.duets;
  const active=()=>D.resume(saved.book);
  const piece=(t,w=205)=>Cloth.quilt(t.goal,1,0,w);
  const cardFront='keepsake.webp';
  const startOf=i=>D.per*i;
  const fieldLabel=t=>t.name+' · '+t.n+'×'+t.n;
  function gallery(current){
    const list=make('div','duetGallery'),painting=[];
    let selected;
    for(const set of D.sets){
      const count=D.done(wins(),set.i),first=startOf(set.i);
      const item=btn('',()=>open(set.i),'setChoice');
      const cloth=make('span','setThumb'),text=make('span','rowText');
      const canContinue=!!saved.book.duetDrafts[first+count]&&count<D.per;
      const state=count===D.per?'✓ Открытка':(canContinue?'В работе · ':'')+count+' из 5';
      text.append(make('strong','',set.title),make('span','',state));
      item.setAttribute('aria-label',set.title+' · '+state);
      if(set.i===current){item.setAttribute('aria-current','true');selected=item}
      cloth.style.borderColor=P.palettes[set.base][1];
      item.append(cloth,text);list.append(item);
      // Spread the previews over several frames on phones, rendering the
      // designs from the same five samples as the finished postcard.
      painting.push(()=>{
        const tiles=set.ids.map((_,k)=>piece(D.tasks[first+k],78));
        for(const k of D.order){
          const c=make('canvas');c.width=c.height=78;
          c.getContext('2d').drawImage(tiles[k],0,0);cloth.append(c)
        }
      })
    }
    dialog('Все одеяла выставки',p('Можно начать с любого одеяла. Черновики хранятся отдельно.','note'),list,btn('К серии',()=>open(current),'basic'));
    function renderPair(){
      if(!list.isConnected)return;
      painting.shift()?.();painting.shift()?.();
      if(painting.length)requestAnimationFrame(renderPair)
    }
    if(current>=4)painting.unshift(...painting.splice(current-current%2,2));
    renderPair();
    if(selected&&current>=4)selected.scrollIntoView({block:'nearest'})
  }
  function open(i=active()){
    if(!D.sets[i])i=0;
    const set=D.sets[i],q=D.done(wins(),i),first=startOf(i);
    const list=make('div','exhibitList'),stripe=make('div','exhibitTitle'),panel=make('div','exhibitMain');
    const left=make('div','exhibitArt'),quilt=make('div','quiltPreview'),right=make('div','exhibitAside');
    const label=btn('',()=>gallery(i),'setHeading');
    label.setAttribute('aria-label','Выбрать одеяло · '+set.title);
    label.append(make('small','','ОДЕЯЛО '+(i+1)+' ИЗ '+D.sets.length+' ▾'),make('strong','',set.title));
    for(const dir of [-1,1]){
      const arrow=btn('',()=>open((i+dir+D.sets.length)%D.sets.length),'disk',dir<0?'prev':'next');
      arrow.setAttribute('aria-label',dir<0?'Предыдущая серия':'Следующая серия');
      if(dir===1)stripe.append(label);
      stripe.append(arrow)
    }
    const look=btn('Посмотреть целиком',()=>{full=!full;draw()},'basic');
    let full=false;
    const draw=()=>{
      quilt.style.borderColor=P.palettes[set.base][1];quilt.replaceChildren();
      for(const k of D.order){
        const id=first+k,t=D.tasks[id],finished=wins().includes(id);
        const tile=make('span','exhibitPatch');
        if(finished||full)tile.append(piece(t,176));
        else{
          tile.textContent=String(k+1);
          if(k===q)tile.classList.add('nextPatch')
        }
        quilt.append(tile)
      }
      look.textContent=full?'Моя работа':'Посмотреть целиком';press(look,full)
    };
    draw();left.append(stripe,quilt);
    if(q<D.per)left.append(look);
    const intro=p('Один ход поворачивает сразу несколько деталей. Соберите пять узоров и подпишите свою открытку.','note');
    left.append(intro);
    for(let k=0;k<D.per;k++){
      const id=first+k,t=D.tasks[id],ready=D.eligible(wins(),id),won=wins().includes(id);
      const b=btn('',()=>play(id),'duetPick');
      const info=make('span','rowText');
      info.append(make('strong','',t.name),make('span','',t.n+'×'+t.n+' · '+D.rule[t.mode][0]));
      const status=make('i','duetMark');
      icon(status,won?'tick':ready?'play':'lock');
      b.setAttribute('aria-label','Дуэт '+(k+1)+' · '+fieldLabel(t)+(won?', готов':ready?', играть':', закрыт'));
      b.disabled=!ready;b.classList.toggle('finished',won);b.classList.toggle('available',k===q);
      b.append(piece(t,124),info,status);list.append(b)
    }
    const id=first+q;
    const action=q===D.per?btn('Подписать открытку',()=>postcard(i),'primary','heart'):
      btn((saved.book.duetDrafts[id]?'Продолжить':'Собрать дуэт')+' · '+(q+1),()=>play(id),'primary','play');
    const ribbon=make('div','duetProgress');
    ribbon.append(make('strong','','Собрано '+q+' из 5'),make('span','',q===D.per?'Серия готова':'За серию +20'));
    right.append(ribbon,list,action);panel.append(left,right);
    dialog('Выставка дуэтов',B.tabs(3),panel)
  }
  function play(id){
    if(!D.eligible(wins(),id))return;
    const t=D.tasks[id],draft=saved.book.duetDrafts;
    let v=draft[id]||t.start,assist=null,won=false;
    const history=[],root=make('div','twinGame'),field=make('div','cutBoard twinBoard');
    field.style.setProperty('--across',t.n);
    field.setAttribute('role','group');field.setAttribute('aria-label','Узор с парными деталями');
    const side=make('div','twinPanel'),sample=btn('',()=>{zoom=!zoom;sample.classList.toggle('larger',zoom);press(sample,zoom)},'duetSample');
    let zoom=false;sample.append(piece(t,420));sample.setAttribute('aria-label','Увеличить образец дуэта');
    const status=p('','note'),tip=p(D.rule[t.mode][1],'twinRule'),stats=make('strong','twinStats');
    status.setAttribute('role','status');
    const tools=make('div','duetTools');
    const back=btn('',()=>{if(history.length){v=history.pop();assist=null;sync()}},'','undo');back.setAttribute('aria-label','Отменить ход дуэта');
    const reset=btn('',()=>{if(v!==t.start){history.push(v);v=t.start;assist=null;sync()}},'','restart');reset.setAttribute('aria-label','Начать дуэт заново');
    const clue=btn('Подсказка',()=>{assist=D.hint(t,v);paint()},'','bulb');
    tools.append(back,clue,reset);
    const exit=btn('К выставке',()=>open(t.set),'basic');
    const title=make('strong','duetMethod',D.rule[t.mode][0]);side.append(sample,title,tip,stats,status,tools,exit);
    const cells=[];
    for(let i=0;i<t.goal.length-2;i++){
      const b=btn('',()=>turn(i),'tile'),c=make('canvas');
      const ch=t.goal[i+2];c.width=c.height=Math.ceil(980/t.n);
      c.getContext('2d').drawImage(Cloth.piece(+v[0],+v[1],ch),0,0,c.width,c.height);
      b.append(c);field.append(b);cells.push({b,c,pos:P.anchor(ch)?0:P.angle(v[i+2])})
    }
    const guide=()=>D.left(t,v)===1&&id===0?D.hint(t,v):null;
    function paint(){
      const left=D.left(t,v),show=assist||guide();
      cells.forEach(({b,c,pos},i)=>{
        const ch=v[i+2],locked=P.anchor(ch),right=ch===t.goal[i+2];
        if(!locked){
          const len=P.family(ch).length;
          const diff=(P.angle(ch)-pos%len+len)%len;
          cells[i].pos+=diff===3?-1:diff;c.style.transform='rotate('+90*cells[i].pos+'deg)'
        }
        const held=saved.book.pins&&right;
        b.disabled=won||locked||held;
        b.classList.toggle('tacked',!!held&&!locked);
        b.classList.toggle('linked',!!show?.includes(i)&&!won);
        b.setAttribute('aria-label','Лоскут дуэта '+(i+1)+', '+(locked?'уже пришит':right?'совпадает':'нужно повернуть'))
      });
      back.disabled=won||!history.length;reset.disabled=won||v===t.start;clue.disabled=won;
      stats.textContent=won?'Готово!':'Совпало групп · '+(t.groups.length-left)+' из '+t.groups.length;
      const n=assist?D.gap(t,v,assist):0;
      status.textContent=won?'Все детали на месте.':assist?'Нажмите на любой из отмеченных лоскутов '+n+(n===1?' раз.':' раза.'):
        guide()?'Нажмите на один из подсвеченных лоскутов.':'Сверяйтесь с образцом. Его можно увеличить.'
    }
    let timer;
    function sync(){
      saved.book.lastDuet=id;
      if(v===t.start)delete draft[id];else draft[id]=v;
      paint();saved.t=Date.now();changes++;Host.writeLocal(saved);
      clearTimeout(timer);timer=setTimeout(()=>Host.save(saved),560)
    }
    function turn(i){
      if(won)return;
      const w=D.next(t,v,i);if(w===v)return;
      history.push(v);if(history.length>150)history.shift();v=w;
      const group=t.groups.find(g=>g.includes(i));
      if(!assist?.includes(i)||v[i+2]===t.goal[i+2])assist=null;
      for(const k of group)N.pulse(cells[k].b);
      if(v!==t.goal){
        if(v[i+2]===t.goal[i+2]){N.haptic(14);AtelierSound.fx('thread')}
        sync();return
      }
      won=true;clearTimeout(timer);paint();
      const prize=D.finish(saved.book,id,v),today=Thread.mark(saved.book,1);
      persist();N.haptic(20);AtelierSound.fx(prize>D.prize?'chapter':'win');
      const done=D.done(wins(),t.set)===D.per;
      const show=()=>{
        if(!root.isConnected||!modal.open)return;
        const panel=make('div','parcel duetPrize');panel.append(piece(t,420));
        if(prize+today)panel.append(B.rewardIcon(prize+today));
        const count=D.done(wins(),t.set);
        const again=btn('К выставке',()=>open(t.set),'basic');
        const go=done?btn('Подписать открытку',()=>postcard(t.set),'primary','heart'):
          btn('Следующий дуэт',()=>play(startOf(t.set)+count),'primary');
        const caption=done?'Вся серия «'+D.sets[t.set].title+'» готова.':'Для одеяла «'+D.sets[t.set].title+'» собрано '+count+' из 5.';
        const parts=[prize?'Дуэт +4':'',prize>D.prize?'Серия +20':'',today?'Дело дня +6':''].filter(Boolean);
        dialog(done?'Одеяло собрано!':'Дуэт готов!',panel,p(caption),...(parts.length?[p(parts.join(' · '),'seamWin')]:[]),go,
          btn('Изменить узор в мастерской',()=>Worktable.copy(v),'outlined'),again);
        N.burst(panel)
      };
      setTimeout(show,N.reduced()?0:330)
    }
    paint();root.append(field,side);dialog(fieldLabel(t),root)
  }
  function postcard(i,signature=''){
    if(!D.sets[i]||D.done(wins(),i)!==D.per)return;
    const set=D.sets[i],art=make('div','result souvenir'),tools=make('div','cardTools');
    const paper=make('img'),label=make('label','signName','Ваша подпись'),input=make('input'),box=make('div','saveBox');
    const notes=p('Подпись необязательна. Она останется только на картинке.','note');
    input.type='text';input.autocomplete='off';input.placeholder='Например, «Маме с любовью»';input.maxLength=34;
    input.value=signature;
    label.append(input);
    let timer,revision=0;
    const pics=set.ids.map((_,k)=>piece(D.tasks[startOf(i)+k],526));
    const color=P.palettes[set.base][1];
    const plan=btn('Чертёж с размерами',()=>{
      const name=input.value;
      QuiltPlan.open({name:'Одеяло «'+set.title+'»',chapter:true,mode:0,color,
        patch:(x,y)=>pics[D.order[y%3*3+x%3]],info:()=>'Серия «'+set.title+'»  ·  5 узоров'},()=>postcard(i,name))
    },'outlined','blocks');
    tools.append(label,notes,box,plan,btn('К выставке',()=>open(i),'basic'));
    dialog('Открытка · '+set.title,art,tools);
    const background=new Promise(done=>{paper.onload=()=>done(true);paper.onerror=()=>done(false);paper.src=cardFront});
    function update(){
      clearTimeout(timer);const version=++revision;
      box.replaceChildren(p('Готовим открытку…','note'));
      timer=setTimeout(async()=>{
        const [loaded]=await Promise.all([background,document.fonts?.ready]);
        if(version!==revision||!art.isConnected)return;
        const pic=make('canvas'),img=make('img');
        pic.width=1600;pic.height=2000;
        const g=pic.getContext('2d');
        g.fillStyle='#ffedcd';g.fillRect(0,0,1600,2000);
        if(loaded)g.drawImage(paper,0,0,1600,2000);
        const tag=(text,x,y,w,font,fill)=>{
          g.fillStyle=fill;g.textAlign='center';g.textBaseline='middle';g.font=font;g.fillText(text,x,y,w)
        };
        tag(set.title,800,285,970,'700 82px Lora,serif','#59311f');
        g.save();g.shadowColor='#4923098c';g.shadowBlur=30;g.shadowOffsetY=16;g.fillStyle=color;g.fillRect(170,365,1260,1260);g.restore();
        g.strokeStyle='#ffecc5';g.lineWidth=3;g.setLineDash([12,10]);g.strokeRect(184,379,1232,1232);
        for(let j=0;j<9;j++){
          const x=200+j%3*400,y=395+Math.floor(j/3)*400;
          g.drawImage(pics[D.order[j]],x,y,400,400);g.strokeRect(x+4,y+4,392,392)
        }
        tag(input.value.trim()||'Лоскутное тепло',800,1720,940,'700 61px Lora,serif','#552618');
        tag('ВЫСТАВКА ЛОСКУТИНКИ   •   '+String(i+1).padStart(2,'0'),800,1808,780,'700 31px Nunito,sans-serif',color);
        img.alt=set.title+' · лоскутное одеяло';img.hidden=true;
        img.onload=()=>{pic.remove();img.hidden=false};
        art.replaceChildren(pic,img);QuiltPlan.exportImage(pic,img,box,'Loskutinka-Exhibit-'+(i+1),()=>version===revision)
      },input.value?230:0)
    }
    input.oninput=update;update();
  }
  return {open,play,postcard}
})();

;
// stitches.js
'use strict';
window.Stitches=(()=>{
  const T=Thread,N=Needlework;
  const goal=$('#seamGoal'),spool=$('#spoolButton');
  function options(back){
    const prefs=make('div','switchStack');
    const choices=[
      ['pins','Намётка','Зафиксировать верные детали на карте и в ручной сборке.'],
      ['quiet','Меньше эффектов','Убрать вспышки, подпрыгивания и россыпь лоскутков.'],
      ['vibe','Виброотклик',navigator.vibrate?'Короткий отклик при точном стежке.':'В этом браузере вибрация недоступна.']
    ];
    for(const [key,name,detail] of choices){
      const item=btn('',()=>{saved.book[key]=!saved.book[key];persist();press(item,saved.book[key]);
        if(key==='vibe')N.haptic(22);if(key==='pins'){window.Route?.repaint();if(document.body.dataset.view==='studio')render()}
      });
      const block=make('span','rowText');block.append(make('strong','',name),make('span','',detail));item.append(block,make('i','threadSwitch'));
      if(key==='vibe'&&!navigator.vibrate)item.disabled=true;press(item,saved.book[key]);prefs.append(item)
    }
    const anim=btn(Landscape.enabled?'Выключить движение фона':'Включить движение фона',()=>{
      Landscape.toggle();options(back);
      if(Landscape.enabled&&matchMedia('(prefers-reduced-motion: reduce)').matches)notify('На устройстве включено уменьшение движения.')
    },'outlined');
    dialog('Помощь при сборке',prefs,anim,btn('Назад',back,'basic'))
  }
  function explain(t,r){
    const par=T.duration(t),earned=saved.book.fine.includes(t.id);
    const need=T.turns(r.v,t.goal),possible=r.count+need===par&&!r.help;
    const mark=make('div','parcel');mark.append(N.art('prize'));
    dialog('Ровный шов',mark,p('Минимум для этого узора · '+DailyGames.moves(par)+'. Сделано · '+r.count+'.'),
      p(earned?'Награда за точность уже ваша.':possible?'Соберите без лишних поворотов, подсказок и отмен. Награда за первый ровный шов на уровне — 3 пуговки.':'Играйте дальше в своём темпе. За точностью можно вернуться, начав уровень заново.','note'),
      btn('К узору',close,'primary'),btn('Помощь при сборке',()=>options(()=>explain(t,r)),'basic'))
  }
  function display(t,r,finished,use){
    const par=T.duration(t),remaining=T.turns(r.v,t.goal),earned=saved.book.fine.includes(t.id);
    const possible=r.count+remaining===par&&!r.help;
    goal.hidden=!!t.bonus;
    goal.lastChild.textContent=earned?'✓ '+r.count:possible?r.count+' / '+par:DailyGames.moves(r.count);
    goal.setAttribute('aria-label','Ровный шов · ходов '+r.count+' · минимум '+par);
    goal.classList.toggle('earned',earned);goal.classList.toggle('spent',!earned&&!possible);
    goal.onclick=()=>explain(t,r);
    const can=T.charged(r),charge=Math.min(r.touched.length,3);
    const count=Array.from(t.goal,(c,i)=>t.start[i]===c?0:1).reduce((a,b)=>a+b,0);
    spool.hidden=count<=3;spool.disabled=finished;
    spool.lastChild.textContent=r.used?'Готово':can?'Прошить':charge+' / 3';
    spool.setAttribute('aria-label','Катушка · '+spool.lastChild.textContent);
    spool.classList.toggle('fullSpool',can);
    spool.onclick=()=>{
      const img=make('div','parcel');img.append(N.art('spool'));
      const note=r.used?'В этом узоре катушка уже помогла.':can?'Я могу дошить один ряд с самым большим числом несовпадений. Награда за уровень сохранится.':'Совместите три разных лоскута с образцом. Полная катушка поможет дошить целый ряд.';
      dialog('Катушка Лоскутинки',img,p(note),p('Катушка доступна один раз за попытку. С ней нельзя получить знак «Ровный шов».','note'),
        ...(can?[btn('Прошить ряд',()=>{close();use()},'primary')]:[]),btn('К узору',close,can?'basic':'primary'))
    }
  }
  function match(wrap,index,v,goal,n){
    const row=Math.floor(index/n),x=index%n;
    const all=[...Array(n).keys()];
    const isRow=all.every(k=>v[row*n+k]===goal[row*n+k]);
    const isCol=all.every(k=>v[k*n+x]===goal[k*n+x]);
    const line=(isRow||isCol)&&n>2;
    N.haptic(line?16:9);
    if(v!==goal)AtelierSound.fx(line?'line':'thread');
    if(N.reduced())return;
    const light=(i,delay=0)=>{
      const el=wrap.children[i];if(!el)return;
      const frame=make('i','freshSeam');frame.setAttribute('aria-hidden','true');el.append(frame);
      const flash=frame.animate([{opacity:0},{opacity:1,offset:.35},{opacity:0}],{duration:570,delay,fill:'both'});
      flash.onfinish=()=>frame.remove()
    };
    light(index);
    if(line)all.forEach(k=>{
      if(isRow&&k!==x)light(row*n+k,50*Math.abs(k-x));
      if(isCol&&k!==row)light(k*n+x,50*Math.abs(k-row))
    })
  }
  function slide(view,left,right){
    let start=null;
    view.addEventListener('pointerdown',e=>{
      start=e.isPrimary&&e.pointerType==='touch'&&!e.target.closest('button')?[e.clientX,e.clientY,e.timeStamp]:null
    },{passive:true});
    view.addEventListener('pointercancel',()=>start=null);
    view.addEventListener('pointerup',e=>{
      if(!start)return;
      const [x,y,t]=start;start=null;
      if(e.timeStamp-t>750||Math.abs(e.clientX-x)<70||Math.abs(e.clientX-x)<2*Math.abs(e.clientY-y))return;
      (e.clientX<x?right:left).click()
    },{passive:true})
  }
  return {options,display,match,slide}
})();

;
// upholstery.js
/* Fabric projection for finished covers and the armchair. All surfaces use
   the player's stitched canvas, including custom blocks and old commissions. */
window.Upholstery=(()=>{
'use strict';
const {canvas}=Patchwork;
const clamp=t=>Math.max(0,Math.min(1,t));
const sq=x=>x*x;
const relief=new Map();
function makeRelief(w){
  // Rounded stuffed centre, piping channel and pinches at the four corners.
  // Cache only small reusable meshes. The export can be 1440 pixels across.
  if(relief.has(w))return relief.get(w);
  const coords=new Int32Array(w*w),light=new Float32Array(w*w),alpha=new Uint8ClampedArray(w*w);
  for(let y=0,k=0;y<w;y++){
    const v=((y+.5)*2/w-1)/.965,b=Math.abs(v);
    for(let x=0;x<w;x++,k++){
      const u=((x+.5)*2/w-1)/.965,a=Math.abs(u);
      const ix=a+.031*(1-b*b)+.036*Math.sin(b*3.35)**2+.006*Math.sin(16*v+u);
      const iy=b+.046*(1-a*a)+.038*Math.sin(a*3.35)**2+.007*Math.cos(21*u-v);
      const s=ix-.805,t=iy-.805;
      const edge=.195-(Math.min(0,Math.max(s,t))+Math.sqrt(sq(Math.max(s,0))+sq(Math.max(t,0))));
      if(edge<0)continue;
      alpha[k]=255*clamp(edge*w*.47);
      const A=1-sq(clamp(ix)),B=1-sq(clamp(iy)),puff=Math.sqrt(A*B);
      const side=ix>iy,axis=side?v:u,sign=side?Math.sign(u):Math.sign(v);
      // Gather the fabric at the hem. Each seam has a different fold rhythm.
      const tension=clamp(1-edge/.39),phase=axis*(1+edge*.54)+sign*.129+edge*edge*.2;
      const ripple=Math.sin(38*phase+sign*3)+.58*Math.sin(71*phase-1.6)+.25*Math.sin(133*phase);
      const crease=sq(tension)*ripple*(.33+.67*sq(Math.cos(phase*9.3)));
      const uu=u*(1+.045*(1-b*b)-.20*puff)+.012*crease;
      const vv=v*(1+.045*(1-a*a)-.20*puff)+.011*crease;
      coords[k]=(Math.round(clamp(.5+.498*vv)*(w-1))*w+Math.round(clamp(.5+.498*uu)*(w-1)))*4;
      const du=.93*u*B/Math.max(.055,puff),dv=1.05*v*A/Math.max(.055,puff);
      const dot=(.89-.29*du-.49*dv)/Math.sqrt(1+du*du+dv*dv);
      let ambient=.48+dot*.69-.18*(1-puff)-.04*v+.24*crease;
      if(edge<.4){
        const corner=(a-b)*19+u*1.6+v;
        ambient+=.21*clamp((Math.min(a,b)-.56)*2.8)*Math.cos(corner)*Math.sin(2.4*corner);
        const rim=clamp(1-Math.abs(edge-.021)*41);
        ambient*=1-.30*clamp(1-Math.abs(edge-.065)*43);
        if(edge<.045)ambient=.43+.53*rim-.11*(u+v)+.09*crease
      }
      light[k]=Math.max(.30,ambient)
    }
  }
  const r={coords,light,alpha};
  if(w<=400){if(relief.size===3)relief.delete(relief.keys().next().value);relief.set(w,r)}
  return r
}
function cover(image,pair,size){
  const el=canvas(size),g=el.getContext('2d',{willReadFrequently:true});
  g.save();g.scale(size/1000,size/1000);g.imageSmoothingQuality='high';
  const base=Patterns.palettes[pair[0]][1];
  g.fillStyle=base;g.fillRect(0,0,1000,1000);
  g.drawImage(Cloth.material(+pair[0],+pair[1],'D'),22,22,956,956);
  const seam=(pad,r,ink,width,dashes=[])=>{
    g.beginPath();g.roundRect(pad,pad,1000-2*pad,1000-2*pad,r);
    g.strokeStyle=ink;g.setLineDash(dashes);g.lineWidth=width;g.stroke()
  };
  seam(13,57,'#fff2bb80',5);
  seam(39,44,'#4e2108a6',5,[9,8]);seam(38,44,'#fff3c9f5',3,[9,8]);
  seam(70,16,'#3d220fb5',25);seam(70,17,'#ffe5ae',17);
  seam(70,17,'#93633688',2,[5,6]);
  g.beginPath();g.roundRect(76,76,848,848,11);g.clip();
  g.drawImage(image,76,76,848,848);
  seam(75,12,'#62341888',9);seam(88,6,'#fffae5cd',2,[9,6]);
  g.restore();
  const raw=g.getImageData(0,0,size,size).data,frame=g.createImageData(size,size),dst=frame.data;
  const {coords,alpha,light}=makeRelief(size);
  for(let k=0;k<coords.length;k++){
    if(!alpha[k])continue;
    const q=coords[k],i=k*4,l=light[k];
    dst[i]=raw[q]*l+7;dst[i+1]=raw[q+1]*l+3;dst[i+2]=raw[q+2]*l;
    dst[i+3]=alpha[k]
  }
  g.putImageData(frame,0,0);
  return el
}
// The three illustrated rooms share these furniture landmarks (1536 × 1024).
// Keep the seat behind the foreground arm and use a separate hit area for the throw.
function crop(x,y,w,h){
  const cv=canvas(w*3);cv.height=h*3;cv.className='textile';cv.setAttribute('aria-hidden','true');
  const g=cv.getContext('2d');g.scale(3,3);g.translate(-x,-y);
  g.imageSmoothingQuality='high';
  return [cv,g]
}
function seat(pic,evening){
  const [cv,g]=crop(1232,460,304,254);
  g.beginPath();g.moveTo(1225,450);g.lineTo(1540,450);g.lineTo(1540,610);
  g.bezierCurveTo(1506,607,1491,596,1443,604);
  g.bezierCurveTo(1385,609,1363,621,1360,672);g.lineTo(1360,713);g.lineTo(1225,713);g.closePath();g.clip();
  g.save();
  g.translate(1351,666);g.scale(1,.13);
  const contact=g.createRadialGradient(0,0,6,0,0,105);
  contact.addColorStop(0,'#2c1002e0');contact.addColorStop(.63,'#32130784');contact.addColorStop(1,'#29170b00');
  g.fillStyle=contact;g.fillRect(-110,-110,220,220);g.restore();
  g.transform(1,.048,-.208,.939,1302,481);
  g.shadowColor='#210d06c9';g.shadowBlur=22;g.shadowOffsetX=14;g.shadowOffsetY=12;
  g.drawImage(pic,0,0,202,201);g.shadowColor='transparent';
  g.globalCompositeOperation='source-atop';
  const sun=g.createLinearGradient(64,7,149,186);
  sun.addColorStop(0,evening?'#ffbf6a42':'#ffce821f');
  sun.addColorStop(.62,'#94431509');
  sun.addColorStop(1,evening?'#27100880':'#341a0e61');
  g.fillStyle=sun;g.fillRect(-40,-40,300,300);
  return cv
}
function drape(pic,evening){
  // Cross section from the inside hem over the roll to the hanging fold.
  // Use arc length for the print so the motif wraps around the upholstered arm.
  const [cv,g]=crop(1320,560,216,248);
  const points=[[1358,682],[1359,666],[1362,655],[1367,644],[1375,634],[1386,627],[1398,624],[1410,625],[1421,631],[1430,641],[1437,652],[1442,666],[1446,681],[1449,697],[1451,714],[1453,730],[1455,746]];
  g.save();
  g.clip(new Path2D('M1321 560 H1540 V805 H1441 L1440 681 Q1432 625 1399 627 Q1375 628 1368 685 H1321Z'));
  const length=[0];
  for(let i=1;i<points.length;i++){
    const a=points[i-1],b=points[i];length.push(length[i-1]+Math.hypot(a[0]-b[0],a[1]-b[1]))
  }
  const total=length.at(-1),cloth=canvas(720);cloth.height=900;
  const c=cloth.getContext('2d');c.imageSmoothingQuality='high';
  c.drawImage(pic,0,0,720,900);
  const rolls=c.createLinearGradient(0,0,0,900);
  for(const [a,ink] of [[0,'#351303a3'],[.165,'#54250021'],[.27,'#fff7b542'],[.39,'#ffbf650f'],[.52,'#39160844'],[.89,'#29130a60'],[1,'#3117088c']])rolls.addColorStop(a,ink);
  c.fillStyle=rolls;c.fillRect(0,0,720,900);
  const lengths=c.createLinearGradient(0,0,720,0);
  for(const [a,ink] of [[0,'#42180078'],[.038,'#ffeeae4d'],[.16,'#10000000'],[.33,'#fdd59422'],[.54,'#2d12063a'],[.68,'#ffcf6724'],[.86,'#1d0b0959'],[1,'#2a0a1244']])lengths.addColorStop(a,ink);
  c.fillStyle=lengths;c.fillRect(0,0,720,900);
  if(evening){c.fillStyle='#bd4d141c';c.fillRect(0,0,720,900)}
  function at(s){
    const t=s*total;
    let j=1;while(j<length.length-1&&t>length[j])j++;
    const b=points[j],a=points[j-1],r=(t-length[j-1])/(length[j]-length[j-1]);
    return [a[0]+(b[0]-a[0])*r,a[1]+(b[1]-a[1])*r]
  }
  // Narrow, overlapping strips maintain a continuous surface at high zoom.
  const rows=520;
  for(let i=0;i<rows;i++){
    const v=i/rows,[x,y]=at(v),[u,z]=at((i+1)/rows);
    const dx=95+10*v,dy=-40+33*v*v;
    g.save();g.transform(dx/720,dy/720,(u-x)*rows/900,(z-y)*rows/900,x,y);
    g.drawImage(cloth,0,900*v,720,900/rows,0,0,720,2.1*900/rows);g.restore()
  }
  g.restore();
  const lip=new Path2D();for(const [x,y] of points)lip.lineTo(x,y);
  g.lineJoin='round';g.lineWidth=3.5;g.strokeStyle='#43250bb0';g.stroke(lip);
  g.lineWidth=1.35;g.strokeStyle='#ffe0a6';g.setLineDash([3.2,2.8]);g.stroke(lip);g.setLineDash([]);
  g.lineCap='round';
  for(let j=0;j<16;j++){
    const x=1457+5.35*j,y=746-.36*j,len=35+3*Math.sin(j*3.7);
    g.beginPath();g.moveTo(x,y-1);g.quadraticCurveTo(x-1,y+17,x+5+Math.cos(j)*3,y+len);
    g.strokeStyle='#6b4223';g.lineWidth=6;g.stroke();g.strokeStyle='#dca969';g.lineWidth=4.8;g.stroke();
    g.setLineDash([2.4,2]);g.strokeStyle='#ffe2a6';g.lineWidth=2.2;g.stroke();g.setLineDash([])
  }
  return cv
}
return {cover,seat,drape}
})();

;
// pillows.js
/* Cushions are independent of chapter orders. A finished design can be sewn
   again, recoloured, placed in the room or downloaded without earning coins twice. */
window.Pillows=(()=>{
'use strict';
const M=Patchwork,S=Sewing,patterns=M.patterns,state=()=>saved.pillows;
const graphic=Upholstery.cover;
const memo=new Map();
function picture(key,w=400){
  const [type,raw,pair]=key.split(':'),k=+raw;
  const id=key+'/'+w+(type==='old'?'/'+state().trims[k]:'');
  let img=memo.get(id);
  if(!img){
    if(type==='old'){
      const selected=state().trims[k];
      const code=Post.isOrder(k,selected)?selected:Post.options(k)[0];
      const stitched=Needlework.sew(5,code,6,-1,w>420?3:1);
      const face=M.canvas(w),ctx=face.getContext('2d');
      ctx.drawImage(stitched,stitched.width*.096,stitched.height*.14,stitched.width*.808,stitched.height*.72,0,0,w,w);
      img=graphic(face,code,w)
    }else if(type==='my')img=graphic(Cloth.quilt(raw,1,0,w),raw,w);
    else img=graphic(M.art(M.byId[k],Math.ceil(w*.83),pair),pair,w);
    if(w<=480){if(memo.size>28)memo.delete(memo.keys().next().value);memo.set(id,img)}
  }
  const cv=M.canvas(img.width);cv.height=img.height;cv.getContext('2d').drawImage(img,0,0);
  cv.className='textile';return cv
}
function nameOf(key){
  const [kind,i]=key.split(':');
  return kind==='old'?Journey.titles[i]:kind==='my'?'Мой узор':M.byId[i].name
}
function open(owned=false){
  const a=state(),list=M.catalog(a),complete=list.filter(v=>v.done).length,box=make('div','pillowBook');
  const pending=M.retired.filter(d=>a.drafts[d.id]&&!a.sewn[d.id]);
  const toggles=make('div','pillowTabs');
  const all=btn('Узоры · '+complete+' / '+patterns.length,()=>open()),mine=btn('Мои подушки · '+(Object.keys(a.sewn).length+a.old.length+a.custom.length+pending.length),()=>open(true));
  press(all,!owned);press(mine,owned);toggles.append(all,mine);
  const grid=make('div','pillowGrid');
  box.append(toggles);
  function card(key,label,flag,fn){
    const t=btn('',fn,'pillowItem');
    t.append(picture(key,230),make('span','',label));if(flag)t.append(make('small','',flag));
    grid.append(t)
  }
  if(!owned){
    for(const {design:d,done} of list){
      const pair=a.sewn[d.id],started=a.drafts[d.id],key='new:'+d.id+':'+(pair||d.pair);
      card(key,d.name,started?'Начато':done?'✓':'',()=>pair&&!started?show(key):play(d))
    }
  }else{
    const keys=[...a.custom.map(s=>'my:'+s),...Object.keys(a.sewn).map(i=>'new:'+i+':'+a.sewn[i]),...a.old.map(c=>'old:'+c)];
    for(const d of pending)card('new:'+d.id+':'+(a.sewn[d.id]||d.pair),d.name,'Начато',()=>play(d));
    if(!keys.length&&!pending.length){
      const target=patterns.find(d=>a.drafts[d.id])||patterns[0];
      const hero=btn('',()=>play(target),'pillowHero');
      const story=make('span','pillowLead');
      story.append(make('small','','Первая подушка'),make('strong','',target.name),make('span','',a.drafts[target.id]?'Продолжить  ›':'Начать  ›'));
      hero.append(picture('new:'+target.id+':'+target.pair,300),story);
      box.append(hero,p('Здесь будут ваши работы. Выберите готовый узор или возьмите блок из Мастерской.','note'))
    }
    for(const key of keys){
      card(key,nameOf(key),key===a.pin?'В домике':'',()=>show(key))
    }
  }
  const own=btn('Из моего блока в Мастерской',()=>custom(code),'outlined','blocks');
  box.append(own,grid);
  dialog('Подушки',box)
}
function play(d){
  const a=state(),board=make('div','pillowGame');
  dialog(d.name,board,btn('Все подушки',()=>open(),'basic'));
  S.mount(board,d,{
    initial:a.drafts[d.id],pair:a.sewn[d.id]||d.pair,
    change(v){
      if(v.some(Boolean))a.drafts[d.id]=v;
      else{
        delete a.drafts[d.id];a.sewn[d.id]=a.sewn[d.id]||d.pair;
        AtelierSound.fx('sew')
      }
      persist()
    },
    fx(kind){if(kind==='win'){AtelierSound.fx('win');Needlework.haptic(25)}},
    finish(){if(modal.open)show('new:'+d.id+':'+a.sewn[d.id],true)}
  })
}
function show(key,justSewn=false,preview=false){
  const a=state(),[kind,raw,pair]=key.split(':'),d=M.byId[+raw];
  const display=make('div','pillowResult'),photo=make('div','pillowPhoto'),panel=make('div','pillowActions');
  photo.append(picture(key,720));display.append(photo,panel);
  if(kind==='new'){
    const picker=make('div','pillowSwatches');
    Patterns.palettes.forEach(([label],i)=>{
      const next=i+pair[1],b=btn('',()=>{const v='new:'+raw+':'+next;
        if(a.pin?.startsWith('new:'+raw+':'))a.pin=v;
        a.sewn[raw]=next;persist();show(v)
      });
      b.setAttribute('aria-label',label);b.title=label;b.append(Cloth.swatch(i,+pair[1],'swatch'));press(b,+pair[0]===i);picker.append(b)
    });
    panel.append(p('Ткань · '+Patterns.palettes[pair[0]][0],'note'),picker)
  }
  if(preview){
    const saveIt=btn('Сшить подушку',()=>{
      if(!a.custom.includes(raw)){
        if(a.custom.length>=12){notify('В коллекции уже 12 своих подушек. Сначала уберите одну из коллекции.');return}
        a.custom.unshift(raw);persist()
      }
      AtelierSound.fx('sew');show(key,true)
    },'primary','pillow');
    panel.append(saveIt,btn('Изменить узор',()=>Worktable.copy(raw),'basic'))
  }else{
    const pin=btn(a.pin===key?'Убрать с кресла':'Положить в кресло',()=>{
      a.pin=a.pin===key?null:key;persist();place();
    },'primary','home');
    const dl=btn('Сохранить картинку',()=>{
      const save=S.download(picture(key,1440),'Loskutinka-cushion','Скачать PNG');
      dl.replaceWith(save);save.querySelector('a').click()
    },'outlined','download');
    panel.append(pin,dl);
    if(kind==='new')panel.append(btn(a.drafts[d.id]?'Продолжить сборку':'Собрать ещё раз',()=>play(d),'basic'));
    if(kind==='my')panel.append(btn('Убрать из коллекции',()=>{
      dialog('Убрать подушку?',p('Узор в Мастерской останется без изменений.'),btn('Оставить',()=>show(key),'primary'),btn('Убрать',()=>{
        a.custom=a.custom.filter(v=>v!==raw);if(a.pin===key)a.pin=null;persist();open(true)
      },'basic'))
    },'basic'))
  }
  panel.append(btn('Все подушки',()=>open(),'basic'));
  dialog((justSewn?'Готово! ':'')+nameOf(key),display);
  if(justSewn)Needlework.burst(photo)
}
function place(){
  const stage=make('div','pillowPlacement'),a=state();
  stage.append(Needlework.roomPicture(saved));
  const title=a.pin?'«'+nameOf(a.pin)+'» в кресле':'Кресло у окна';
  dialog(title,stage,btn(a.pin?'Сменить подушку':'Выбрать подушку',()=>open(!!a.pin),'primary','pillow'),
    btn('В домик',()=>{close();$('#toRoom').click()},'basic','home'))
}
$('#chairGate').onclick=place;
function custom(v){if(Patterns.valid(v))show('my:'+v,false,!state().custom.includes(v))}
$('#toPillows').onclick=()=>open();
return {open,picture,custom,place}
})();

;
// gifts/felt.js
/* Each ornament is a set of cut paths, printed fabric and a running stitch.
   The same pieces appear on the board, on the shelf and in the cottage. */
window.Felt=(()=>{
  'use strict';
  const swatches=['#bb2b43','#ec9b1b','#258264','#3378ad','#905199','#ffefcc','#76283c','#125746','#d8623a','#b37d55'];
  const blocks=new Map(),cloths=new Map();
  function cotton(t){
    if(cloths.has(t))return cloths.get(t);
    const el=document.createElement('canvas');el.width=el.height=90;
    const g=el.getContext('2d');g.fillStyle=swatches[t];g.fillRect(0,0,90,90);
    for(let i=0;i<90;i+=3){
      g.fillStyle='#fffbda1f';g.fillRect(0,i,90,1);g.fillStyle='#40110517';g.fillRect(i,0,1,90)
    }
    for(let y=0;y<90;y+=15)for(let x=0;x<90;x+=15){
      const a=x+(y%30?9:2),b=y+6;
      g.fillStyle='#fffcec5c';g.beginPath();g.arc(a,b,1.3,0,7);g.fill()
    }
    cloths.set(t,el);return el
  }
  function ornament(kind,sz=240){
    const key=kind+','+sz;
    if(blocks.has(key))return blocks.get(key);
    const el=document.createElement('canvas');el.width=el.height=sz;
    const g=el.getContext('2d');g.scale(sz/120,sz/120);
    g.lineJoin=g.lineCap='round';
    function cloth(color,path,hem=true){
      const p=typeof path==='string'?new Path2D(path):path;
      g.save();g.fillStyle=g.createPattern(cotton(color),'repeat');
      g.shadowColor='#49200089';g.shadowBlur=sz*.022;g.shadowOffsetY=sz*.022;g.fill(p);
      g.shadowColor='transparent';g.clip(p);g.strokeStyle='#4b190744';g.lineWidth=7;g.stroke(p);
      const h=g.createLinearGradient(0,7,30,116);h.addColorStop(0,'#fff6b342');h.addColorStop(.58,'#ffecbb00');h.addColorStop(1,'#43130836');
      g.fillStyle=h;g.fill(p);
      if(hem){g.setLineDash([2.4,4]);g.strokeStyle=color===5?'#976032ad':'#fff3cdd9';g.lineWidth=3.5;g.stroke(p)}
      g.restore()
    }
    function disk(x,y,r,c){const p=new Path2D();p.arc(x,y,r,0,7);cloth(c,p,false)}
    function star(x,y,r){const p=new Path2D();for(let i=0;i<10;i++){
      const a=i*Math.PI/5,k=i%2?r*.54:r;p.lineTo(x+k*Math.sin(a),y-k*Math.cos(a))
    }p.closePath();cloth(1,p)}
    function thread(path,c='#fff6d6',width=3){
      g.strokeStyle=c;g.lineWidth=width;g.stroke(new Path2D(path))
    }
    function ribbon(x,y,s){
      g.save();g.translate(x,y);g.scale(s,s);
      cloth(0,'M1 0L-25 23L-12 21L-9 30L3 5L13 28L15 17L25 20L5 0Z');
      cloth(0,'M0 0Q-35 -31 -29 -3Q-34 19 0 0Q34 19 29 -3Q35 -31 0 0Z');
      disk(0,0,7,6);g.restore()
    }
    function present(x,y,s,c){
      g.save();g.translate(x,y);g.scale(s,s);
      cloth(c,'M-27 3H27V50H-27Z');cloth(c,'M-31 2H31V15H-31Z');
      cloth(1,'M-6 2H6V50H-6Z',false);
      thread('M0 2C-35 -32 -28 6 0 2C33 -34 26 6 0 2','#ffcf69',5);
      disk(0,2,6,1);g.restore()
    }
    switch(kind){
      case 0:
        cloth(0,'M60 106C52 100 8 70 8 39C8 8 44 4 60 29C74 3 112 9 112 39C112 70 69 100 60 106Z');
        thread('M22 40Q22 23 38 24','#ffd3bf',5);break;
      case 1:star(60,61,55);thread('M51 47L60 30L66 43','#fff19d',4);break;
      case 2:
        cloth(9,'M51 76H69V109H51Z');cloth(7,'M60 34L8 94H112Z');cloth(2,'M60 19L16 70H104Z');cloth(2,'M60 6L23 47H97Z');
        disk(50,39,4,1);disk(73,57,4,0);disk(40,78,5,0);disk(82,83,4,1);break;
      case 3:
        cloth(3,'M33 87Q9 63 13 47Q19 35 32 48L42 57L37 33C30 5 80 -5 89 26L101 72L94 78L44 95Z');
        cloth(5,'M35 88L98 70L105 94L42 111Z');
        for(let i=0;i<3;i++){g.save();g.translate(65,46);g.rotate(i*Math.PI/3);thread('M0 -16V16M-5 -12L0 -7L5 -12M-5 12L0 7L5 12');g.restore()}break;
      case 4:
        disk(60,59,48,4);g.beginPath();g.arc(60,59,37,0,7);g.strokeStyle='#54114c70';g.lineWidth=5;g.stroke();
        for(const x of [49,71])for(const y of [48,70])disk(x,y,6,6);
        thread('M49 48L71 70M71 48L49 70','#ffefd7',5);break;
      case 'tree':
        cloth(9,'M52 78H68V111H52Z');
        for(let i=0;i<3;i++){
          const l=8+i*8,y=98-i*24;
          cloth(i%2?7:2,'M60 '+(y-53)+'L'+l+' '+y+'H'+(120-l)+'Z');
          cloth(i%2?2:7,'M60 '+(y-53)+'V'+y+'H'+(120-l)+'Z');
          thread('M'+(l+10)+' '+(y-8)+'Q59 '+(y+5)+' '+(116-l)+' '+(y-14),'#ffdf84',2);
          for(const j of [0,1,2])disk(60+(j-1)*(31-i*6),y-6-(j===1?-2:j*2),3.7,(i+j)%2?0:1)
        }
        star(60,15,14);break;
      case 'wreath':
        for(let i=0;i<16;i++){
          g.save();g.translate(60,57);g.rotate(i*Math.PI/8);
          cloth(i%2?7:2,'M-13 -50L7 -52L16 -37L0 -22L-7 -26L-2 -37Z');
          if(i%2===0){disk(-6,-41,4,0);disk(-1,-45,3,1)}
          g.restore()
        }
        ribbon(60,90,.98);break;
      case 'boxes':present(74,38,1.24,2);present(35,68,.89,0);present(92,75,.73,3);break;
      case 'box':present(60,32,1.6,0);break;
      case 'quilt':
        cloth(7,'M6 6H114V114H6Z');
        for(let i=0;i<9;i++){
          const x=12+i%3*32,y=12+Math.floor(i/3)*32;
          g.save();g.translate(x,y);cloth(5,'M0 0H32V32H0Z',false);
          cloth([0,2,3,4,1,4,3,2,0][i],'M5 5L16 10L27 5L22 16L27 27L16 22L5 27L10 16Z',false);g.restore()
        }break;
    }
    blocks.set(key,el);return el
  }
  const urls=new Map();
  function img(k,sz=240){
    const el=document.createElement('img');const key=k+','+sz;if(!urls.has(key))urls.set(key,ornament(k,sz).toDataURL());el.src=urls.get(key);el.alt='';el.draggable=false;return el
  }
  return {ornament,img,cotton}
})();

;
// gifts/design.js
window.StarQuilt=(()=>{
  'use strict';
  const ranges=[
    ['Рябина','10','41','26','40'],
    ['Морозное утро','51','00','36','50'],
    ['Медовый пряник','26','16','40','20']
  ];
  const motifs=[2,0,3],cache=new Map();
  function patch(which,palette,motif,size){
    const row=ranges[palette],pair=which===4?row[4]:row[[1,2,3,2,0,2,3,2,1][which]];
    const k=which===4?5:motifs[motif],key=[k,pair,size].join('.');
    if(!cache.has(key)){
      if(cache.size>40)cache.clear();
      cache.set(key,Patchwork.art(Patchwork.byId[k],size,pair))
    }
    return cache.get(key)
  }
  function top(palette,motif,w=900){
    const el=Patchwork.canvas(w),g=el.getContext('2d');g.scale(w/900,w/900);g.imageSmoothingQuality='high';
    g.drawImage(Cloth.material(+ranges[palette][4][0],0,'D'),0,0,900,900);
    g.strokeStyle='#ffeab4';g.lineWidth=2;g.setLineDash([6,5]);g.strokeRect(12,12,876,876);
    for(let i=0;i<9;i++){
      const left=30+i%3*284,y=30+Math.floor(i/3)*284;
      g.drawImage(patch(i,palette,motif,Math.ceil(w/3)),left,y,272,272);
      g.strokeStyle='#3d220f8c';g.strokeRect(left,y,272,272)
    }
    return el
  }
  return {patch,top,ranges,motifs}
})();

;
// gifts/seam.js
/* Quilting coordinates stay in cloth space, from needle plate to postcard. */
window.Seam=(()=>{
  'use strict';
  const forms=[
    {name:'Морская волна',cycles:3,curve:a=>60*Math.sin(a)+8*Math.sin(2*a)},
    {name:'Морозные узоры',cycles:3,curve:a=>50*Math.sin(a)+16*Math.sin(3*a)+5*Math.sin(7*a)},
    {name:'Хвойная лапка',cycles:4,curve:a=>48*Math.sin(a)-19*Math.sin(2*a)+9*Math.sin(4*a)}
  ];
  function path(style){
    const s=forms[style],len=s.cycles*160;
    const points=Array.from({length:len+1},(_,i)=>[450+s.curve(i*Math.PI/80),48+i*804/len]);
    return points
  }
  function seam(g,points,limit=points.length-1,depth=1){
    const end=Math.min(points.length-1,Math.floor(limit));
    if(end<1)return;
    const line=new Path2D();line.moveTo(...points[0]);for(let i=1;i<=end;i++)line.lineTo(...points[i]);
    g.save();g.lineJoin=g.lineCap='round';
    function pass(w,col,a,offset=0,dash=[]){
      g.save();g.globalAlpha*=depth*a;g.strokeStyle=col;g.lineWidth=w;g.setLineDash(dash);g.translate(offset*.7,offset);g.stroke(line);g.restore()
    }
    // A broad soft hollow, a lit lower lip, then cotton with a gap at each puncture.
    pass(31,'#361908',.026);pass(22,'#441e12',.045,-1);pass(13,'#260f08',.07,-1.7);
    pass(11,'#fff8df',.13,4);pass(6,'#fffae5',.19,3);
    pass(6.6,'#2c1409',.15,-.88);pass(3,'#29170e',.27);
    pass(1.42,'#e4be85',.87,0,[4.1,2.4]);pass(.63,'#fffad9',.89,-.34,[3.5,3]);
    g.restore()
  }
  function repeat(g,style){
    const points=path(style);
    g.save();g.beginPath();g.rect(27,27,846,846);g.clip();
    for(let j=-2;j<=2;j++){
      g.save();g.translate(450+j*160,0);g.scale(j%2?-1:1,1);g.translate(-450,0);
      seam(g,points);g.restore()
    }
    const edge=[[48,48],[852,48],[852,852],[48,852],[48,48]];
    seam(g,edge,4,.83);
    g.restore()
  }
  function finished(top,style){
    const out=Patchwork.canvas(1350),g=out.getContext('2d');g.scale(1.5,1.5);g.drawImage(top,0,0,900,900);
    repeat(g,style);return out
  }
  function overlay(style){
    const c=Patchwork.canvas(1350),g=c.getContext('2d');g.scale(1.5,1.5);repeat(g,style);
    c.className='stitchedLines';c.setAttribute('aria-hidden','true');return c
  }
  return {forms,path,seam,finished,overlay,repeat}
})();

;
// hearth.js
window.Hearth=(()=>{
  'use strict';
  const games=Parcels.ids,decor=['Лоскутная ёлочка','Подарки','Венок','Одеяло'],art=['tree','boxes','wreath','quilt'];
  const panel=make('dialog','holiday-window');panel.setAttribute('aria-label','Подарки Лоскутинки');
  document.body.append(panel);
  const gate=$('#giftsGate'),corner=$('#cornerGate');
  gate.prepend(Felt.img('box',204));
  let frame=null,timer,project=null;
  function stitch(chapter,trim){
    const ids=Array.from({length:Journey.per},(_,k)=>chapter*Journey.per+k);
    if(!ids.every(n=>saved.won.includes(n)))return;
    const top=Patchwork.sampler(chapter,(k,w)=>{
      const t=Journey.levels[ids[k]];
      return Cloth.quilt(''+t.palette+t.fabric+t.goal,1,0,w)
    },1350,trim);
    project={chapter,top,title:Journey.titles[chapter]};
    open('stitch')
  }
  function saveSeam(style,at,done){
    if(!project)return;
    const {chapter}=project;
    const stitching=state().stitching,sewn=done?style+1:stitching[chapter]?.sewn||0;
    stitching[chapter]={style,at,sewn};persist();
    if(done)Route.room(chapter)
  }
  function projectInfo(){
    if(!project)return null;
    return {...project,...state().stitching[project.chapter],saveSeam}
  }
  const owns=w=>!!frame&&w===frame.contentWindow;
  const state=()=>saved.parcels;
  const read=id=>state()[id];
  function save(id,v){
    if(!games.includes(id))return;
    state()[id]=Parcels.clean({[id]:v})[id];persist()
  }
  function silent(v){
    if(typeof v==='boolean'){state().off=v;persist()}
    return AtelierSound.quiet()||(state().off??false)
  }
  function earn(id){
    if(!games.includes(id))return;
    if(id==='quilt')state().kept={palette:read(id).palette,motif:read(id).motif};
    else if(state().badges[id])return;
    state().badges[id]=true;state().hidden[id]=false;persist();render()
  }
  function leave(){
    clearTimeout(timer);project=null;
    if(panel.open)panel.close();
    panel.replaceChildren();frame=null;AtelierSound.holiday(false);render()
  }
  function open(id='gifts'){
    if(id!=='stitch')project=null;
    if(id==='home'||id==='room'){
      leave();
      if(id==='room'){if(document.body.dataset.view!=='room')Route.room();showCorner()}
      return
    }
    if(!games.includes(id)&&id!=='gifts')return;
    close();AtelierSound.holiday(true);
    clearTimeout(timer);
    const loading=make('div','giftsLoad','Лоскутинка открывает коробку…');
    loading.append(btn('Назад',leave,'outlined'));
    const f=frame=make('iframe','holiday-frame');f.allow='autoplay; clipboard-write; web-share';
    f.title=({winter:'Ёлочная поляна',match:'Три в ряд',quilt:'Звёздное одеяло',stitch:'Золотая строчка'})[id]||'Мини-игры';
    f.onload=()=>{
      if(f!==frame)return;
      try{
        if(!f.contentWindow.Parcel||!f.contentWindow.Parcel.inside)throw Error();
        clearTimeout(timer);loading.remove();f.focus()
      }catch{unavailable()}
    };
    function unavailable(){
      if(f!==frame)return;
      loading.replaceChildren(p('Не удалось открыть игру. Проверьте соединение.'),btn('Повторить',()=>open(id),'primary'),btn('Назад',leave,'outlined'))
    }
    timer=setTimeout(unavailable,18000);
    f.src=id+'/index.html';
    panel.replaceChildren(f,loading);
    if(!panel.open)panel.showModal()
  }
  panel.oncancel=e=>{e.preventDefault();leave()};
  function scene(){
    const room=make('div','winterWall');
    room.setAttribute('role','img');
    const shown=games.filter(k=>state().badges[k]&&!state().hidden[k]);
    room.setAttribute('aria-label',shown.length?'Зимний уголок. '+shown.map(k=>decor[games.indexOf(k)]).join(', '):'Зимний уголок');
    for(const k of shown){
      const o=k==='quilt'?Seam.finished(StarQuilt.top(state().kept.palette,state().kept.motif,504),1):Felt.img(art[games.indexOf(k)],372);
      o.className='hearth-'+k;room.append(o)
    }
    if(!shown.includes('quilt')){
      const dog=make('img','cottageFriend');dog.src='demo/snow-maiden.webp';dog.alt='';room.append(dog)
    }
    return room
  }
  function render(){
    const on=games.filter(k=>state().badges[k]&&!state().hidden[k]);
    const artbox=make('div','cornerArt');
    for(const id of on){
      const o=id==='quilt'?Seam.finished(StarQuilt.top(state().kept.palette,state().kept.motif,180),1):Felt.img(art[games.indexOf(id)]);
      o.className='won-'+id;artbox.append(o)
    }
    if(!on.length)artbox.append(Felt.img('box'));
    corner.replaceChildren(artbox,make('span','','Праздник'));
    corner.dataset.active=String(on.length)
  }
  function showCorner(){
    const menu=make('div','cornerList');
    games.forEach((id,i)=>{
      const got=state().badges[id],hide=state().hidden[id];
      const row=btn('',()=>{
        if(!got){open(id);return}
        state().hidden[id]=!hide;persist();render();showCorner()
      },'cornerLine');
      row.append(Felt.img(art[i],120),make('strong','',decor[i]),make('span','',got?(hide?'Поставить':'Убрать'):'Сыграть ›'));
      if(got)row.setAttribute('aria-pressed',String(!hide));
      menu.append(row)
    });
    dialog('Зимний уголок',scene(),menu,btn('Все мини-игры и подарки',()=>open(),'primary'))
  }
  gate.onclick=()=>open();corner.onclick=showCorner;
  window.addEventListener('albumready',render);render();
  return {levels:AtelierSound.levels,stitch,projectInfo,open,owns,earn,read,save,silent,showCorner}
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
const E=Extras,T=Thread,N=Needlework;
function landscape(el,c){
  const asset=c?'scene-'+(c+1)+'.webp':areaPic(0);
  el.style.setProperty('--scene','url("'+asset+'")');
  el.classList.toggle('firstArea',c===0);
  Landscape.show(c);
  AtelierSound.area(c)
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
  dialog('Лоскутинка',img,p(story.textContent),
    p('Загляни в почту. Для каждого одеяла у меня есть письмо от друзей и маленький заказ для домика.','note'),
    btn('Прочитать письмо',()=>Postbox.letter(page),'primary'),btn('Мои успехи',Postbox.stats,'outlined'),btn('Заглянуть в лавку',()=>Boutique.show(0),'basic'))
};

const countIn=c=>saved.won.filter(i=>chapterOf(i)===c).length;
const titles=J.titles,here=()=>document.body.dataset.view;
let page=chapterOf(current()), roomPage=page, level, state, undos=[],redos=[], guided=null,finished=false;
let prizeTimer, lastWin=false, tempSave, run, award={}, showFirst;
const places=[[35.5,77,24.5,76],[47,62.2,46.6,64.7],[63.6,49.5,69.5,54.7],[51.8,38.6,40.5,46],[36.4,28.5,21.5,35.9],[48.5,17.6,67.6,20.5]];
// Horizontal centres of the sewn trail in each illustration, bottom to top.
const bends=[null,
  [40,48,62,56,43,51],[40,48,62,56,43,51],[40,48,61,55,43,51],[40,48,62,55,43,51],
  [49,59,63,54,43,52],[47,59,67,59,50,52],[43,54,62,54,42,50],[47,58,65,58,46,50],
  [44,56,62,56,44,48],[43,54,61,56,45,49],[46,58,64,57,45,52],[45,57,62,54,44,51],
  [46,58,63,55,45,50],[43,50,63,57,44,51],[42,50,63,56,42,49],[40,48,61,55,41,48],
  [43,50,63,58,44,50],[41,50,62,55,42,49],[42,49,61,56,42,48],[42,49,63,57,44,50],
  [41,48,62,57,42,48],[41,48,61,56,42,49],[52,62,61,49,42,54],[51,61,59,47,40,53],
  [51,59,57,44,38,51],[53,62,59,48,42,55],[53,62,60,47,42,54],[50,58,56,45,40,52],
  [49,62,60,47,43,57],[53,61,57,45,41,54],[53,61,57,45,42,55],[52,66,64,50,49,65],
  [51,68,69,57,55,71],[45,58,58,46,45,60],[50,63,63,50,47,63],[49,61,59,45,42,58],
  [45,59,61,50,47,61],[51,64,67,56,50,63],[53,68,72,62,57,70],[41,53,56,46,41,56],
  [50,61,62,46,42,58],[49,59,59,46,43,59],[49,59,59,45,43,60],[50,61,61,48,43,58],
  [47,58,59,46,42,57],[49,60,62,49,43,59],[51,61,59,46,43,59],[47,58,59,47,43,58],
  [49,59,58,46,44,60]
];
const trailHeights=[80,68,54,43,32,19];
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
  clearTimeout(prizeTimer);clearTimeout(showFirst);
  close();
  if(here()==='play'&&v!=='play')flush();
  if(v!=='studio'&&document.body.classList.contains('zoomActive'))window.dismissZoom();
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
  landscape($('#mapView'),page);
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
  const points=page===0?places:bends[page].map((x,i)=>{
    const y=trailHeights[i];
    // In portrait, the central portion of the map is magnified by 1.78.
    const a=Math.min(82,Math.max(i===5?54:16,50+(x-50)*1.78));
    return [i===5?Math.min(59,x):x,y,a,i===5?21:y]
  });
  points.forEach(([x,y,a,b],idx)=>{
    const i=base+idx,won=saved.won.includes(i),active=i===n;
    const mark=make('i',won?'earned':'');meter.append(mark);
    const el=btn('',()=>select(i),'token '+(active?'active':won?'cleared':'locked'));
    for(const [key,val] of Object.entries({x,y,a,b}))el.style.setProperty('--'+key,val+'%');
    const num=make('span',i>=99?'num long':'num',String(i+1));
    el.append(num);
    if(!active){const badge=make('span','badge');icon(badge,won?'tick':'lock');el.append(badge)}
    else{el.setAttribute('aria-current','step');el.append(make('i','pointer'))}
    el.setAttribute('aria-label','Уровень '+(i+1)+(active?', играть':won?', пройден':', закрыт'));
    if(saved.book.fine.includes(i)){
      el.classList.add('finest');el.setAttribute('aria-label',el.getAttribute('aria-label')+', ровный шов')
    }
    if(active&&saved.progress?.id===i)el.classList.add('inProgress');
    path.append(el)
  });
  const welcome=score===0?greetings[page]:stories[score];
  const unfinished=hereNow&&n>=0&&saved.progress?.id===n&&saved.progress.v!==J.levels[n].start;
  const left=unfinished?Array.from(saved.progress.v,(v,j)=>+(J.levels[n].goal[j]!==v)).reduce((a,b)=>a+b,0):0;
  $('#story').textContent=unfinished?'Я оставила твою работу на столе. Осталось '+DailyGames.unit(left,'лоскуток','лоскутка','лоскутков')+'!':
    T.ready(saved,page)?'Заказ готов! Загляни в письма и выбери кайму.':
    page===0&&!score?'Сошьём первое одеяло? Начни с яркой пуговицы на тропинке.':welcome;
  $('#go span').textContent=n<0?'Все одеяла':(hereNow?(unfinished?'Продолжить · ':'Играть · '):'К уровню ')+(n+1);
  $('#go').onclick=()=>n<0?room(page):hereNow?select(n):map(chapterOf(n));
  arrows(page,titles.length-1);Postbox.refresh()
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
  dialog(inRoom?'Мои одеяла':'Все главы',p('Пройдено уровней: '+saved.won.length+' из '+J.total,'note'),btn(inRoom?'Зимний уголок':'Ёлочная поляна · '+saved.parcels.winter.score+' из 6',()=>inRoom?Hearth.showCorner():Hearth.open('winter'),'outlined snowTrip'),list);
  if(sel>3)modal.scrollTop=list.children[sel].offsetTop-115
}
function select(i){
  if(!canPlay(i)){
    const msg=make('div','result lockedSample');msg.append(blockPic(J.levels[i],J.levels[i].goal,340));
    dialog('Уровень '+(i+1),msg,p('До открытия осталось пройти '+DailyGames.unit(i-current(),'уровень','уровня','уровней')+'.'),p(T.bands(J.levels[i])+' · '+J.levels[i].n+' × '+J.levels[i].n+' · награда '+E.newCoins(i)+' пуговок','note'),btn('Играть · '+(current()+1),()=>play(current()),'primary'),btn('Остаться на карте',close,'basic'));
    return
  }
  play(i)
}
function blockPic(t,v,width){
  return Cloth.quilt(''+t.palette+t.fabric+v,1,0,width)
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
  run=T.newRun(level,state,saved.book[bonus?'bonus':'main']);award={};
  landscape($('#playView'),playedPage());
  $('#playView').classList.toggle('mystery',bonus);
  undos=[];redos=[];guided=null;finished=false;lastWin=false;
  $('#which').textContent=bonus?'★ '+level.name:'Уровень '+(i+1);
  const wrap=$('#levelBoard');wrap.replaceChildren();wrap.style.setProperty('--n',level.n);

  for(let j=0;j<state.length;j++){
    const piece=btn('',()=>rotate(j),'tile');
    const pic=make('canvas');pic.width=pic.height=level.n>4?240:480;
    const b=Cloth.piece(level.palette,level.fabric,state[j]);
    pic.getContext('2d').drawImage(b,0,0,pic.width,pic.height);piece.append(pic);
    piece.pos=Patterns.anchor(state[j])?0:Patterns.angle(state[j]);pic.style.transform='rotate('+90*piece.pos+'deg)';wrap.append(piece)
  }
  $('#example').replaceChildren(samplePic(level,480));paint();
  if(!i&&!bonus&&!saved.won.length&&state===level.start&&!N.reduced()){
    showFirst=setTimeout(()=>{
      if(here()!=='play'||finished||run.count||modal.open)return;
      const h=J.hint(state,level);if(h)N.pulse(wrap.children[h.index])
    },2900)
  }
}
function paint(){
  let count=0;
  [...$('#levelBoard').children].forEach((el,j)=>{
    const fixed=Patterns.anchor(state[j]),cycle=Patterns.family(state[j]).length;
    let change=fixed?0:(Patterns.angle(state[j])-el.pos%cycle+cycle)%cycle;
    el.pos+=change===3?-1:change;
    el.firstChild.style.transform='rotate('+90*el.pos+'deg)';
    el.classList.toggle('marked',guided===j);
    const right=state[j]===level.goal[j];
    if(right)count++;
    const hidden=level.bonus&&!finished&&level.mask.includes(j);
    el.setAttribute('aria-label','Лоскут '+(j+1)+', '+(hidden?'скрытый фрагмент':fixed?'уже пришит':right?'совпадает':'нужно повернуть'));
    el.disabled=fixed||finished||!!(saved.book.pins&&right&&!hidden);
    el.classList.toggle('tacked',!!(saved.book.pins&&right&&!hidden&&!finished))
  });
  $('#correct').textContent='Совпало '+count+' из '+state.length;
  $('.bar i').style.width=(100*count/state.length)+'%';
  $('#goBack').disabled=finished||!undos.length;$('#goAhead').disabled=finished||!redos.length;
  $('#restart').disabled=finished;$('#clue').disabled=false;
  $('#clue').lastChild.textContent=finished?'Готово':'Подсказка';
  const remaining=state.length-count,turns=guided===null?0:Patterns.steps(state[guided],level.goal[guided]);
  $('#direction').textContent=finished?'Все лоскутки на месте!':guided!==null?'Нажмите на выделенный лоскуток '+(turns===1?'ещё раз.':turns+' раза.'):
    level.rule||(!saved.won.length?'Нажимайте на лоскутки, пока узор не совпадёт с образцом.':remaining===1?'Остался последний лоскуток!':T.bands(level)+' · '+DailyGames.unit(remaining,'лоскуток','лоскутка','лоскутков')+' до цели');
  Stitches.display(level,run,finished,stitchRow);
  if(finished&&level.bonus)$('#example').replaceChildren(blockPic(level,level.goal,480));
}
function flush(){
  if(tempSave){clearTimeout(tempSave);tempSave=null;persist()}
}
function saveMove(){
  if(level.bonus?saved.stars.includes(level.id):level.id!==next())return;
  saved.book[level.bonus?'bonus':'main']={...run,touched:[...run.touched]};
  saved[level.bonus?'mystery':'progress']={id:level.id,v:state};saved.t=Date.now();changes++;
  Host.writeLocal(saved);clearTimeout(tempSave);tempSave=setTimeout(flush,450)
}
window.addEventListener('pagehide',flush);
function record(){
  finished=J.solved(state,level);paint();
  if(!finished){saveMove();return}
  clearTimeout(tempSave);tempSave=null;
  lastWin=E.solve(saved,level,state);
  award=T.finish(saved,level,run,lastWin);
  paint();
  AtelierSound.fx(lastWin&&(level.bonus||level.id%6===5)?'chapter':'win');
  if(lastWin||award.perfect||award.day)persist();
  prizeTimer=setTimeout(()=>{if(here()==='play'&&!modal.open)reward()},420)
}
function stitchRow(){
  if(finished)return;
  const row=T.autoRow(level,run);if(!row)return;
  undos.push(state);redos=[];guided=null;state=run.v;
  AtelierSound.fx('sew');N.haptic(18);row.forEach(i=>N.pulse($('#levelBoard').children[i]));record()
}
function rotate(j){
  if(finished||Patterns.anchor(state[j]))return;
  undos.push(state);if(undos.length>180)undos.shift();redos=[];state=J.turn(state,j);
  T.track(level,run,state,j);
  if(state[j]===level.goal[j]&&(!level.bonus||!level.mask.includes(j)))Stitches.match($('#levelBoard'),j,state,level.goal,level.n);
  if(j!==guided||state[j]===level.goal[j])guided=null;
  record()
}
function move(a,b){if(finished||!a.length)return;b.push(state);state=a.pop();T.track(level,run,state,null);guided=null;record()}
$('#goBack').onclick=()=>move(undos,redos);$('#goAhead').onclick=()=>move(redos,undos);
$('#restart').onclick=()=>{
  if(state!==level.start)undos.push(state);state=level.start;run=T.newRun(level,state);redos=[];guided=null;record();notify('Узор возвращён в начало')
};
$('#clue').onclick=()=>{
  if(finished){reward();return}
  const h=J.hint(state,level);if(!h)return;
  run.help=true;guided=h.index;paint();saveMove();
  $('#direction').textContent='Нажмите на выделенный лоскуток '+h.turns+(h.turns===1?' раз.':' раза.')
};
$('#example').onclick=()=>{
  const ex=make('div','result');ex.append(finished?blockPic(level,level.goal,780):samplePic(level,780));
  dialog(level.bonus?'Образец':'Образец · '+Post.order(playedPage()).name,ex,...(level.bonus?[]:[p('Блок '+(level.id%6+1)+' из 6 · '+Journey.titles[playedPage()],'note')]),...(level.rule?[p(level.rule)]:[]),btn('Продолжить',close,'primary'))
};
function reward(){
  clearTimeout(prizeTimer);
  const c=playedPage(),qty=countIn(c),whole=qty===6,complete=saved.won.length===J.total;
  const iconFace=make('div','face');iconFace.style.backgroundPosition='50% 95%';
  const gift=make('div','prize');
  if(level.bonus)gift.append(iconFace,blockPic(level,level.goal,240));
  else gift.append(blockPic(level,level.goal,324),make('span','threadArrow','→'),Postbox.stitched(c,level.id%6));
  const income=(lastWin?E.newCoins(level.id,level.bonus):0)+(award.perfect?T.prizes.fine:0)+(award.day||0);
  if(income){
    const coins=Postbox.rewardIcon(income);coins.classList.add('gain');gift.append(coins)
  }
  if(award.perfect)gift.append(N.art('prize','goldenSeal'));
  const detail=[award.perfect?'Ровный шов +3':'',award.day?'Дело дня +'+award.day:'',award.chain>=2?'Подряд · '+award.chain:''].filter(Boolean).join('   ·   ');
  const ribbon=detail?[p(detail,'seamWin')]:[];
  if(income){N.burst(gift,whole?26:14);N.pulse($('#shop'))}
  const present=(title,message,...actions)=>{
    const text=make('div','prizeMessage'),tools=make('div','prizeTools');
    text.append(gift,...ribbon,message);tools.append(...actions);
    dialog(title,text,tools)
  };
  if(level.bonus){
    present(lastWin?'Звезда ваша!':'Узор разгадан!',p(lastWin?'На открытке «'+titles[c]+'» теперь будет золотая звезда.':'Вы уже получили звезду этой главы.'),
      btn('На карту',()=>map(c),'primary'),btn('Заглянуть в лавку',()=>Boutique.show(),'outlined'));
    return
  }
  const o=Post.order(c);
  const txt='Уровень '+(level.id+1)+' · '+o.name+' · '+qty+' из 6.'+
    (lastWin&&complete?' Все 50 одеял готовы!':lastWin&&whole?' Одеяло «'+titles[c]+'» тоже готово!':lastWin?'':' Этот блок уже на месте.');
  const jump=btn(whole?'В домик':'Следующий уровень',()=>whole?room(c):select(level.id+1),'primary');
  const secondary=btn(whole?'Сохранить открытку':'Посмотреть одеяло',()=>whole?openCard(c,trimColor()):room(c),'outlined');
  const actions=[jump,secondary];
  if(T.ready(saved,c)){
    jump.className='outlined';actions.unshift(btn('Закончить заказ · +15',()=>Postbox.letter(c),'primary'));
  }else if(!whole){
    actions[1]=btn('К заказу · '+o.name.toLowerCase(),()=>Postbox.letter(c),'outlined')
  }
  if(!whole||lastWin)actions.push(btn(lastWin&&(saved.won.length===1||whole)?'Заглянуть в лавку':'На карту',lastWin&&(saved.won.length===1||whole)?()=>Boutique.show():()=>map(c),'basic'));
  const surprise=[['match','Три в ряд'],null,['stitch','Золотая строчка'],['winter','Ёлочная поляна'],null,['quilt','Звёздное одеяло']][level.id%6];
  if(whole)actions.splice(1,0,btn('Простегать это одеяло',()=>{room(c);Hearth.stitch(c,trimColor())},'outlined snowTrip'));
  else if(surprise)actions.splice(1,0,btn('Мини-игра · '+surprise[1],()=>{map(c);Hearth.open(surprise[0])},'outlined snowTrip'));
  present(lastWin&&whole?'Все шесть блоков на месте!':lastWin?'Блок пришит!':'Узор собран!',p(txt),...actions)
}
const lastRoom=()=>Math.min(titles.length-1,chapterOf(current()));

const trims=['#b24835','#276858','#cd8e30'];
const trimColor=()=>E.item(saved.wear.edge)?.value||trims[saved.trim];
window.addEventListener('displayitem',()=>{if(here()==='room')drawRoom()});
function room(c=saved.pinned>=0?saved.pinned:chapterOf(current())){
  roomPage=Math.min(c,lastRoom());setView('room');drawRoom()
}
function drawRoom(){
  const i=roomPage,q=countIn(i);
  $('#roomTitle').textContent=(saved.stars.includes(i)?'★ ':'')+titles[i];
  const quilt=$('#hanging');quilt.replaceChildren();
  quilt.style.setProperty('--trim',trimColor());
  $('#card').hidden=q!==6;
  const used=new Set();
  Patchwork.grid(quilt,i,(k,span)=>{
    const id=i*size+k, t=J.levels[id], won=saved.won.includes(id);
    const patch=btn('',()=>select(id),'roomPatch'+(won?' stitched':''));
    if(won)patch.append(blockPic(t,t.goal,span*210));
    else if(!used.has(id))patch.textContent=String(id+1);
    else patch.classList.add('echo');
    used.add(id);
    patch.setAttribute('aria-label','Уровень '+(id+1)+(won?', собрать снова':', собрать лоскуток'));
    return patch
  })
  const stitched=saved.parcels.stitching[i]?.sewn;
  if(q===6&&stitched)quilt.append(Seam.overlay(stitched-1));
  const sew=$('#seamChapter');
  sew.hidden=q!==6;
  sew.textContent=stitched?'Стёжка ✓':'Стёжка';
  sew.onclick=()=>Hearth.stitch(i,trimColor());
  const action=$('#roomAction');
  const pinned=saved.pinned===i;
  $('#roomNote').textContent=Patchwork.plan(i).title+' · '+(q<6?q+' из 6':pinned?'В домике':'Одеяло готово');
  action.textContent=q<6?'Играть · '+(current()+1):pinned?(next()<0?'На карту':'Дальше · '+(current()+1)):'Повесить в домике';
  action.onclick=()=>{
    if(q<6)select(current());else if(pinned)map();
    else{saved.pinned=i;persist('Одеяло выбрано для домика');drawRoom()}
  };
  arrows(i,lastRoom());Postbox.applyHome()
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
  const layout=Patchwork.plan(c);
  for(const {x,y,s,k} of layout.squares){
    const t=J.levels[c*size+k],u=972/layout.n;
    g.drawImage(blockPic(t,t.goal,Math.ceil(u*s)),114+x*u,234+y*u,u*s,u*s)
  }
  const stitched=saved.parcels.stitching[c]?.sewn;
  if(stitched)g.drawImage(Seam.overlay(stitched-1),114,234,972,972);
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
function openCard(c,trim){
  const out=make('div','result postcard'),img=make('img'),actions=make('div','cardTools'),box=make('div','saveBox');
  img.alt='Одеяло «'+titles[c]+'»';out.append(img);
  const design=btn('Чертёж с размерами',()=>{
    const patches=new Map();
    QuiltPlan.open({name:titles[c],chapter:true,layout:Patchwork.plan(c),mode:0,color:trim,
      patch(x,y,k){
        const index=c*size+k,t=J.levels[index];
        if(!patches.has(index))patches.set(index,blockPic(t,t.goal,684));
        return patches.get(index)
      },
      info:m=> Patchwork.plan(c).title+'  ·  Сторона блоков '+[...new Set(m.pieces.map(t=>t.s))].sort().map(z=>String(Math.round(z*m.block*100)/100).replace('.',',')).join(' / ')+' см'
    },()=>openCard(c,trim))
  },'outlined','blocks');
  actions.append(box,design,btn('В домик',()=>room(c),'basic'));
  dialog('Открытка',out,actions);
  document.fonts.ready.then(()=>{
    if(out.isConnected&&modal.open)QuiltPlan.exportImage(chapterCard(c,trim),img,box,'Loskutnoe-teplo-'+(c+1))
  })
}
$('#card').onclick=()=>{
  if(countIn(roomPage)===size)openCard(roomPage,trimColor())
};
window.journeyHelp=()=>{
  const portrait=make('div','face');
  dialog('Как играть',portrait,...(!Host.native?[newsLink()]:[]),
    p('На карте нажмите «Мини-игры». Пройдите любую игру, чтобы украсить Домик. Там же можно подарить игру по ссылке. Готовое одеяло любой главы можно простегать в Домике.'),
    btn('Выбрать мини-игру',()=>Hearth.open(),'outlined'),
    p('Письма открывают заказы для домика. Каждый уровень добавляет свой блок на изделие. Нажмите на номер в письме, чтобы увидеть его место. За вещь получите ещё 15 пуговок.'),
    p('Откройте «Подушки» в главном меню. Соберите образец или сшейте подушку из своего блока и примерьте её в кресле.'),
    p('В разделе «Сегодня» есть «Одеяло года». По одному узору в день собирайте сэмплер из 365 разных блоков. Дни можно пропускать.'),
    p('На выставке один ход поворачивает сразу несколько деталей. Пять дуэтов составят одеяло для именной открытки.'),
    p('Катушка дошивает ряд за три верно собранных лоскутка. Для ровного шва попробуйте справиться без помощи за минимум ходов.'),
    p('На карте нажмите на яркую пуговицу с номером. Поворачивайте лоскутки по одному, пока рисунок не совпадёт с образцом.'),
    p('Образец можно увеличить. Лампочка подскажет следующий поворот. Времени сколько угодно.'),
    p('Звезда открывает необязательную загадку. Восстановите закрытые фрагменты по правилу на образце. За победы получаете пуговки для лавки.'),
    p('В домике у готового одеяла выберите «Сохранить открытку». Можно скачать картинку или сделать чертёж по своим размерам.'),
    btn('Помощь при сборке',()=>Stitches.options(window.journeyHelp),'outlined'),
    btn('Книга мастера',Postbox.stats,'basic'),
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
window.Route={
  page:()=>page,play,room,map,resume:()=>play(next()>=0?next():saved.won.find(i=>!saved.book.fine.includes(i))??0),
  repaint:()=>{if(here()==='play')paint()}
};
Stitches.slide($('#mapView'),$('#mapView .prevPage'),$('#mapView .nextPage'));
Stitches.slide($('#roomView'),$('#roomView .prevPage'),$('#roomView .nextPage'));
if(Host.initial)window.showStudio();else map();
// Keep pattern shares and VK launch fragments untouched. These local links
// open an activity, but never play a move or claim a reward for the player.
function sectionLink(){
  if(Host.native)return;
  const orderLink=/^#order-([1-9]|[1-4][0-9]|50)$/.exec(location.hash);
  const series=/^#duets-([1-9]|10)$/.exec(location.hash);
  const open=orderLink?()=>Postbox.letter(+orderLink[1]-1,null,true):series?()=>Exhibit.open(Number(series[1])-1):new Map([
    ['#duets',()=>Exhibit.open()],
    ...['gifts','match','winter','quilt','stitch'].map(id=>['#'+id,()=>Hearth.open(id)]),
    ['#today',Postbox.today],
    ['#pillows',()=>Pillows.open()],
    ['#year',YearQuilt.daily],
    ['#letters',()=>Postbox.letter(Postbox.lead())],
    ['#studio',window.showStudio],
    ['#mosaic',()=>{window.showStudio();Montage.start(code,3,0,close)}]
  ]).get(location.hash);
  if(!open)return;
  try{history.replaceState(history.state,'',location.pathname+location.search)}catch{}
  open()
}
window.addEventListener('hashchange',sectionLink);
$('#threadStart')?.remove();
sectionLink()
})();

;window.addEventListener('load',()=>{
  if(!Host.native&&'serviceWorker' in navigator&&window.isSecureContext){
    navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{})
  }
});
