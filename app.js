(() => {
  'use strict';
  const cfg = window.BUILDER_WRAPPED;
  if (!cfg || !Array.isArray(cfg.slides)) {
    document.body.innerHTML = '<main style="padding:2rem;color:white">Missing or invalid data.js.</main>';
    return;
  }
  const safe = value => String(value ?? '').replace(/[&<>'"]/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[ch]));
  const htmlText = value => safe(value).replace(/\n/g, '<br>');
  document.title = `${cfg.person.name} — ${cfg.year} Builder Wrapped`;
  document.querySelector('#brand').textContent = `${cfg.person.name.toUpperCase()} · BUILDER WRAPPED`;
  if (cfg.theme) Object.entries(cfg.theme).forEach(([key,val]) => document.documentElement.style.setProperty(`--${key}`, val));

  const renderCards = items => `<div class="cards">${items.map((x,i)=>`<article class="card ${safe(x.style || (i===0?'lime':i===1?'pink':''))}"><h3>${safe(x.title)}</h3><p>${safe(x.text)}</p></article>`).join('')}</div>`;
  const renderList = items => `<div class="list">${items.map(x=>`<div class="list-item">${safe(x)}</div>`).join('')}</div>`;
  const renderChips = items => `<div class="chips">${items.map(x=>`<span class="chip">${safe(x)}</span>`).join('')}</div>`;
  const renderSlide = (s,i) => {
    const common = `<div class="eyebrow">${safe(s.eyebrow || '')}</div><h2>${htmlText(s.title)}</h2>${s.body?`<p class="lead">${safe(s.body)}</p>`:''}`;
    let inner = '';
    if (s.type === 'cover') inner = `<div class="grid"><div><div class="eyebrow">${safe(cfg.year)} Builder Wrapped</div><h1>${htmlText(s.title)}</h1><p class="lead">${safe(s.body)}</p><span class="pill">${safe(cfg.person.tagline)}</span></div><div class="portrait-wrap"><img class="portrait" src="${safe(cfg.person.photo)}" alt="Portrait or avatar of ${safe(cfg.person.name)}"><div class="sticker">${safe(cfg.person.name)} ✦</div></div></div>`;
    else if (s.type === 'cards') inner = `<div class="content">${common}${renderCards(s.items || [])}</div>`;
    else if (s.type === 'feature') inner = `<div class="grid"><div>${common}${s.badge?`<span class="pill">${safe(s.badge)}</span>`:''}</div><div class="feature">${renderList(s.items || [])}</div></div>`;
    else if (s.type === 'chips') inner = `<div class="content">${common}${renderChips(s.items || [])}${s.note?`<p class="note">${safe(s.note)}</p>`:''}</div>`;
    else if (s.type === 'quote') inner = `<div class="content"><div class="eyebrow">${safe(s.eyebrow || '')}</div><p class="quote">${htmlText(s.title)}</p>${s.body?`<p class="lead">${safe(s.body)}</p>`:''}</div>`;
    else inner = `<div class="content">${common}</div>`;
    return `<section class="slide theme-${safe(s.theme || 'cream')}${i===0?' active':''}" aria-label="${safe(s.label || s.title)}">${inner}</section>`;
  };

  const deck = document.querySelector('#deck');
  deck.innerHTML = cfg.slides.map(renderSlide).join('');
  const slides = [...document.querySelectorAll('.slide')], next = document.querySelector('#next'), prev = document.querySelector('#prev'), bar = document.querySelector('#progressBar'), count = document.querySelector('#count'), dots = document.querySelector('#dots'), live = document.querySelector('#announcement');
  let index = 0, touchX = 0;
  slides.forEach((_,i)=>{const b=document.createElement('button');b.className='dot'+(i===0?' active':'');b.type='button';b.setAttribute('aria-label',`Go to slide ${i+1}`);b.addEventListener('click',()=>show(i));dots.appendChild(b)});
  function show(n){index=Math.max(0,Math.min(n,slides.length-1));slides.forEach((s,i)=>{s.classList.toggle('active',i===index);s.setAttribute('aria-hidden',i===index?'false':'true')});[...dots.children].forEach((d,i)=>d.classList.toggle('active',i===index));bar.style.width=`${(index+1)/slides.length*100}%`;count.textContent=`${index+1} / ${slides.length}`;prev.disabled=index===0;next.textContent=index===slides.length-1?'Replay ↻':'Next →';live.textContent=`Slide ${index+1} of ${slides.length}: ${slides[index].getAttribute('aria-label')}`;history.replaceState(null,'',`#${index+1}`)}
  next.addEventListener('click',()=>show(index===slides.length-1?0:index+1)); prev.addEventListener('click',()=>show(index-1));
  addEventListener('keydown',e=>{if(['ArrowRight','PageDown',' '].includes(e.key)&&!(e.key===' '&&e.target.closest&&e.target.closest('button'))){e.preventDefault();show(index===slides.length-1?0:index+1)}if(['ArrowLeft','PageUp'].includes(e.key)){e.preventDefault();show(index-1)}if(e.key==='Home')show(0);if(e.key==='End')show(slides.length-1)});
  document.addEventListener('touchstart',e=>touchX=e.changedTouches[0].screenX,{passive:true}); document.addEventListener('touchend',e=>{const dx=e.changedTouches[0].screenX-touchX;if(Math.abs(dx)>55)show(index+(dx<0?1:-1))},{passive:true});
  const hash=Number(location.hash.slice(1)); show(Number.isFinite(hash)&&hash>0?hash-1:0);
})();
