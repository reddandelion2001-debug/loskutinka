'use strict';
const scope=self.registration.scope;
const prefix='loskutinka-pages-'+scope+'-';
const version="41e72051783b9b0c";
const cacheName=prefix+'app-'+version;
const core={"game-bc160af22ee3.css": 137050, "vk-bridge-715c31f87943.js": 21192, "game-10092987c91a.js": 335567, "heart.svg": 807, "letter-0.webp": 26138, "letter-1.webp": 29372};
const files=["atelier.jpg", "friend0.webp", "friend1.webp", "friend2.webp", "friend3.webp", "game-10092987c91a.js", "game-bc160af22ee3.css", "heart.svg", "hearth.mp3", "icon-192.png", "icon-512.png", "keepsake.webp", "letter-0.webp", "letter-1.webp", "letter-2.webp", "letter-3.webp", "letter-4.webp", "letter-5.webp", "letter-6.webp", "letter-7.webp", "letter-8.webp", "linen.mp3", "lora-cyrillic-700-normal.woff2", "lora-latin-700-normal.woff2", "loskutinka.jpg", "manifest.webmanifest", "meadow.webp", "night.mp3", "nunito-cyrillic-500-normal.woff2", "nunito-cyrillic-700-normal.woff2", "nunito-latin-500-normal.woff2", "nunito-latin-700-normal.woff2", "orchard.mp3", "place-10.webp", "place-11.webp", "place-12.webp", "place-13.webp", "place-14.webp", "place-15.webp", "place-16.webp", "place-17.webp", "place-18.webp", "place-19.webp", "place-2.webp", "place-20.webp", "place-21.webp", "place-22.webp", "place-23.webp", "place-24.webp", "place-25.webp", "place-26.webp", "place-27.webp", "place-28.webp", "place-29.webp", "place-3.webp", "place-30.webp", "place-31.webp", "place-32.webp", "place-33.webp", "place-34.webp", "place-35.webp", "place-36.webp", "place-37.webp", "place-38.webp", "place-39.webp", "place-4.webp", "place-40.webp", "place-41.webp", "place-42.webp", "place-43.webp", "place-44.webp", "place-45.webp", "place-46.webp", "place-47.webp", "place-48.webp", "place-49.webp", "place-5.webp", "place-50.webp", "place-6.webp", "place-7.webp", "place-8.webp", "place-9.webp", "porch.mp3", "portrait.webp", "rain.mp3", "room-sea.webp", "room-snow.webp", "room.webp", "scene-10.webp", "scene-11.webp", "scene-12.webp", "scene-13.webp", "scene-14.webp", "scene-15.webp", "scene-16.webp", "scene-17.webp", "scene-18.webp", "scene-19.webp", "scene-2.webp", "scene-20.webp", "scene-21.webp", "scene-22.webp", "scene-23.webp", "scene-24.webp", "scene-25.webp", "scene-26.webp", "scene-27.webp", "scene-28.webp", "scene-29.webp", "scene-3.webp", "scene-30.webp", "scene-31.webp", "scene-32.webp", "scene-33.webp", "scene-34.webp", "scene-35.webp", "scene-36.webp", "scene-37.webp", "scene-38.webp", "scene-39.webp", "scene-4.webp", "scene-40.webp", "scene-41.webp", "scene-42.webp", "scene-43.webp", "scene-44.webp", "scene-45.webp", "scene-46.webp", "scene-47.webp", "scene-48.webp", "scene-49.webp", "scene-5.webp", "scene-50.webp", "scene-6.webp", "scene-7.webp", "scene-8.webp", "scene-9.webp", "shop-0.webp", "shop-1.webp", "shop-10.webp", "shop-11.webp", "shop-12.webp", "shop-13.webp", "shop-14.webp", "shop-15.webp", "shop-16.webp", "shop-17.webp", "shop-2.webp", "shop-3.webp", "shop-4.webp", "shop-5.webp", "shop-6.webp", "shop-7.webp", "shop-8.webp", "shop-9.webp", "snow.mp3", "studio-08.mp3", "thread.svg", "updates-8801a5270360.js", "updates.css", "updates.html", "vk-bridge-715c31f87943.js", "water.mp3", "gifts/index.html", "match/index.html", "quilt/index.html", "stitch/index.html", "winter/index.html", "demo/fir-portrait.webp", "demo/fir-waltz.mp3", "demo/fir-wide.webp", "demo/sewing-room.webp", "demo/snow-maiden.webp"];
const html="<!doctype html>\n<html lang=\"ru\">\n<head>\n<meta charset=\"UTF-8\">\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1, viewport-fit=cover\">\n<meta name=\"game-release\" content=\"0.8.0\">\n<meta name=\"theme-color\" content=\"#fcf6e8\">\n<meta name=\"referrer\" content=\"no-referrer\">\n<title>Лоскутное тепло · Лоскутинка</title>\n<link rel=\"icon\" href=\"heart.svg\">\n<meta name=\"description\" content=\"Собирайте лоскутные узоры, разгадывайте загадки и шейте одеяла вместе с Лоскутинкой.\">\n<meta name=\"robots\" content=\"noindex,nofollow\">\n<meta property=\"og:title\" content=\"Лоскутное тепло · Игра с Лоскутинкой\">\n<meta property=\"og:description\" content=\"Поверните лоскутки и соберите свой первый узор.\">\n<meta property=\"og:image\" content=\"https://reddandelion2001-debug.github.io/loskutinka/atelier.jpg\">\n<link rel=\"manifest\" href=\"manifest.webmanifest\">\n<link rel=\"apple-touch-icon\" href=\"icon-192.png\">\n<link rel=\"stylesheet\" href=\"game-bc160af22ee3.css\">\n<script src=\"vk-bridge-715c31f87943.js\" defer></script>\n<script src=\"game-10092987c91a.js\" defer></script>\n</head>\n<body data-view=\"map\">\n<div id=\"threadStart\" role=\"status\">\n  <img src=\"heart.svg\" width=\"72\" height=\"70\" alt=\"\">\n  <strong>Лоскутное тепло</strong>\n  <span>Раскладываем лоскутки…</span>\n  <a href=\"./\">Открыть заново</a>\n  <noscript>Для игры включите JavaScript в браузере.</noscript>\n</div>\n<header><div class=\"top\">\n  <div class=\"mark\"><img src=\"heart.svg\" width=\"48\" height=\"46\" alt=\"\">Лоскутное тепло</div>\n  <nav class=\"tabs\" aria-label=\"Разделы игры\">\n    <button id=\"toMap\" data-icon=\"map\">Карта</button>\n    <button id=\"toRoom\" data-icon=\"home\">Домик</button>\n    <button id=\"toPillows\" aria-label=\"Подушки\" data-icon=\"pillow\" aria-haspopup=\"dialog\">Подушки</button>\n    <button id=\"toStudio\" data-icon=\"spool\">Мастерская</button>\n  </nav>\n  <div class=\"tools\">\n    <button id=\"shop\" title=\"Лавка\"><i class=\"coin\"></i><b id=\"money\">0</b><span>Лавка</span></button>\n    <button id=\"audio\" aria-label=\"Музыка и звуки\" data-icon=\"sound\"></button>\n    <button id=\"shelf\" data-icon=\"book\" aria-label=\"Мои узоры\"><span>Мои узоры</span><b hidden id=\"count\"></b></button>\n    <button id=\"expand\" data-icon=\"full\" aria-label=\"На весь экран\" hidden></button>\n    <button class=\"round\" data-icon=\"help\" id=\"help\" aria-label=\"Как играть\"></button>\n  </div>\n</div></header>\n<section id=\"mapView\" class=\"view\" aria-label=\"Карта уровней\">\n  <div class=\"scenery\"><div class=\"fieldArt\"></div><div id=\"weather\" aria-hidden=\"true\"></div><div id=\"trail\"></div></div>\n  <div class=\"chapterBar\">\n    <button class=\"prevPage disk\" aria-label=\"Предыдущая глава\" data-icon=\"prev\"></button>\n    <button id=\"chapter\" class=\"sewn\">\n      <small id=\"chapNum\"></small><strong id=\"chapName\"></strong>\n      <span class=\"meter\" id=\"pieces\"></span>\n    </button>\n    <button class=\"nextPage disk\" aria-label=\"Следующая глава\" data-icon=\"next\"></button>\n  </div>\n  <button id=\"starlvl\" class=\"sewn\"><i class=\"starPin\" aria-hidden=\"true\"></i><span>Загадка</span></button>\n  <div class=\"mapPockets\">\n    <button id=\"mailGate\" class=\"parcelGate\" aria-label=\"Письма и заказы\"><img src=\"letter-0.webp\" alt=\"\"><span>Письма</span><small hidden></small></button>\n    <button id=\"todayGate\" class=\"parcelGate\" aria-label=\"Сегодня\"><img src=\"letter-1.webp\" alt=\"\"><span>Сегодня</span><small>!</small></button>\n  </div>\n  <button id=\"giftsGate\" class=\"parcelGate\" aria-label=\"Мини-игры и подарки\"><span>Мини-игры</span></button>\n  <button id=\"wishGate\" class=\"parcelGate\" aria-label=\"Копилка\" hidden></button>\n  <div class=\"companion sewn\">\n    <button id=\"friend\" aria-label=\"Лоскутинка\" title=\"Поздороваться с Лоскутинкой\">\n      <span class=\"puppy\"><img src=\"friend0.webp\" alt=\"\"><img src=\"friend1.webp\" alt=\"\"><img src=\"friend2.webp\" alt=\"\"><img src=\"friend3.webp\" alt=\"\"><img class=\"charm\" alt=\"\" hidden></span>\n    </button>\n    <div><h2>Лоскутинка</h2><p id=\"story\"></p></div>\n  </div>\n  <button id=\"go\" class=\"sewn\" data-icon=\"play\"><span></span></button>\n</section>\n<section id=\"roomView\" class=\"view\" aria-label=\"Домик Лоскутинки\" hidden>\n  <div class=\"roomStage\"><div class=\"roomArt\"></div><div id=\"hanging\"></div><div class=\"homeMade\" id=\"homeMade\"></div></div>\n  <button id=\"dressGate\" class=\"parcelGate\" aria-label=\"Оформить домик\"><img src=\"letter-8.webp\" alt=\"\"><span>Декор</span><small hidden>!</small></button>\n  <button id=\"chairGate\" class=\"parcelGate\" hidden aria-label=\"Рассмотреть кресло\"><span>Кресло</span></button>\n  <button id=\"cornerGate\" class=\"parcelGate\" aria-label=\"Праздник в Домике\"></button>\n  <div class=\"treasures\"><img id=\"decor\" hidden alt=\"\"><img id=\"pal\" hidden alt=\"\"></div>\n  <div class=\"roomControls sewn\">\n    <div class=\"roomLine\">\n      <button class=\"prevPage disk\" aria-label=\"Предыдущее одеяло\" data-icon=\"prev\"></button>\n      <button id=\"roomTitle\"></button>\n      <button class=\"nextPage disk\" aria-label=\"Следующее одеяло\" data-icon=\"next\"></button>\n    </div>\n    <p id=\"roomNote\"></p>\n    <div class=\"choicesRoom\"><button id=\"bind\" class=\"outlined\">Кайма</button><button id=\"roomAction\" class=\"primary\"></button></div>\n    <div class=\"roomExtras\"><button id=\"seamChapter\" hidden>Стёжка</button>\n    <button id=\"card\" data-icon=\"download\" hidden>Сохранить открытку</button></div>\n  </div>\n</section>\n<section id=\"playView\" class=\"view\" aria-label=\"Прохождение уровня\" hidden>\n  <div class=\"levelTop\"><button id=\"leave\" data-icon=\"prev\" class=\"disk\" aria-label=\"Вернуться на карту\"></button><h1 id=\"which\"></h1><button id=\"restart\" class=\"disk\" data-icon=\"restart\" aria-label=\"Начать уровень заново\"></button></div>\n  <div class=\"playArea\">\n    <div class=\"task sewn\">\n      <button id=\"example\" aria-label=\"Рассмотреть образец\"></button>\n      <div class=\"taskText\"><div class=\"face\"></div><h2>Образец</h2>\n      <div class=\"needleTools\">\n        <button id=\"seamGoal\" title=\"Ровный шов\"><img src=\"letter-5.webp\" alt=\"\"><span></span></button>\n        <button id=\"spoolButton\" title=\"Катушка\"><img src=\"letter-2.webp\" alt=\"\"><span></span></button>\n      </div>\n      <p id=\"direction\"></p>\n      <div class=\"bar\"><i></i></div><b id=\"correct\" role=\"status\"></b></div>\n    </div>\n    <div class=\"machine\"><div id=\"levelBoard\" role=\"group\" aria-label=\"Соберите узор\"></div>\n      <div class=\"actions\"><button id=\"goBack\" data-icon=\"undo\" aria-label=\"Отменить ход\"></button><button id=\"clue\" data-icon=\"bulb\">Подсказка</button><button id=\"goAhead\" data-icon=\"redo\" aria-label=\"Вернуть ход\"></button></div>\n    </div>\n  </div>\n</section>\n<main id=\"studio\" hidden>\n  <h1>Мастерская узоров</h1>\n  <div class=\"mode\" role=\"group\" aria-label=\"Режим\">\n    <button id=\"free\" aria-pressed=\"true\" data-icon=\"spark\">Свободная игра</button>\n    <button id=\"puzzle\" aria-pressed=\"false\" data-icon=\"blocks\">По образцу</button>\n    <button id=\"fieldSize\" title=\"Размер блока\" aria-haspopup=\"dialog\"></button>\n  </div>\n  <div class=\"bench\">\n    <section class=\"work\" aria-label=\"Лоскутный блок\">\n      <div class=\"boardScroll\"><div id=\"board\" aria-label=\"Лоскутный блок\" role=\"group\"></div></div>\n      <div id=\"enlarged\" hidden><button id=\"zoomSample\" aria-label=\"Посмотреть образец\"></button><button id=\"zoomHint\" data-icon=\"bulb\" aria-label=\"Подсказать поворот\"></button><button id=\"finishZoom\">Готово</button></div>\n      <div class=\"actions\">\n        <button id=\"undo\" data-icon=\"undo\" aria-label=\"Отменить ход\" disabled></button>\n        <button id=\"shuffle\" data-icon=\"shuffle\" aria-label=\"Перемешать\" title=\"Перемешать\">Перемешать</button>\n        <button id=\"redo\" data-icon=\"redo\" aria-label=\"Вернуть ход\" disabled></button>\n        <button id=\"mirrorTool\" data-icon=\"mirror\" title=\"Симметрия\" aria-label=\"Симметрия\" aria-haspopup=\"dialog\">Симметрия</button>\n        <button id=\"focusWork\" aria-label=\"Увеличить поле\" title=\"Масштаб\" data-icon=\"full\" aria-pressed=\"false\"></button>\n      </div>\n    </section>\n    <section id=\"settings\">\n      <div class=\"advice\">\n        <div class=\"face\" aria-hidden=\"true\"></div>\n        <div><h2>Лоскутинка</h2><p id=\"tip\">Нажимайте на лоскутки, чтобы поворачивать их и менять узор.</p></div>\n      </div>\n      <div id=\"challenge\" hidden>\n        <button id=\"target\" aria-label=\"Увеличить образец\"></button>\n        <div class=\"aim\"><button id=\"levels\">Образцы</button><h2 id=\"levelname\"></h2><p id=\"score\" aria-live=\"polite\"></p></div>\n        <button id=\"sampleAction\" hidden>Собрать самому</button>\n        <button id=\"hint\" data-icon=\"bulb\" aria-label=\"Подсказать ход\"></button>\n      </div>\n      <div class=\"palette-group\">\n        <h2>Палитра</h2>\n        <div id=\"colors\" class=\"choices\" role=\"group\" aria-label=\"Палитра\"></div>\n      </div>\n      <div class=\"fabric-group\">\n        <h2>Ткань</h2>\n        <div id=\"prints\" class=\"choices\" role=\"group\" aria-label=\"Ткань\"></div>\n      </div>\n      <div class=\"bottom\">\n        <button id=\"sew\" class=\"primary\" data-icon=\"quilt\">Сшить одеяло</button>\n        <button id=\"save\" class=\"outlined\" data-icon=\"heart\" aria-label=\"Сохранить узор\" aria-pressed=\"false\"></button>\n      </div>\n    </section>\n  </div>\n</main>\n<dialog id=\"modal\" aria-labelledby=\"modalTitle\">\n  <div class=\"sheet\">\n    <button id=\"close\" aria-label=\"Закрыть\" data-icon=\"x\"></button>\n    <h2 id=\"modalTitle\"></h2>\n    <div id=\"body\"></div>\n  </div>\n</dialog>\n<div id=\"toast\" role=\"status\" aria-live=\"polite\"></div>\n<script>\n(()=>{\n  if(!('serviceWorker' in navigator)||!window.isSecureContext)return;\n  const sw=navigator.serviceWorker,version='41e72051783b9b0c';\n  let ui,showTime=0,timer,reloading=false,busy=false;\n  function show(){\n    if(ui)return;\n    const style=document.createElement('style');\n    style.textContent=`\n    #ltUpgrade{box-sizing:border-box;position:fixed;inset:0;visibility:visible;margin:auto;width:min(378px,90vw);height:fit-content;max-height:92dvh;overflow:auto;padding:8px;color:#52331f;background:#fff2da;border:2px solid #fff9e8;border-radius:26px;box-shadow:0 6px 0 #af7841,0 16px 42px #36200260;text-align:center;font:600 16px/1.35 Nunito,Arial,sans-serif}\n    #ltUpgrade::backdrop{background:#33200f80;backdrop-filter:blur(3px)}\n    #ltUpgrade section{padding:21px 17px 19px;border:1.5px dashed #c68956;border-radius:18px;background:repeating-linear-gradient(90deg,#fffcf270 0 1px,transparent 1px 4px)}\n    #ltUpgrade img{display:block;width:60px;height:53px;object-fit:contain;margin:0 auto 10px}\n    #ltUpgrade h2{font:700 clamp(20px,5.8vw,25px)/1.2 Lora,Georgia,serif;color:#50301b;margin:0 0 9px}\n    #ltUpgrade p{font:inherit;margin:0 auto;max-width:29ch;color:#6b4c37}\n    #ltUpgrade .ltTrack{position:relative;height:19px;border:1px solid #cda56a;border-radius:20px;overflow:hidden;background:#e8d2ac;box-shadow:inset 0 2px 3px #8a562a44;margin:19px auto 5px}\n    #ltUpgrade .ltFill{height:100%;width:0;background:linear-gradient(#52a487,#176350);transition:width .18s ease-out;border-radius:18px;position:relative}\n    #ltUpgrade .ltFill:before{content:'';position:absolute;inset:3px;border:1px dashed #f8edc2;border-radius:15px}\n    #ltUpgrade output{font-size:17px;font-weight:700;color:#225f4f;font-variant-numeric:tabular-nums}\n    #ltUpgrade button{display:inline-flex;font:700 17px Nunito,Arial,sans-serif;background:#256455;color:#fff9ec;padding:12px 20px;margin-top:12px;border:0;border-radius:24px;min-height:44px}\n    #ltUpgrade button[hidden]{display:none}\n    @media(max-height:400px){#ltUpgrade img{display:none}#ltUpgrade section{padding:12px 16px}#ltUpgrade .ltTrack{margin-top:12px}}\n    @media(prefers-reduced-motion:reduce){#ltUpgrade .ltFill{transition:none}}\n    `;\n    document.head.append(style);\n    ui=document.createElement('dialog');\n    ui.id='ltUpgrade';ui.setAttribute('aria-labelledby','ltHeading');\n    ui.innerHTML='<section><img src=\"heart.svg\" alt=\"\"><h2 id=\"ltHeading\">Обновляем игру</h2><p aria-live=\"polite\"></p><div class=\"ltTrack\" role=\"progressbar\" aria-label=\"Загрузка обновления\" aria-valuemin=\"0\" aria-valuemax=\"100\"><div class=\"ltFill\"></div></div><output>0%</output><br><button type=\"button\" hidden>Повторить загрузку</button></section>';\n    document.body.append(ui);\n    ui.addEventListener('cancel',e=>e.preventDefault());\n    ui.querySelector('button').onclick=()=>{begin();hello()};\n    ui.showModal();showTime=Date.now()\n  }\n  function begin(){\n    show();busy=true;\n    ui.querySelector('h2').textContent='Обновляем игру';\n    ui.querySelector('p').textContent='Подождите немного. После загрузки игра перезапустится сама.';\n    ui.querySelector('button').hidden=true;\n    watch()\n  }\n  function watch(){clearTimeout(timer);timer=setTimeout(failed,45000)}\n  function failed(){\n    if(!busy||reloading)return;\n    clearTimeout(timer);busy=false;\n    ui.querySelector('h2').textContent='Загрузка прервалась';\n    ui.querySelector('p').textContent='Проверьте интернет и попробуйте ещё раз. Загруженные файлы останутся на месте.';\n    ui.querySelector('button').hidden=false\n  }\n  function hello(){\n    sw.controller?.postMessage({type:'lt:check',version,saveData:!!navigator.connection?.saveData})\n  }\n  sw.addEventListener('message',e=>{\n    if(e.source!==sw.controller||e.data?.type!=='lt:update'||reloading)return;\n    if(!busy)begin();\n    const {state,percent}=e.data;\n    if(state==='error'){failed();return}\n    const value=state==='ready'?100:Math.max(0,Math.min(99,percent||0));\n    ui.querySelector('output').textContent=value+'%';\n    ui.querySelector('.ltFill').style.width=value+'%';\n    ui.querySelector('.ltTrack').setAttribute('aria-valuenow',value);\n    watch();\n    if(state==='ready'){\n      reloading=true;clearTimeout(timer);\n      ui.querySelector('h2').textContent='Всё готово!';\n      ui.querySelector('p').textContent='Открываем обновлённую игру…';\n      setTimeout(()=>location.reload(),Math.max(700,1500-(Date.now()-showTime)))\n    }\n  });\n  sw.addEventListener('controllerchange',hello);\n  window.addEventListener('online',()=>{if(ui&&!busy&&!reloading){begin();hello()}});\n  document.addEventListener('DOMContentLoaded',()=>{\n    if(window.Host?.native)return;\n    if(version==='legacy')begin();\n    hello();\n    sw.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});\n  });\n  window.addEventListener('pageshow',e=>{if(e.persisted){hello();sw.getRegistration().then(r=>r?.update()).catch(()=>{})}})\n})();\n</script>\n</body></html>\n";
const upgrade="<script>\n(()=>{\n  if(!('serviceWorker' in navigator)||!window.isSecureContext)return;\n  const sw=navigator.serviceWorker,version='legacy';\n  let ui,showTime=0,timer,reloading=false,busy=false;\n  function show(){\n    if(ui)return;\n    const style=document.createElement('style');\n    style.textContent=`\n    #ltUpgrade{box-sizing:border-box;position:fixed;inset:0;visibility:visible;margin:auto;width:min(378px,90vw);height:fit-content;max-height:92dvh;overflow:auto;padding:8px;color:#52331f;background:#fff2da;border:2px solid #fff9e8;border-radius:26px;box-shadow:0 6px 0 #af7841,0 16px 42px #36200260;text-align:center;font:600 16px/1.35 Nunito,Arial,sans-serif}\n    #ltUpgrade::backdrop{background:#33200f80;backdrop-filter:blur(3px)}\n    #ltUpgrade section{padding:21px 17px 19px;border:1.5px dashed #c68956;border-radius:18px;background:repeating-linear-gradient(90deg,#fffcf270 0 1px,transparent 1px 4px)}\n    #ltUpgrade img{display:block;width:60px;height:53px;object-fit:contain;margin:0 auto 10px}\n    #ltUpgrade h2{font:700 clamp(20px,5.8vw,25px)/1.2 Lora,Georgia,serif;color:#50301b;margin:0 0 9px}\n    #ltUpgrade p{font:inherit;margin:0 auto;max-width:29ch;color:#6b4c37}\n    #ltUpgrade .ltTrack{position:relative;height:19px;border:1px solid #cda56a;border-radius:20px;overflow:hidden;background:#e8d2ac;box-shadow:inset 0 2px 3px #8a562a44;margin:19px auto 5px}\n    #ltUpgrade .ltFill{height:100%;width:0;background:linear-gradient(#52a487,#176350);transition:width .18s ease-out;border-radius:18px;position:relative}\n    #ltUpgrade .ltFill:before{content:'';position:absolute;inset:3px;border:1px dashed #f8edc2;border-radius:15px}\n    #ltUpgrade output{font-size:17px;font-weight:700;color:#225f4f;font-variant-numeric:tabular-nums}\n    #ltUpgrade button{display:inline-flex;font:700 17px Nunito,Arial,sans-serif;background:#256455;color:#fff9ec;padding:12px 20px;margin-top:12px;border:0;border-radius:24px;min-height:44px}\n    #ltUpgrade button[hidden]{display:none}\n    @media(max-height:400px){#ltUpgrade img{display:none}#ltUpgrade section{padding:12px 16px}#ltUpgrade .ltTrack{margin-top:12px}}\n    @media(prefers-reduced-motion:reduce){#ltUpgrade .ltFill{transition:none}}\n    `;\n    document.head.append(style);\n    ui=document.createElement('dialog');\n    ui.id='ltUpgrade';ui.setAttribute('aria-labelledby','ltHeading');\n    ui.innerHTML='<section><img src=\"heart.svg\" alt=\"\"><h2 id=\"ltHeading\">Обновляем игру</h2><p aria-live=\"polite\"></p><div class=\"ltTrack\" role=\"progressbar\" aria-label=\"Загрузка обновления\" aria-valuemin=\"0\" aria-valuemax=\"100\"><div class=\"ltFill\"></div></div><output>0%</output><br><button type=\"button\" hidden>Повторить загрузку</button></section>';\n    document.body.append(ui);\n    ui.addEventListener('cancel',e=>e.preventDefault());\n    ui.querySelector('button').onclick=()=>{begin();hello()};\n    ui.showModal();showTime=Date.now()\n  }\n  function begin(){\n    show();busy=true;\n    ui.querySelector('h2').textContent='Обновляем игру';\n    ui.querySelector('p').textContent='Подождите немного. После загрузки игра перезапустится сама.';\n    ui.querySelector('button').hidden=true;\n    watch()\n  }\n  function watch(){clearTimeout(timer);timer=setTimeout(failed,45000)}\n  function failed(){\n    if(!busy||reloading)return;\n    clearTimeout(timer);busy=false;\n    ui.querySelector('h2').textContent='Загрузка прервалась';\n    ui.querySelector('p').textContent='Проверьте интернет и попробуйте ещё раз. Загруженные файлы останутся на месте.';\n    ui.querySelector('button').hidden=false\n  }\n  function hello(){\n    sw.controller?.postMessage({type:'lt:check',version,saveData:!!navigator.connection?.saveData})\n  }\n  sw.addEventListener('message',e=>{\n    if(e.source!==sw.controller||e.data?.type!=='lt:update'||reloading)return;\n    if(!busy)begin();\n    const {state,percent}=e.data;\n    if(state==='error'){failed();return}\n    const value=state==='ready'?100:Math.max(0,Math.min(99,percent||0));\n    ui.querySelector('output').textContent=value+'%';\n    ui.querySelector('.ltFill').style.width=value+'%';\n    ui.querySelector('.ltTrack').setAttribute('aria-valuenow',value);\n    watch();\n    if(state==='ready'){\n      reloading=true;clearTimeout(timer);\n      ui.querySelector('h2').textContent='Всё готово!';\n      ui.querySelector('p').textContent='Открываем обновлённую игру…';\n      setTimeout(()=>location.reload(),Math.max(700,1500-(Date.now()-showTime)))\n    }\n  });\n  sw.addEventListener('controllerchange',hello);\n  window.addEventListener('online',()=>{if(ui&&!busy&&!reloading){begin();hello()}});\n  document.addEventListener('DOMContentLoaded',()=>{\n    if(window.Host?.native)return;\n    if(version==='legacy')begin();\n    hello();\n    sw.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});\n  });\n  window.addEventListener('pageshow',e=>{if(e.persisted){hello();sw.getRegistration().then(r=>r?.update()).catch(()=>{})}})\n})();\n</script>";
const key=name=>new URL(name,scope).href;
const entry=key('index.html');
const valid=r=>r&&r.status===200&&!r.redirected;
const media=name=>/\.(webp|jpg|mp3|svg|woff2|png)$/.test(name);
const legacy=['19b1e32ba21ef6df','6b4cb9b4b5add344'].map(k=>prefix+k);
const documentResponse=body=>new Response(body,{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
const isGame=href=>{const url=new URL(href);url.hash='';url.search='';return url.href===scope||url.href===entry};
const previous=async()=> (await caches.keys()).filter(id=>id.startsWith(prefix)&&id!==cacheName).reverse();
// Some mobile WebViews allow reads but reject writes once the offline album
// fills their quota. Keep only the small startup package in RAM in that case.
const memory=new Map();
const saved=async(id,url)=>id===cacheName&&memory.has(url)?memory.get(url).clone():
  caches.match(url,{cacheName:id}).catch(()=>undefined);
async function storeCore(cache,url,r){
  if(cache&&!memory.size){
    try{await cache.put(url,r.clone());return}catch{}
  }
  memory.set(url,r)
}

// The old worker had no UI for updates. Claim the game without waiting for
// all tabs to close. Only pre-updater clients need a one-time same-URL navigation.
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  const keys=await previous();
  const migrate=keys.some(id=>legacy.includes(id))&&!keys.some(id=>id.startsWith(prefix+'app-'));
  await self.clients.claim();
  if(!migrate)return;
  const windows=await self.clients.matchAll({type:'window'});
  for(const client of windows){
    if(isGame(client.url))client.navigate(client.url).catch(()=>{})
  }
})()));

async function page(){
  const ready=await saved(cacheName,entry);
  if(ready)return ready;
  for(const id of await previous()){
    const last=await saved(id,entry);
    if(!last)continue;
    if(!legacy.includes(id))return last;
    // Ignore partially filled legacy caches.
    if(!await saved(id,key('game.js'))||!await saved(id,key('game.css')))continue;
    const body=await last.text();
    return documentResponse(body.replace('</body>',()=>upgrade+'</body>'))
  }
  return documentResponse(html)
}

// A completed index is the commit marker. Do not expose a half-written release.
const total=Object.values(core).reduce((a,b)=>a+b,0);
const waiting=new Map();
let work,preparing,percent=0;
function send(client,state){
  try{client.postMessage({type:'lt:update',state,percent})}catch{}
}
function notify(state){for(const client of waiting.values())send(client,state)}
async function download(){
  if(await saved(cacheName,entry))return;
  const cache=await caches.open(cacheName).catch(()=>null);
  const sizes={};
  function track(name,n){
    sizes[name]=n;
    const value=Math.min(99,Math.floor(100*Object.values(sizes).reduce((a,b)=>a+b,0)/total));
    if(value>percent){percent=value;notify('progress')}
  }
  const queue=Object.keys(core);
  async function next(){
    while(queue.length){
      const name=queue.shift(),url=key(name);
      if(await saved(cacheName,url)){track(name,core[name]);continue}
      const controller=new AbortController();
      let timer;
      function watch(){clearTimeout(timer);timer=setTimeout(()=>controller.abort(),30000)}
      try{
        watch();
        const r=await fetch(url,{signal:controller.signal,cache:name.includes('-')?'default':'no-cache'});
        if(!valid(r))throw Error(name);
        const view=r.clone(),reader=view.body.getReader();
        let size=0;
        for(;;){
          const {value,done}=await reader.read();
          if(done)break;
          watch();size+=value.byteLength;track(name,size)
        }
        if(size!==core[name])throw Error('Incomplete '+name);
        await storeCore(cache,url,r)
      }finally{clearTimeout(timer)}
    }
  }
  const result=await Promise.allSettled([next(),next(),next()]);
  if(result.some(r=>r.status==='rejected'))throw Error('Retry');
  await storeCore(cache,entry,documentResponse(html))
}
async function check(client,msg){
  const updating=msg.version!==version;
  if(updating){waiting.set(client.id,client);send(client,'progress')}
  if(!work)work=download().then(()=>notify('ready'),()=>notify('error')).finally(()=>{
    work=null;waiting.clear();percent=0
  });
  await work;
  if(!updating&&!msg.saveData&&!memory.size&&await saved(cacheName,entry)){
    if(!preparing)preparing=warm().catch(()=>{}).finally(()=>{preparing=null});
    await preparing
  }
}
self.addEventListener('message',event=>{
  if(event.data?.type==='lt:check'&&event.source&&isGame(event.source.url))event.waitUntil(check(event.source,event.data))
});

// Reuse unchanged media from the original release. Off-line preparation can
// fail or pause without blocking a chapter or rolling the game back.
async function reuse(keys,name){
  if(media(name)){
    for(const id of keys){
      if(!legacy.includes(id)&&id!==prefix+'app-1d046029a260d84e')continue;
      const r=await saved(id,key(name));
      if(valid(r))return r
    }
  }
}
async function warm(){
  const cache=await caches.open(cacheName);
  const old=await previous();
  const queue=files.filter(name=>!(name in core));
  let missed=false;
  async function next(){
    while(queue.length){
      const name=queue.shift(),url=key(name);
      try{
        if(await cache.match(url))continue;
        const r=await reuse(old,name)||await fetch(url,{priority:'low',cache:'no-cache'});
        if(!valid(r)){missed=true;continue}
        await cache.put(url,r)
      }catch(error){missed=true;if(error.name==='QuotaExceededError'||self.navigator?.onLine===false)return}
    }
  }
  await Promise.all([next(),next()]);
  if(!missed)await Promise.all(old.map(id=>caches.delete(id)))
}
async function asset(name,req){
  const url=key(name);
  try{
    if(['game.js','game.css','vk-bridge.js'].includes(name)){
      for(const id of await previous()){
        if(!legacy.includes(id))continue;
        const old=await saved(id,url);
        if(old&&await saved(id,entry)&&await saved(id,key('game.js'))&&await saved(id,key('game.css')))return old
      }
    }
    const cached=await saved(cacheName,url);
    if(cached)return cached;
    if(media(name)){
      const old=await reuse(await previous(),name);
      if(old)return old
    }
  }catch{}
  return fetch(req)
}
self.addEventListener('fetch',event=>{
  const req=event.request;
  if(req.method!=='GET'||req.headers.has('Range'))return;
  const url=new URL(req.url);
  url.search='';url.hash='';
  if(!url.href.startsWith(scope))return;
  let name=url.href.slice(scope.length);
  if(name.endsWith('/')&&files.includes(name+'index.html'))name+='index.html';
  if(name===''||name==='index.html')event.respondWith(page().catch(()=>fetch(req)));
  else if(files.includes(name)||['game.js','game.css','vk-bridge.js'].includes(name))event.respondWith(asset(name,req))
});
