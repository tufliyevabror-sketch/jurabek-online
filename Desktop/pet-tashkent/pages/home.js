export function HomePage(animals, openAuth, openMap) {
  const root = document.createElement('div');
  root.className = 'container';

  const hero = document.createElement('div');
  hero.className = 'hero';
  hero.innerHTML = `
    <div style="flex:1">
      <h1>Pet Tashkent</h1>
      <p>Добро пожаловать — платформа для размещения животных: продажа, временный уход, отдача бесплатно и донаты приютам.</p>
      <div style="margin-top:12px">
        <button class="btn" id="open-auth">Login / Register</button>
        <button class="btn" id="open-map" style="background:var(--accent);margin-left:8px">Карта приютов</button>
      </div>
    </div>
  `;
  root.appendChild(hero);

  // carousel container placeholder
  const carouselWrap = document.createElement('div');
  carouselWrap.style.marginTop = '18px';
  root.appendChild(carouselWrap);

  // docs quick link and animals grid
  const docsCard = document.createElement('div');
  docsCard.className = 'card';
  docsCard.style.marginTop = '18px';
  docsCard.innerHTML = `<h3>Документация</h3><p class="small">Описание работы сайта, правила размещения, политика конфиденциальности и FAQ.</p><a class="small-link" href="#docs">Открыть документацию</a>`;
  root.appendChild(docsCard);

  // small featured list (first 6)
  const featured = document.createElement('div');
  featured.style.marginTop = '18px';
  featured.innerHTML = `<h3>Небольшая подборка</h3>`;
  const row = document.createElement('div');
  row.style.display='flex';row.style.gap='12px';row.style.flexWrap='wrap';
  animals.slice(0,6).forEach(p=>{
    const c = document.createElement('div'); c.className='pet-card'; c.style.width='180px';
    c.innerHTML = `<img src="${p.image}"><div class="meta"><h4>${p.name.ru}</h4><div class="sub">${p.breed.ru} · ${p.age}</div></div>`;
    c.addEventListener('click', ()=> location.hash = `pet=${p.id}`);
    row.appendChild(c);
  });
  featured.appendChild(row);
  root.appendChild(featured);

  // events for buttons
  root.querySelector('#open-auth').addEventListener('click', ()=>openAuth());
  root.querySelector('#open-map').addEventListener('click', ()=>openMap());

  // return nodes needed to place carousel externally
  return {root, carouselMount: carouselWrap};
}
