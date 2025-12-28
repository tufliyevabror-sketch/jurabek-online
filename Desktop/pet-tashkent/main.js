import { loadNavbar } from "./components/navbar.js";
import { loadHome } from "./pages/home.js";

// app root
const app = document.getElementById('app');

let animals = [];
let shelters = [
  {id:'s-1', name:'Приют Ташкент 1', address:'Ташкент, Янгиабад', phone:'+998901234567', url:'https://example-shelter1.test'},
  {id:'s-2', name:'Приют Ташкент 2', address:'Ташкент, Мирзо-Улугбек', phone:'+998909876543', url:'https://example-shelter2.test'}
];

// load animals.json
async function loadData(){
  try{
    const res = await fetch('./animals.json');
    animals = await res.json();
  }catch(e){
    console.error('Не удалось загрузить animals.json', e);
    animals = [];
  }
}
await loadData();

// language (very simple)
let lang = localStorage.getItem('pt_lang') || 'ru';
function getLang(){ return lang; }
function setLang(v){ lang = v; localStorage.setItem('pt_lang', v); render(); }

// auth modal
const auth = AuthModal();
document.body.appendChild(auth.el);

// map overlay
const mapOverlay = MapOverlay(()=>shelters);
document.body.appendChild(mapOverlay.el);

// chat bot
const chat = ChatBot(()=>animals);
document.body.appendChild(chat);

// navbar
function onNavigate(route){
  location.hash = route === 'home' ? '' : route;
}
const navEl = Navbar(()=>auth.open(), onNavigate, getLang, setLang);
document.body.prepend(navEl);

// router/render
function clearApp(){ app.innerHTML = ''; }

// pet modal (detail)
function openPetModal(pet){
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.style.cssText = `
    position:fixed;
    inset:0;
    background:rgba(2,6,23,0.45);
    display:flex;
    align-items:center;
    justify-content:center;
    z-index:60;
  `;
  backdrop.innerHTML = `
    <div class="modal" style="background:white;padding:18px;border-radius:12px;box-shadow:0 20px 40px rgba(2,6,23,0.3);max-width:760px;width:92%;">
      <h3>Детали питомца</h3>
      <div style="display:flex;gap:12px">
        <img src="${pet.image}" alt="${pet.name.ru}" style="width:220px;height:160px;object-fit:cover;border-radius:8px"/>
        <div style="flex:1">
          <h4>${pet.name.ru}</h4>
          <div class="small">${pet.breed.ru} · ${pet.age} · ${pet.weight}</div>
          <p style="margin-top:10px">${pet.description.ru}</p>
          <div style="margin-top:8px"><button class="btn" id="contact-owner">Связаться</button> <span style="margin-left:8px" class="badge">${pet.status}</span></div>
        </div>
      </div>
      <div style="margin-top:12px;text-align:right"><button id="close-pet" class="small-link">Закрыть</button></div>
    </div>
  `;
  backdrop.querySelector('#close-pet').addEventListener('click', ()=>backdrop.remove());
  backdrop.querySelector('#contact-owner').addEventListener('click', ()=>{ alert('Форма связи (демо)'); });
  document.body.appendChild(backdrop);
}

// render function
function render(){
  clearApp();
  const route = location.hash.replace('#','');
  if(route.startsWith('pet=')){
    // open pet modal
    const id = route.split('=')[1];
    const pet = animals.find(p=>p.id===id);
    if(pet){ openPetModal(pet); }
    // show home below
    location.hash = '';
  }
  if(!route || route === ''){
    // home
    const home = loadHome(animals, ()=>auth.open(), ()=>mapOverlay.open());
    app.appendChild(home.root);
    // mount carousel
    const carousel = Carousel(animals, (p)=> openPetModal(p));
    home.carouselMount.appendChild(carousel);
    return;
  }
  if(route === 'docs'){
    const d = DocsPage();
    app.appendChild(d);
    return;
  }
  if(route === 'dashboard'){
    const db = Dashboard(()=>animals);
    app.appendChild(db);
    return;
  }
}

// hash change
window.addEventListener('hashchange', render);

// initial render
render();

// small footer injection
const footer = document.createElement('div');
footer.className = 'footer container';
footer.innerHTML = `
  <div>
    <strong>Pet Tashkent</strong>
    <div class="small">Платформа для животных — демо. Все данные тестовые.</div>
    <div style="margin-top:8px"><span class="small-link" id="open-map-link">Открыть карту</span></div>
  </div>
  <div>
    <div class="small">Приюты:</div>
    <div class="small">+998 90 123 4567</div>
    <div class="small">+998 90 987 6543</div>
  </div>
`;
document.body.appendChild(footer);
document.getElementById('open-map-link').addEventListener('click', ()=>mapOverlay.open());

// quick hash link handler for chat results
document.body.addEventListener('click', (e)=>{
  if(e.target.matches('[data-pet]')){
    const id = e.target.dataset.pet;
    location.hash = `pet=${id}`;
    e.preventDefault();
  }
});
