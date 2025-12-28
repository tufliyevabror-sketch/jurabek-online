// Local mock chatbot. Finds pet by name and replies. Minimal local history.
export function ChatBot(getAnimals) {
  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <div class="chat-toggle">
      <button class="btn" id="chat-toggle-btn">💬</button>
    </div>
  `;
  const chatWindow = document.createElement('div');
  chatWindow.className = 'chat-window';
  chatWindow.style.display = 'none';
  chatWindow.innerHTML = `
    <div class="chat-header">Pet Tashkent — помощник</div>
    <div class="chat-messages" id="chat-messages"></div>
    <div class="chat-input">
      <input class="input" id="chat-text" placeholder="Спроси про питомца или сайт..." />
      <button class="btn" id="chat-send">Send</button>
    </div>
  `;
  wrapper.appendChild(chatWindow);

  // toggle
  wrapper.querySelector('#chat-toggle-btn').addEventListener('click', ()=>{
    chatWindow.style.display = chatWindow.style.display === 'none' ? 'flex' : 'none';
  });

  function append(role, text){
    const box = document.createElement('div');
    box.style.margin = '6px 0';
    box.innerHTML = `<b>${role}</b>: <div>${text}</div>`;
    wrapper.querySelector('#chat-messages').appendChild(box);
    wrapper.querySelector('#chat-messages').scrollTop = wrapper.querySelector('#chat-messages').scrollHeight;
  }

  // send handler: simple logic — if contains pet name -> return link; else canned answers
  wrapper.querySelector('#chat-send').addEventListener('click', async ()=>{
    const txt = wrapper.querySelector('#chat-text').value.trim();
    if(!txt) return;
    append('You', txt);
    wrapper.querySelector('#chat-text').value = '';
    const animals = getAnimals();
    // find by name (ru/en) fuzzy: lowercase includes
    const q = txt.toLowerCase();
    const found = animals.find(p => (p.name.ru && p.name.ru.toLowerCase().includes(q)) || (p.name.en && p.name.en.toLowerCase().includes(q)));
    if(found){
      const link = `#pet=${found.id}`;
      append('Bot', `Нашёл питомца: <a class="small-link" href="${link}" data-pet="${found.id}">${found.name.ru} — ${found.breed.ru}</a>`);
      // attach click
      setTimeout(()=>{ wrapper.querySelector(`[data-pet="${found.id}"]`)?.addEventListener('click', (e)=>{ e.preventDefault(); location.hash = `pet=${found.id}`; }) }, 50);
      return;
    }
    // otherwise canned replies — confined to site topics
    if(q.includes('донат')||q.includes('пожертв')){
      append('Bot', 'Вы можете сделать донат через форму "Донат" в подвале сайта. Это mock-форма в демо.');
      return;
    }
    if(q.includes('как') || q.includes('что')){
      append('Bot', 'Pet Tashkent — площадка для размещения объявлений о питомцах: продажа, временный уход, отдача. Справка — в разделе Документация.');
      return;
    }
    // fallback
    append('Bot', 'Извини, я помогаю только по вопросам, связанным с Pet Tashkent (питомцы, заявки, донаты, карта). Попробуй назвать имя питомца или слово "донат".');
  });

  return wrapper;
}
