// простой navbar — экспорт функции, возвращает DOM элемент
export function Navbar(onOpenAuth, onNavigate, getLang, setLang) {
  const el = document.createElement('div');
  el.className = 'header';
  el.innerHTML = `
    <div class="container" style="display:flex;align-items:center;justify-content:space-between">
      <div style="display:flex;align-items:center;gap:16px">
        <div class="logo">Pet Tashkent</div>
        <nav class="nav">
          <a href="#" data-nav="home">Домой</a>
          <a href="#" data-nav="docs">Документация</a>
          <a href="#" data-nav="dashboard">Дашборд</a>
        </nav>
      </div>
      <div style="display:flex;align-items:center;gap:10px">
        <select class="select" id="lang-select">
          <option value="ru">Русский</option>
          <option value="uz_cyrl">Ўзбек (кирил)</option>
          <option value="uz_lat">O'zbek (lotin)</option>
          <option value="en">English</option>
        </select>
        <button class="btn" id="auth-btn">Login / Register</button>
      </div>
    </div>
  `;
  el.querySelectorAll('[data-nav]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      e.preventDefault();
      onNavigate(a.dataset.nav);
    });
  });
  el.querySelector('#auth-btn').addEventListener('click', ()=>onOpenAuth());
  const sel = el.querySelector('#lang-select');
  sel.value = getLang();
  sel.addEventListener('change', ()=>{ setLang(sel.value); });
  return el;
}
