(function(){
  const dlg = document.getElementById('viewer');
  const img = document.getElementById('viewerImg');
  const titleEl = document.getElementById('viewerTitle');
  const openNewTab = document.getElementById('openNewTab');

  function openViewer(src, title){
    img.src = src;
    img.alt = title;
    titleEl.textContent = title;
    openNewTab.href = src;
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else window.open(src, '_blank', 'noopener'); // fallback
  }

  // Hotspots on the big image
  document.querySelectorAll('.hotspot').forEach(a=>{
    a.addEventListener('click', (e)=>{
      e.preventDefault();
      openViewer(a.dataset.img, a.dataset.title);
    });
  });

  // Cards
  document.querySelectorAll('.card__btn').forEach(btn=>{
    btn.addEventListener('click', ()=>{
      openViewer(btn.dataset.img, btn.dataset.title);
    });
  });

  // Allow linking like #capX
  function openFromHash(){
    const hash = (location.hash || '').replace('#','');
    if(!hash) return;
    const item = (window.__CAPACITES__ || []).find(x=>x.id === hash);
    if(item) openViewer(item.img, item.title);
  }
  window.addEventListener('hashchange', openFromHash);
  openFromHash();
})();