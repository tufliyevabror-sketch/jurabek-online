// Dashboard: search + results (uses animals.json)
export function Dashboard(getAnimals) {
  const root = document.createElement('div');
  root.className = 'container';
  root.innerHTML = `
    <h2>Дашборд</h2>
    <div class="card" style="padding:12px;margin-bottom:12px">
      <input class="input" id="db-search" placeholder="Поиск питомца (напр. 'овчарка' или имя)"/>
      <div style="margin-top:8px"><small class="small">Поддерживается простая автокоррекция: 'авчарки' → 'овчарка'</small></div>
    </div>
    <div id="db-results" class="card" style="padding:12px"></div>
  `;

  const input = root.querySelector('#db-search');
  const results = root.querySelector('#db-results');

  function renderList(list){
    results.innerHTML = '';
    if(list.length === 0){ results.innerHTML = '<div class="small">Ничего не найдено — попробуйте другое слово.</div>'; return; }
    const row = document.createElement('div'); row.style.display='flex'; row.style.flexWrap='wrap'; row.style.gap='12px';
    list.forEach(p=>{
      const c = document.createElement('div');
      c.className = 'pet-card';
      c.style.width = '180px';
      c.innerHTML = `<img src="${p.image}" alt="${p.name.ru}"><div class="meta"><h4>${p.name.ru}</h4><div class="sub">${p.breed.ru} · ${p.age}</div></div>`;
      c.addEventListener('click', ()=> location.hash = `pet=${p.id}`);
      row.appendChild(c);
    });
    results.appendChild(row);
  }

  // simple fuzzy: substring + small mapping
  input.addEventListener('input', (e)=>{
    const q = e.target.value.trim().toLowerCase();
    const animals = getAnimals();
    if(!q){ renderList([]); return; }
    const mapping = {'авчарки':'овчарка','авчарка':'овчарка'};
    let list = animals.filter(p=>{
      const fields = [p.name.ru, p.name.en, p.breed.ru, p.breed.en, (p.tags||[]).join(' ')].join(' ').toLowerCase();
      return fields.includes(q) || fields.includes(mapping[q] || '');
    });
    // if none, try character-distance naive (chars intersection)
    if(list.length === 0){
      list = animals.filter(p=>{
        const fields = [p.name.ru, p.breed.ru, p.tags.join(' ')].join(' ').toLowerCase();
        const common = q.split('').filter(ch => fields.includes(ch)).length;
        return common >= Math.max(2, Math.floor(q.length/2));
      }).slice(0,10);
    }
    renderList(list);
  });

  return root;
}
