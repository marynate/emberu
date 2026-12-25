/* Progressive enhancement: native pages remain usable without JavaScript. */
(() => {
  const make = (tag, cls, text) => {const e=document.createElement(tag); if(cls)e.className=cls;if(text)e.textContent=text;return e;};
  const button=(label,action)=>{const e=make('button','',label);e.type='button';e.addEventListener('click',action);return e;};
  let lightbox;
  function zoom(img) {
    if(!lightbox){lightbox=make('dialog','studio-lightbox');const close=button('Close',()=>lightbox.close());lightbox.append(close,make('img'),make('p'));lightbox.addEventListener('click',e=>{if(e.target===lightbox)lightbox.close()});document.body.append(lightbox);}
    const target=lightbox.querySelector('img');target.src=img.currentSrc||img.src;target.alt=img.alt;lightbox.querySelector('p').textContent=img.alt;lightbox.showModal();
  }
  function init(){
    document.querySelectorAll('.emberu-home:not([data-enhanced])').forEach(home=>{
      home.dataset.enhanced='true';
      const watch=home.querySelector('.emberu-watch'),dialog=home.querySelector('.emberu-trailer');
      if(!watch||!dialog||typeof dialog.showModal!=='function')return;
      const video=dialog.querySelector('video'),close=dialog.querySelector('.emberu-trailer-close');
      watch.addEventListener('click',e=>{e.preventDefault();dialog.showModal();close.focus();});
      close.addEventListener('click',()=>dialog.close());
      dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
      dialog.addEventListener('close',()=>{video.pause();watch.focus();});
    });
    document.querySelectorAll('.studio-stage:not([data-enhanced])').forEach(stage=>{
      stage.dataset.enhanced='true';
      const frames=[...stage.querySelectorAll('.studio-frame')];if(frames.length!==2)return;
      const controls=make('div','studio-stage-controls');const set=i=>{stage.dataset.mode=i===2?'split':'single';frames.forEach((f,n)=>f.hidden=i!==2&&n!==i);buttons.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===i)))};
      const buttons=[button('01 · Before',()=>set(0)),button('02 · Live Preview',()=>set(1)),button('Split Compare',()=>set(2))];buttons[2].className='studio-split-button';
      controls.append(...buttons,make('span','studio-spacer'),button('Full view',()=>zoom(frames.find(f=>!f.hidden).querySelector('img'))));
      stage.prepend(controls);set(0);
    });
    document.querySelectorAll('.studio-catalog:not([data-enhanced])').forEach(grid=>{
      grid.dataset.enhanced='true';
      const cards=[...grid.querySelectorAll('.studio-card')];if(!cards.length)return;
      const bar=make('div','studio-catalog-controls'), groups=['All',...new Set(cards.map(c=>c.dataset.group))];
      let active='All';const search=make('input');search.type='search';search.placeholder='Filter catalog';search.setAttribute('aria-label','Filter catalog');
      const count=make('span','studio-count');count.setAttribute('aria-live','polite');
      const render=()=>{let n=0;cards.forEach(c=>{c.hidden=!(active==='All'||c.dataset.group===active)||!c.textContent.toLowerCase().includes(search.value.toLowerCase());if(!c.hidden)n++;});buttons.forEach((b,i)=>b.setAttribute('aria-pressed',String(groups[i]===active)));count.textContent=n+' of '+cards.length+' shown';};
      const buttons=groups.map(g=>button(g,()=>{active=g;render()}));search.addEventListener('input',render);bar.append(...buttons,make('span','studio-spacer'),search,count);grid.before(bar);render();
    });
    document.querySelectorAll('.md-content img:not([data-zoom])').forEach(img=>{
      if(img.closest('a,button')||img.naturalWidth&&img.naturalWidth<300)return;img.dataset.zoom='true';const b=make('button','studio-image-button');b.type='button';b.setAttribute('aria-label','Enlarge '+(img.alt||'image'));img.before(b);b.append(img);b.addEventListener('click',()=>zoom(img));
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
  if(typeof document$!=='undefined')document$.subscribe(init);
})();
