// Carousel: получает массив питомцев, onOpen(pet)
export function Carousel(pets = [], onOpen) {
  const wrap = document.createElement('div');
  wrap.className = 'card';
  wrap.style.overflow = 'hidden';
  const viewport = document.createElement('div');
  viewport.className = 'carousel-viewport';
  wrap.appendChild(viewport);

  // render duplicated list for seamless loop
  function renderList() {
    viewport.innerHTML = '';
    const list = [...pets, ...pets];
    for (let p of list) {
      const item = document.createElement('div');
      item.className = 'pet-card';
      item.innerHTML = `
        <img src="${p.image}" alt="${p.name.ru || p.name.en}">
        <div class="meta">
          <h4>${p.name.ru}</h4>
          <div class="sub">${p.breed.ru} · ${p.age}</div>
        </div>
      `;
      item.addEventListener('click', ()=>onOpen(p));
      viewport.appendChild(item);
    }
  }
  renderList();

  // simple auto-scroll
  let pos = 0;
  let raf;
  const speed = 0.35;
  function loop(){
    pos += speed;
    viewport.scrollLeft = pos;
    if (pos > viewport.scrollWidth / 2) pos = 0;
    raf = requestAnimationFrame(loop);
  }
  raf = requestAnimationFrame(loop);
  viewport.addEventListener('mouseenter', ()=> cancelAnimationFrame(raf));
  viewport.addEventListener('mouseleave', ()=> raf = requestAnimationFrame(loop));

  return wrap;
}
