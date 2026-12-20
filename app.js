(function(){
  'use strict';

  const WA = '573116677551';
  const waLink = msg => 'https://wa.me/' + WA + '?text=' + encodeURIComponent(msg);
  const $ = s => document.querySelector(s);
  const $$ = s => Array.from(document.querySelectorAll(s));
  const money = n => '$' + Number(n).toLocaleString('es-CO');
  const esc = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ===== Paletas de cada producto =====
  const THEMES = {
    doll:      {bg1:'#FBF1EA', bg2:'#F5D3DA', soft:'#F3BFCB', accent:'#B45A68', accent2:'#7C3D48'},
    sexy:      {bg1:'#FBF0EC', bg2:'#F4D2CE', soft:'#EEB5B2', accent:'#B33845', accent2:'#7E2732'},
    baby:      {bg1:'#F3F8FA', bg2:'#D6E8F0', soft:'#B9D9E8', accent:'#3F6C84', accent2:'#2F5366'},
    lila:      {bg1:'#F7F3FA', bg2:'#E7DCF3', soft:'#D1BDEB', accent:'#6F529B', accent2:'#523B76'},
    long:      {bg1:'#FAF3EC', bg2:'#EBD9D3', soft:'#EAC6BE', accent:'#9A665E', accent2:'#70443E'},
    mono:      {bg1:'#F7F0EA', bg2:'#E4D1C6', soft:'#D9BDAE', accent:'#7A5444', accent2:'#53372C'},
    jumpsuit:  {bg1:'#FBF5E2', bg2:'#F1E1B2', soft:'#F0D77A', accent:'#8A6A12', accent2:'#654D0C'},
    volar:     {bg1:'#F9F1ED', bg2:'#E8D1CE', soft:'#E2B2B6', accent:'#8C3E4C', accent2:'#612733'},
    top:       {bg1:'#FAF2F1', bg2:'#F0D7DA', soft:'#EAB7C5', accent:'#A8546B', accent2:'#773A4C'},
    sienna:    {bg1:'#F8F0EA', bg2:'#E7CBC7', soft:'#DBA8A6', accent:'#8B3C45', accent2:'#5E262D'},
    luna:      {bg1:'#F7F2ED', bg2:'#E4D8D1', soft:'#E2C9BE', accent:'#8B675D', accent2:'#5E443D'},
    eva:       {bg1:'#F5F0EC', bg2:'#DDCFC8', soft:'#CDB8AE', accent:'#6C554B', accent2:'#44332C'}
  };

  // ===== Catálogo PAOUTFIT (datos del catálogo actual) =====
  const PRODUCTS = [
    {
      id:'sexy', ref:'01', name:'Sexy Dress', price:85000, cat:'vestidos', catLabel:'Vestido deportivo', theme:'sexy', wide:false, best:false,
      desc:'Vestido deportivo con falda vuelta y espalda descubierta. Un básico con actitud para entrenar y brillar.',
      colors:[ {name:'Rojo', img:'assets/products/sexy-rojo-1.webp', swatch:'#C41F2F'} ],
      images:['assets/products/sexy-rojo-1.webp','assets/products/sexy-rojo-2.webp']
    },
    {
      id:'doll', ref:'02', name:'Doll Dress', price:90000, cat:'vestidos', catLabel:'Vestido deportivo', theme:'doll', wide:false, best:true,
      desc:'Vestido deportivo con falda vuelta y detalles de contraste. El favorito de la colección para entrenar con estilo.',
      colors:[ {name:'Negro', img:'assets/products/doll-negro.webp', swatch:'#1C1A1B'}, {name:'Celeste', img:'assets/products/doll-celeste.webp', swatch:'#8FC3EA'} ],
      images:['assets/products/doll-negro.webp','assets/products/doll-celeste.webp']
    },
    {
      id:'baby', ref:'03', name:'Baby Dress', price:90000, cat:'vestidos', catLabel:'Vestido deportivo', theme:'baby', wide:false, best:false,
      desc:'Vestido deportivo con falda vuelta, escote con cremallera y detalles de contraste. Femenino y listo para moverte.',
      colors:[ {name:'Celeste', img:'assets/products/baby-celeste.webp', swatch:'#A9D6EF'}, {name:'Gris', img:'assets/products/baby-gris.webp', swatch:'#9A9EA6'} ],
      images:['assets/products/baby-celeste.webp','assets/products/baby-gris.webp']
    },
    {
      id:'zigzag', ref:'04', name:'Zigzag Dress', price:90000, cat:'vestidos', catLabel:'Vestido deportivo', theme:'lila', wide:false, best:false,
      desc:'Vestido deportivo con falda vuelta y espalda con corte. Para un look distinto en cada entrenamiento.',
      colors:[ {name:'Lila', img:'assets/products/zigzag-lila.webp', swatch:'#B9A4E6'} ],
      images:['assets/products/zigzag-lila.webp']
    },
    {
      id:'long', ref:'05', name:'Long Dress', price:90000, cat:'vestidos', catLabel:'Vestido deportivo', theme:'long', wide:false, best:true,
      desc:'Vestido deportivo de manga larga con falda vuelta y detalles de contraste. Comodidad y estilo en una sola pieza.',
      colors:[ {name:'Rosa', img:'assets/products/long-rosa.webp', swatch:'#F0A6B6'}, {name:'Gris azulado', img:'assets/products/long-gris.webp', swatch:'#7F95A3'} ],
      images:['assets/products/long-rosa.webp','assets/products/long-gris.webp']
    },
    {
      id:'mono', ref:'06', name:'Mono Premium', price:90000, cat:'enterizos', catLabel:'Enterizo deportivo', theme:'mono', wide:false, best:false,
      desc:'Enterizo deportivo con espalda descubierta y detalles de contraste. Una pieza que lo dice todo.',
      colors:[ {name:'Negro', img:'assets/products/mono-negro.webp', swatch:'#171516'}, {name:'Café', img:'assets/products/mono-cafe.webp', swatch:'#6F4C3F'} ],
      images:['assets/products/mono-negro.webp','assets/products/mono-cafe.webp']
    },
    {
      id:'jumpsuit', ref:'07', name:'Fancy Jumpsuit', price:95000, cat:'jumpsuit', catLabel:'Jumpsuit deportivo', theme:'jumpsuit', wide:false, best:false,
      desc:'Jumpsuit deportivo con cutouts y detalles de contraste. Ajusta, estiliza y acompaña tus entrenamientos.',
      colors:[ {name:'Amarillo', img:'assets/products/jumpsuit-amarillo-1.webp', swatch:'#F2DF4D'}, {name:'Negro', img:'assets/products/jumpsuit-negro-1.webp', swatch:'#151415'} ],
      images:['assets/products/jumpsuit-amarillo-1.webp','assets/products/jumpsuit-amarillo-2.webp','assets/products/jumpsuit-negro-1.webp','assets/products/jumpsuit-negro-2.webp']
    },
    {
      id:'volar', ref:'08', name:'Volar Dress', price:95000, cat:'vestidos', catLabel:'Vestido deportivo', theme:'volar', wide:false, best:false,
      desc:'Vestido deportivo con falda vuelta y espalda con tiras. Un look que vuela contigo.',
      colors:[ {name:'Negro', img:'assets/products/volar-negro.webp', swatch:'#151415'}, {name:'Vino', img:'assets/products/volar-vino.webp', swatch:'#7C2F3B'} ],
      images:['assets/products/volar-negro.webp','assets/products/volar-vino.webp']
    },
    {
      id:'topaura', ref:'09', name:'Top Aura', price:40000, cat:'tops', catLabel:'Top deportivo', theme:'top', wide:false, contain:true, best:false,
      desc:'Top deportivo con escote y espalda en V cruzada. 12 tonos para combinar con tu outfit favorito.',
      colors:[
        {name:'Negro', swatch:'#161616'}, {name:'Blanco', swatch:'#F7F5F2'}, {name:'Rojo', swatch:'#C3202E'}, {name:'Coral', swatch:'#E88A86'},
        {name:'Celeste', swatch:'#9BC9E6'}, {name:'Azul oscuro', swatch:'#20325F'}, {name:'Neblina', swatch:'#7B8BA8'}, {name:'Gris humo', swatch:'#AEB3B8'},
        {name:'Nude', swatch:'#E3C6B0'}, {name:'Avellana', swatch:'#B98665'}, {name:'Cereza', swatch:'#DB2B7D'}, {name:'Rosado Barbie', swatch:'#F58FC0'}
      ],
      images:['assets/products/top-aura-frente.webp','assets/products/top-aura-espalda.webp']
    },
    {
      id:'sienna', ref:'10', name:'Sienna Dress', price:95000, cat:'vestidos', catLabel:'Vestido deportivo', theme:'sienna', wide:false, best:false,
      desc:'Vestido deportivo con falda vuelta y detalles de contraste. Con actitud para entrenar y salir.',
      colors:[ {name:'Vino', img:'assets/products/sienna-vino.webp', swatch:'#782B38'}, {name:'Blanco', img:'assets/products/sienna-blanco.webp', swatch:'#F5F1ED'} ],
      images:['assets/products/sienna-vino.webp','assets/products/sienna-blanco.webp']
    },
    {
      id:'luna', ref:'11', name:'Set Luna', price:95000, cat:'sets', catLabel:'Set deportivo', theme:'luna', wide:false, best:false,
      desc:'Conjunto deportivo de manga larga y falda vuelta. Comodidad y estilo para entrenar.',
      colors:[ {name:'Blanco con rojo', img:'assets/products/setluna-blanco.webp', swatch:'#F8F3EE'}, {name:'Negro con blanco', img:'assets/products/setluna-negro.webp', swatch:'#1B191A'} ],
      images:['assets/products/setluna-blanco.webp','assets/products/setluna-negro.webp']
    },
    {
      id:'eva', ref:'12', name:'Enterizo Eva', price:85000, cat:'enterizos', catLabel:'Enterizo deportivo', theme:'eva', wide:false, best:false,
      desc:'Enterizo deportivo con escote en V, cremallera y espalda abierta. Práctico y favorecedor.',
      colors:[ {name:'Negro', img:'assets/products/enterizo-frente.webp', swatch:'#171516'} ],
      images:['assets/products/enterizo-frente.webp','assets/products/enterizo-espalda.webp']
    }
  ];

  const ALL = {};
  PRODUCTS.forEach(p=>{ ALL[p.id] = p; });
  ['sexy','doll','baby','long','mono','jumpsuit','volar','sienna','luna'].forEach(id=>{ ALL[id].featured = true; productHero(id); });
  function productHero(id){}
  const HERO_IDS = ['doll','sexy','baby','long','mono','jumpsuit','volar','sienna','luna'];
  const HERO = HERO_IDS.map(id=>ALL[id]);
  HERO.forEach((p,i)=>{ p.heroIndex = i; });

  const state = { product:0, color:0, modalId:null, modalColor:0, modalImgIdx:0, auraColor:0, bag:[] };

  // ===== Utilidades =====
  const titleHtml = name => {
    const parts = String(name).split(' ');
    if(parts.length === 1) return esc(name);
    return esc(parts[0]) + ' <em>' + esc(parts.slice(1).join(' ')) + '</em>';
  };
  const imgForColor = (p, colorIdx) => {
    const ci = ((colorIdx % p.colors.length) + p.colors.length) % p.colors.length;
    const c = p.colors[ci];
    return (c && c.img) || p.images[0];
  };
  const colorNameAt = (p, colorIdx) => {
    const ci = ((colorIdx % p.colors.length) + p.colors.length) % p.colors.length;
    return p.colors[ci] ? p.colors[ci].name : '';
  };
  const hexToRgba = (hex, a) => {
    const h = String(hex).replace('#','');
    const n = parseInt(h.length === 3 ? h.split('').map(x=>x+x).join('') : h, 16);
    return 'rgba(' + ((n>>16)&255) + ',' + ((n>>8)&255) + ',' + (n&255) + ',' + a + ')';
  };

  function updateColorHint(scope, p, ci){
    const multi = p.colors.length > 1;
    const hint = scope === 'hero' ? $('#colorHint') : $('#modalColorHint');
    if(!hint) return;
    hint.classList.toggle('single', !multi);
    const arrows = hint.querySelector('.color-hint-arrows');
    const text = hint.querySelector('.color-hint-text');
    if(multi){
      if(arrows) arrows.textContent = '←→';
      if(text) text.textContent = 'Desliza para cambiar el color';
      hint.setAttribute('aria-label', 'Desliza o toca para cambiar el color de la prenda');
    } else {
      if(arrows) arrows.textContent = '•';
      if(text) text.textContent = 'Tono único · pregunta por más tonos';
      hint.setAttribute('aria-label', 'Preguntar por más tonos por WhatsApp');
    }
    if(scope === 'hero'){
      const count = $('#heroColorCount');
      if(count) count.textContent = (ci + 1) + ' / ' + p.colors.length;
    }
  }

  function askMoreColors(p){
    const msg = 'Hola PAOUTFIT, me gusta ' + p.name + ' (Ref. ' + p.ref + '). ¿Tienen más tonos disponibles? 🩷';
    window.open(waLink(msg), '_blank');
    toast('Abriendo WhatsApp de PAOUTFIT…');
  }

  let toastTimer;
  function toast(msg){
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(()=>t.classList.remove('show'), 3200);
  }
  function pulseBtn(btn, text, ms){
    if(!btn) return;
    const orig = btn.dataset.orig || btn.innerHTML;
    btn.dataset.orig = orig;
    btn.innerHTML = text;
    setTimeout(()=>{ btn.innerHTML = orig; }, ms || 1400);
  }

  // ===== Hero =====
  const heroEl = $('#inicio'), stage = $('#photoStage'), frame = $('#heroPhotoFrame'), heroImg = $('#heroImg');
  let lastHeroPointer = null, pointerStart = null;

  function buildHero(){
    const rail = $('#heroRail');
    HERO.forEach((p,i)=>{
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'rail-item' + (i === 0 ? ' active' : '');
      btn.innerHTML = '<span class="rail-thumb"><img src="' + imgForColor(p,0) + '" alt="" draggable="false"></span><span class="rail-name">' + esc(p.name) + '</span>';
      btn.setAttribute('aria-label','Ver ' + p.name);
      btn.addEventListener('click', ()=>setHero(i));
      rail.appendChild(btn);
    });
    $('#slideTotal').textContent = String(HERO.length).padStart(2,'0');
    setHero(0, {init:true});
  }

  function runSweep(){
    if(reduceMotion) return;
    const sw = $('#themeSweep');
    sw.classList.remove('run'); void sw.offsetWidth; sw.classList.add('run');
  }

  function animatePhoto(){
    if(reduceMotion) return;
    heroImg.getAnimations().forEach(a=>a.cancel());
    heroImg.animate([
      {opacity:0, transform:'scale(1.05) translateY(8px)', filter:'blur(8px)'},
      {opacity:1, transform:'scale(1) translateY(0)', filter:'blur(0)'}
    ], {duration:620, easing:'cubic-bezier(.16,1,.3,1)', fill:'both'});
  }

  function setHeroColor(ci, opts){
    const p = HERO[state.product];
    state.color = ((ci % p.colors.length) + p.colors.length) % p.colors.length;
    const c = p.colors[state.color];
    const src = imgForColor(p, state.color);
    heroImg.src = src;
    heroImg.alt = p.name + ' color ' + c.name;
    $('#heroColorName').textContent = c.name;
    updateColorHint('hero', p, state.color);
    $$('#heroColors .swatch').forEach((b,k)=>{
      const on = k === state.color;
      b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if(!(opts && opts.init)) animatePhoto();
  }

  function setHero(index, opts){
    opts = opts || {};
    const total = HERO.length;
    index = ((index % total) + total) % total;
    const p = HERO[index];
    const prev = state.product;
    const dir = opts.dir || (index === prev ? 1 : (index > prev ? 1 : -1));
    state.product = index;
    state.color = 0;

    const t = THEMES[p.theme] || THEMES.doll;
    heroEl.style.setProperty('--bg1', t.bg1);
    heroEl.style.setProperty('--bg2', t.bg2);
    heroEl.style.setProperty('--soft', t.soft);
    heroEl.style.setProperty('--accent', t.accent);
    heroEl.style.setProperty('--accent-2', t.accent2);
    heroEl.style.setProperty('--accent-soft', t.soft);

    $('#heroName').innerHTML = titleHtml(p.name);
    $('#heroRef').textContent = 'REF. ' + p.ref;
    $('#heroCat').textContent = p.catLabel;
    $('#heroBadge').textContent = p.best ? 'Best seller' : 'Nueva colección';
    $('#heroDesc').textContent = p.desc;
    $('#heroPrice').textContent = money(p.price);
    $('#heroStamp').classList.toggle('show', !!p.best);
    $('#heroNueva').style.display = p.best ? 'none' : 'inline-block';
    frame.classList.toggle('wide', !!p.wide);
    heroImg.src = imgForColor(p, 0);
    heroImg.alt = p.name + ' color ' + p.colors[0].name;
    $('#slideNum').textContent = String(index + 1).padStart(2,'0');
    $('#slideTotal').textContent = String(total).padStart(2,'0');

    $('#heroColors').innerHTML = p.colors.map((c,ci)=>'<button type="button" class="swatch' + (ci === 0 ? ' active' : '') + '" data-swatch="' + ci + '" style="background:' + c.swatch + '" title="' + esc(c.name) + '" aria-label="Color ' + esc(c.name) + '" aria-pressed="' + (ci === 0 ? 'true' : 'false') + '"></button>').join('');
    $('#heroColorName').textContent = p.colors[0].name;
    updateColorHint('hero', p, 0);

    $$('.rail-item').forEach((el,k)=>el.classList.toggle('active', k === index));
    requestAnimationFrame(()=>{
      const rail = $('#heroRail');
      const active = rail.querySelector('.rail-item.active');
      if(!active) return;
      const left = active.offsetLeft - (rail.clientWidth - active.offsetWidth) / 2;
      rail.scrollTo({left: Math.max(0,left), behavior: (opts.init || reduceMotion) ? 'auto' : 'smooth'});
    });

    if(!opts.init){
      animatePhoto();
      runSweep();
      if(!reduceMotion && frame.animate){
        frame.animate([
          {transform:'translateX(' + (dir * 16) + 'px) translateY(6px) scale(.97)'},
          {transform:'translateX(0) translateY(0) scale(1)'}
        ], {duration:520, easing:'cubic-bezier(.16,1,.3,1)'});
      }
    }
  }

  function initHeroEvents(){
    $('#prevBtn').addEventListener('click', ()=>setHero(state.product - 1, {dir:-1}));
    $('#nextBtn').addEventListener('click', ()=>setHero(state.product + 1, {dir:1}));
    $('#swipeHint').addEventListener('click', ()=>setHero(state.product + 1, {dir:1}));
    if(window.matchMedia('(pointer: coarse)').matches) $('#swipeHint').classList.add('touch');

    $('#heroColors').addEventListener('click', e=>{
      const b = e.target.closest('.swatch');
      if(!b) return;
      setHeroColor(Number(b.dataset.swatch));
    });
    $('#colorHint').addEventListener('click', ()=>{
      const p = HERO[state.product];
      if(p.colors.length > 1) setHeroColor(state.color + 1);
      else askMoreColors(p);
    });
    // deslizar sobre la zona de color (o el botón) para cambiar de tono
    let colorDrag = null, colorDragging = false;
    const colorRow = $('#heroColorRow');
    colorRow.addEventListener('pointerdown', e=>{
      if(e.target.closest('#colorHint')) { colorDrag = null; return; }
      colorDrag = {x:e.clientX, y:e.clientY, id:e.pointerId};
      colorDragging = false;
    });
    colorRow.addEventListener('pointermove', e=>{
      if(!colorDrag || e.pointerId !== colorDrag.id) return;
      const dx = e.clientX - colorDrag.x, dy = e.clientY - colorDrag.y;
      if(!colorDragging && Math.abs(dx) > 26 && Math.abs(dx) > Math.abs(dy)){
        colorDragging = true;
        const p = HERO[state.product];
        if(p.colors.length > 1) setHeroColor(state.color + (dx < 0 ? 1 : -1));
        colorDrag = null;
      }
    });
    colorRow.addEventListener('pointerup', ()=>{ colorDrag = null; colorDragging = false; });
    colorRow.addEventListener('pointercancel', ()=>{ colorDrag = null; colorDragging = false; });

    const stageEl = $('#photoStage');
    // arrastrar / deslizar sobre la foto para cambiar de producto
    stageEl.addEventListener('pointerdown', e=>{
      if(e.target.closest('.arrow')) return;
      pointerStart = {x:e.clientX, y:e.clientY, id:e.pointerId};
    });
    stageEl.addEventListener('pointerup', e=>{
      if(!pointerStart) return;
      const dx = e.clientX - pointerStart.x, dy = e.clientY - pointerStart.y;
      pointerStart = null;
      if(Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) setHero(state.product + (dx < 0 ? 1 : -1), {dir: dx < 0 ? 1 : -1});
    });
    stageEl.addEventListener('pointercancel', ()=>{ pointerStart = null; });

    // inclinación suave con el mouse
    stageEl.addEventListener('pointermove', e=>{
      if(e.pointerType && e.pointerType !== 'mouse') return;
      if(reduceMotion) return;
      const r = stageEl.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - .5) * 2));
      frame.style.transform = 'perspective(900px) rotateY(' + (nx * 5).toFixed(2) + 'deg) rotateX(' + (-ny * 4).toFixed(2) + 'deg) translateY(' + (ny * 4).toFixed(2) + 'px)';
    });
    stageEl.addEventListener('pointerleave', ()=>{ frame.style.transform = ''; });

    document.addEventListener('keydown', e=>{
      if(e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      if($('#productModal').classList.contains('show') || $('#bagOverlay').classList.contains('show')) return;
      const t = e.target;
      if(t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'SELECT')) return;
      if(e.key === 'ArrowRight') setHero(state.product + 1, {dir:1});
      else setHero(state.product - 1, {dir:-1});
    });
  }

  function heroOrderMessage(p, colorName){
    return 'Hola PAOUTFIT, quiero pedir: ' + p.name + ' (Ref. ' + p.ref + ') color ' + colorName + '. ¿Me ayudas con tallas y envío? 🩷';
  }

  function initHeroActions(){
    $('#heroAdd').addEventListener('click', ()=>{
      const p = HERO[state.product];
      const color = colorNameAt(p, state.color);
      addBag(p.id, color, 1);
      toast('✓ ' + p.name + ' · ' + color + ' en tu bolsa');
      pulseBtn($('#heroAdd'), '✓ Añadido', 1300);
    });
    $('#heroWa').addEventListener('click', ()=>{
      const p = HERO[state.product];
      const color = colorNameAt(p, state.color);
      window.open(waLink(heroOrderMessage(p, color)), '_blank');
      toast('Abriendo WhatsApp de PAOUTFIT…');
    });
  }

  // ===== Colección / filtros =====
  let currentFilter = 'all';
  function productImageDefault(p){
    const c = p.colors && p.colors[0];
    return (c && c.img) || p.images[0];
  }
  function filteredProducts(f){
    if(f === 'all') return PRODUCTS;
    if(f === 'best') return PRODUCTS.filter(p=>p.best);
    if(f === 'sets') return PRODUCTS.filter(p=>p.cat === 'sets' || p.cat === 'enterizos');
    return PRODUCTS.filter(p=>p.cat === f);
  }
  function renderGrid(f){
    const grid = $('#productGrid');
    const list = filteredProducts(f || currentFilter);
    grid.innerHTML = list.map(p=>{
      const t = THEMES[p.theme] || THEMES.doll;
      const dots = p.colors.slice(0,6).map(c=>'<span class="mini-dot" style="background:' + c.swatch + '"></span>').join('');
      return '<article class="product-card" data-id="' + p.id + '">' +
        '<button class="card-photo-btn" type="button" data-open="' + p.id + '" aria-label="Ver ' + esc(p.name) + '">' +
          '<div class="card-photo' + (p.wide ? ' wide' : '') + (p.contain ? ' contain' : '') + '" style="--card-bg:' + t.soft + '">' +
            '<img src="' + productImageDefault(p) + '" alt="' + esc(p.name) + '" loading="lazy" draggable="false">' +
            (p.best ? '<span class="stamp">★ BEST SELLER ★</span>' : '') +
          '</div>' +
        '</button>' +
        '<div class="card-info">' +
          '<div class="card-line"><h3>' + esc(p.name) + '</h3><span class="card-ref">REF. ' + p.ref + '</span></div>' +
          '<div class="card-sub">' + esc(p.catLabel) + (dots ? '<span class="mini-dots">' + dots + '</span>' : '') + '</div>' +
          '<div class="card-bottom">' +
            '<span class="card-price">' + money(p.price) + '</span>' +
            '<div class="card-actions"><button class="btn-soft" type="button" data-open="' + p.id + '">Ver y pedir</button><button class="icon-add" type="button" data-quick="' + p.id + '" aria-label="Añadir ' + esc(p.name) + ' a mi bolsa">+</button></div>' +
          '</div>' +
        '</div>' +
      '</article>';
    }).join('');
  }
  function setFilter(f, scroll){
    currentFilter = f;
    $$('#filterChips .chip').forEach(b=>b.classList.toggle('active', b.dataset.filter === f));
    renderGrid(f);
    if(scroll){
      const el = $('#coleccion');
      window.scrollTo({top: el.getBoundingClientRect().top + window.scrollY - 120, behavior: reduceMotion ? 'auto' : 'smooth'});
    }
  }
  function initCatalog(){
    renderGrid('all');
    $('#filterChips').addEventListener('click', e=>{
      const b = e.target.closest('.chip');
      if(!b) return;
      setFilter(b.dataset.filter, false);
    });
    $$('.nav-links a[data-filter-link]').forEach(a=>{
      a.addEventListener('click', e=>{
        e.preventDefault();
        setFilter(a.dataset.filterLink, true);
      });
    });
    $('#productGrid').addEventListener('click', e=>{
      const quick = e.target.closest('[data-quick]');
      if(quick){
        const p = ALL[quick.dataset.quick];
        if(!p) return;
        addBag(p.id, 0, 1);
        toast('✓ ' + p.name + ' · ' + colorNameAt(p,0) + ' en tu bolsa');
        quick.classList.add('added'); quick.textContent = '✓';
        setTimeout(()=>{ quick.classList.remove('added'); quick.textContent = '+'; }, 1100);
        return;
      }
      const open = e.target.closest('[data-open]');
      if(open) openModal(open.dataset.open);
    });
  }

  // ===== Top Aura =====
  const TOP = ALL['topaura'];
  function renderAura(){
    const p = TOP;
    $('#auraSwatches').innerHTML = p.colors.map((c,ci)=>'<button type="button" class="aura-swatch' + (ci === state.auraColor ? ' active' : '') + '" data-aura="' + ci + '" style="background:' + c.swatch + '" title="' + esc(c.name) + '" aria-label="Color ' + esc(c.name) + '"></button>').join('');
    const c = p.colors[state.auraColor];
    $('#auraColorName').textContent = c.name;
    $('#auraAdd').textContent = 'Añadir Top Aura · ' + c.name;
    $('#auraGlow').style.background = hexToRgba(c.swatch, .55);
  }
  function setAuraColor(ci){
    state.auraColor = ((ci % TOP.colors.length) + TOP.colors.length) % TOP.colors.length;
    renderAura();
  }
  function initAura(){
    renderAura();
    $('#auraSwatches').addEventListener('click', e=>{
      const b = e.target.closest('[data-aura]');
      if(b) setAuraColor(Number(b.dataset.aura));
    });
    $('#auraAdd').addEventListener('click', ()=>{
      const c = TOP.colors[state.auraColor];
      addBag('topaura', c.name, 1);
      toast('✓ Top Aura · ' + c.name + ' en tu bolsa');
      pulseBtn($('#auraAdd'), '✓ Añadido', 1300);
    });
    $('#auraWa').addEventListener('click', ()=>{
      const c = TOP.colors[state.auraColor];
      window.open(waLink(heroOrderMessage(TOP, c.name)), '_blank');
      toast('Abriendo WhatsApp de PAOUTFIT…');
    });
  }

  // ===== Modal de producto =====
  const modal = $('#productModal');
  function renderModal(){
    const p = ALL[state.modalId];
    if(!p) return;
    const ci = state.modalColor;
    const c = p.colors[ci] || p.colors[0];
    const colImg = c.img || null;
    let src = p.images[state.modalImgIdx] || p.images[0];
    if(colImg) src = colImg;
    $('#modalImg').src = src;
    $('#modalImg').alt = p.name + ' ' + c.name;
    $('.modal-main-img').classList.toggle('wide', !!p.wide);
    $('.modal-main-img').classList.toggle('contain', !!p.contain);
    $('#modalRef').textContent = 'REF. ' + p.ref + ' · ' + p.catLabel;
    $('#modalName').innerHTML = titleHtml(p.name);
    $('#modalPrice').innerHTML = money(p.price) + ' <span>COP</span>';
    $('#modalDesc').textContent = p.desc;
    $('#modalColorName').textContent = c.name;
    $('#modalColors').innerHTML = p.colors.map((cc,k)=>'<button type="button" class="swatch' + (k === ci ? ' active' : '') + '" data-mcolor="' + k + '" style="background:' + cc.swatch + '" title="' + esc(cc.name) + '" aria-label="Color ' + esc(cc.name) + '"></button>').join('');
    updateColorHint('modal', p, ci);
    $('#modalThumbs').innerHTML = p.images.map((im,k)=>{
      let active = false;
      if(colImg) active = (p.images[k] === colImg);
      else active = (k === state.modalImgIdx);
      return '<button type="button" class="modal-thumb' + (active ? ' active' : '') + '" data-mthumb="' + k + '" aria-label="Ver imagen ' + (k+1) + '"><img src="' + im + '" alt=""></button>';
    }).join('');
  }
  function openModal(id, colorIdx){
    const p = ALL[id];
    if(!p) return;
    state.modalId = id;
    state.modalColor = colorIdx || 0;
    state.modalImgIdx = 0;
    renderModal();
    modal.classList.add('show');
    modal.setAttribute('aria-hidden','false');
    document.body.classList.add('no-scroll');
  }
  function closeModal(){
    modal.classList.remove('show');
    modal.setAttribute('aria-hidden','true');
    if(!$('#bagOverlay').classList.contains('show')) document.body.classList.remove('no-scroll');
  }
  function initModal(){
    $('#modalClose').addEventListener('click', closeModal);
    modal.addEventListener('click', e=>{ if(e.target === modal) closeModal(); });
    $('#modalColors').addEventListener('click', e=>{
      const b = e.target.closest('[data-mcolor]');
      if(!b) return;
      state.modalColor = Number(b.dataset.mcolor);
      const p = ALL[state.modalId];
      const c = p.colors[state.modalColor];
      if(c.img){
        const idx = p.images.indexOf(c.img);
        if(idx >= 0) state.modalImgIdx = idx;
      }
      renderModal();
    });
    function modalAdvanceColor(dir){
      const p = ALL[state.modalId]; if(!p) return;
      if(p.colors.length <= 1){ askMoreColors(p); return; }
      state.modalColor = (state.modalColor + dir + p.colors.length) % p.colors.length;
      const c = p.colors[state.modalColor];
      if(c.img){ const idx = p.images.indexOf(c.img); if(idx >= 0) state.modalImgIdx = idx; }
      else { state.modalImgIdx = 0; }
      renderModal();
    }
    $('#modalColorHint').addEventListener('click', ()=>modalAdvanceColor(1));
    let modalColorDrag = null, modalColorMoved = false;
    const modalColorRow = $('#modalColorRow');
    modalColorRow.addEventListener('pointerdown', e=>{
      if(e.target.closest('#modalColorHint')){ modalColorDrag = null; return; }
      modalColorDrag = {x:e.clientX, y:e.clientY, id:e.pointerId};
      modalColorMoved = false;
    });
    modalColorRow.addEventListener('pointermove', e=>{
      if(!modalColorDrag || e.pointerId !== modalColorDrag.id) return;
      const dx = e.clientX - modalColorDrag.x, dy = e.clientY - modalColorDrag.y;
      if(!modalColorMoved && Math.abs(dx) > 26 && Math.abs(dx) > Math.abs(dy)){
        modalColorMoved = true;
        modalAdvanceColor(dx < 0 ? 1 : -1);
        modalColorDrag = null;
      }
    });
    modalColorRow.addEventListener('pointerup', ()=>{ modalColorDrag = null; modalColorMoved = false; });
    modalColorRow.addEventListener('pointercancel', ()=>{ modalColorDrag = null; modalColorMoved = false; });

    $('#modalThumbs').addEventListener('click', e=>{
      const b = e.target.closest('[data-mthumb]');
      if(!b) return;
      state.modalImgIdx = Number(b.dataset.mthumb);
      const p = ALL[state.modalId];
      const img = p.images[state.modalImgIdx];
      const ci = p.colors.findIndex(c=>c.img === img);
      if(ci >= 0) state.modalColor = ci;
      renderModal();
    });
    $('#modalAdd').addEventListener('click', ()=>{
      const p = ALL[state.modalId];
      if(!p) return;
      const color = colorNameAt(p, state.modalColor);
      addBag(p.id, color, 1);
      toast('✓ ' + p.name + ' · ' + color + ' en tu bolsa');
      pulseBtn($('#modalAdd'), '✓ Añadido', 1300);
    });
    $('#modalWa').addEventListener('click', ()=>{
      const p = ALL[state.modalId];
      if(!p) return;
      const color = colorNameAt(p, state.modalColor);
      window.open(waLink(heroOrderMessage(p, color)), '_blank');
      toast('Abriendo WhatsApp de PAOUTFIT…');
    });
  }

  // ===== Bolsa =====
  const bagOverlay = $('#bagOverlay');
  function bagTotals(){
    let count = 0, total = 0;
    state.bag.forEach(it=>{
      const p = ALL[it.id]; if(!p) return;
      count += it.qty; total += it.qty * p.price;
    });
    return {count, total};
  }
  function updateBagCount(bump){
    const {count} = bagTotals();
    const c = $('#bagCount');
    c.textContent = count;
    if(bump){ c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }
  }
  function addBag(id, color, qty){
    const p = ALL[id];
    if(!p) return;
    const colorName = color || p.colors[0].name;
    const existing = state.bag.find(it=>it.id === id && it.color === colorName);
    if(existing) existing.qty += (qty || 1);
    else state.bag.push({id, color:colorName, qty: qty || 1});
    updateBagCount(true);
  }
  function renderBag(){
    const box = $('#bagItems');
    if(!state.bag.length){
      box.innerHTML = '<p class="bag-empty">Tu bolsa está vacía. Explora la colección y elige tu outfit favorito. 🩷</p>';
    } else {
      box.innerHTML = state.bag.map((it,idx)=>{
        const p = ALL[it.id]; if(!p) return '';
        const c = p.colors.find(cc=>cc.name === it.color);
        const img = (c && c.img) || p.images[0];
        return '<div class="bag-item" data-idx="' + idx + '">' +
          '<div class="bag-thumb"><img src="' + img + '" alt="' + esc(p.name) + '"></div>' +
          '<div class="bag-info"><strong>' + esc(p.name) + '</strong><small>Color: ' + esc(it.color) + ' · Ref. ' + p.ref + '</small><span class="bag-line-price">' + money(p.price * it.qty) + '</span></div>' +
          '<div class="bag-side"><div class="bag-qty"><button type="button" data-bag-act="minus" data-idx="' + idx + '" aria-label="Quitar uno">−</button><span>' + it.qty + '</span><button type="button" data-bag-act="plus" data-idx="' + idx + '" aria-label="Agregar uno">+</button></div><button type="button" class="bag-remove" data-bag-act="remove" data-idx="' + idx + '">Quitar</button></div>' +
        '</div>';
      }).join('');
    }
    const {count,total} = bagTotals();
    $('#bagTotal').textContent = money(total);
    $('#bagSend').disabled = count === 0;
  }
  function openBag(){
    renderBag();
    updateBagCount(false);
    bagOverlay.classList.add('show');
    bagOverlay.setAttribute('aria-hidden','false');
    document.body.classList.add('no-scroll');
  }
  function closeBag(){
    bagOverlay.classList.remove('show');
    bagOverlay.setAttribute('aria-hidden','true');
    if(!modal.classList.contains('show')) document.body.classList.remove('no-scroll');
  }
  function initBag(){
    $('#bagBtn').addEventListener('click', openBag);
    $('#bagClose').addEventListener('click', closeBag);
    bagOverlay.addEventListener('click', e=>{ if(e.target === bagOverlay) closeBag(); });
    $('#bagItems').addEventListener('click', e=>{
      const b = e.target.closest('[data-bag-act]');
      if(!b) return;
      const idx = Number(b.dataset.idx);
      const it = state.bag[idx];
      if(!it) return;
      if(b.dataset.bagAct === 'plus') it.qty++;
      else if(b.dataset.bagAct === 'minus'){ it.qty--; if(it.qty <= 0) state.bag.splice(idx,1); }
      else if(b.dataset.bagAct === 'remove') state.bag.splice(idx,1);
      updateBagCount(true); renderBag();
    });
    $('#bagSend').addEventListener('click', ()=>{
      if(!state.bag.length){ toast('Tu bolsa está vacía. Elige tu outfit favorito primero. 🩷'); return; }
      let msg = 'Hola PAOUTFIT, quiero hacer este pedido:\n\n';
      let total = 0;
      state.bag.forEach(it=>{
        const p = ALL[it.id]; if(!p) return;
        total += p.price * it.qty;
        msg += '• ' + it.qty + 'x ' + p.name + ' (Ref. ' + p.ref + ') · Color: ' + it.color + ' — ' + money(p.price * it.qty) + '\n';
      });
      const note = $('#bagNote').value.trim();
      msg += '\nTotal: ' + money(total);
      if(note) msg += '\nTalla / observaciones: ' + note;
      msg += '\n\n¿Me ayudan a coordinar tallas, envío y pago? 🩷';
      const url = waLink(msg);
      const win = window.open(url, '_blank');
      const done = $('#bagDone'), fb = $('#bagFallback'), btn = $('#bagSend');
      fb.href = url; fb.classList.add('show'); done.textContent = 'Se abrió WhatsApp con tu pedido. Envíalo para confirmar. 🩷'; done.classList.add('show');
      btn.disabled = true; btn.textContent = 'Pedido listo ✓';
      if(!win){
        done.textContent = 'No se abrió WhatsApp automáticamente. Toca el enlace de abajo para enviar tu pedido.';
        setTimeout(()=>{ btn.disabled = false; btn.textContent = 'Enviar pedido por WhatsApp'; }, 2600);
        return;
      }
      setTimeout(()=>{
        closeBag();
        state.bag = [];
        $('#bagNote').value = '';
        updateBagCount(true); renderBag();
        done.classList.remove('show'); fb.classList.remove('show');
        btn.disabled = false; btn.textContent = 'Enviar pedido por WhatsApp';
      }, 3200);
    });
    document.addEventListener('keydown', e=>{
      if(e.key !== 'Escape') return;
      if(bagOverlay.classList.contains('show')) closeBag();
      else if(modal.classList.contains('show')) closeModal();
    });
  }

  // ===== Cinta (JS para que se mueva igual en celular) =====
  function initTicker(){
    const track = document.querySelector('.ticker-track');
    if(!track) return;
    const group = track.querySelector('.ticker-group');
    if(!group) return;
    let x = 0, half = 0, last = performance.now();
    const measure = ()=>{ half = group.getBoundingClientRect().width; };
    measure();
    if(document.fonts && document.fonts.ready) document.fonts.ready.then(measure).catch(()=>{});
    window.addEventListener('resize', measure, {passive:true});
    window.addEventListener('load', measure);
    const speed = 62;
    function frame(now){
      const dt = Math.min((now - last) / 1000, .05);
      last = now;
      if(half > 0){
        x -= speed * dt;
        if(-x >= half) x += half;
        track.style.transform = 'translate3d(' + x.toFixed(2) + 'px,0,0)';
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // ===== Subir al principio =====
  function initToTop(){
    const btn = $('#toTop');
    const onScroll = ()=>btn.classList.toggle('show', window.scrollY > 420);
    window.addEventListener('scroll', onScroll, {passive:true});
    btn.addEventListener('click', ()=>window.scrollTo({top:0, behavior: reduceMotion ? 'auto' : 'smooth'}));
    onScroll();
  }

  // ===== Inicio =====
  function init(){
    initTicker();
    buildHero();
    initHeroEvents();
    initHeroActions();
    initCatalog();
    initAura();
    initModal();
    initBag();
    initToTop();
    updateBagCount(false);
    renderBag();
    $('#year').textContent = new Date().getFullYear();
  }
  if(document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
