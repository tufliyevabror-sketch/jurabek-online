// Auth modal: simple login/register mock
export function AuthModal() {
  const backdrop = document.createElement('div');
  backdrop.className = 'modal-backdrop';
  backdrop.style.display = 'none';
  backdrop.innerHTML = `
    <div class="modal">
      <h3>Вход / Регистрация</h3>
      <div class="flex" style="gap:12px">
        <div style="flex:1">
          <h4>Вход</h4>
          <input class="input" id="login-email" placeholder="Email" />
          <input class="input" id="login-pass" placeholder="Пароль" type="password" style="margin-top:8px"/>
          <div style="margin-top:8px"><button class="btn" id="login-btn">Войти</button></div>
        </div>
        <div style="flex:1">
          <h4>Регистрация</h4>
          <input class="input" id="reg-email" placeholder="Email" />
          <input class="input" id="reg-pass" placeholder="Пароль" type="password" style="margin-top:8px"/>
          <div style="margin-top:8px"><button class="btn" id="reg-btn">Зарегистрироваться</button></div>
        </div>
      </div>
      <div style="margin-top:12px;text-align:right"><button id="close-auth" class="small-link">Закрыть</button></div>
    </div>
  `;
  backdrop.querySelector('#close-auth').addEventListener('click', ()=>backdrop.style.display = 'none');

  // simple mock handlers (store in localStorage)
  backdrop.querySelector('#reg-btn').addEventListener('click', ()=>{
    const email = backdrop.querySelector('#reg-email').value.trim();
    const pass = backdrop.querySelector('#reg-pass').value;
    if(!email || pass.length < 6){ alert('Введите корректные данные (пароль >=6)'); return; }
    const users = JSON.parse(localStorage.getItem('pt_users') || '[]');
    users.push({email,pass, id: 'u-'+Date.now()});
    localStorage.setItem('pt_users', JSON.stringify(users));
    alert('Регистрация успешна');
    backdrop.style.display = 'none';
  });
  backdrop.querySelector('#login-btn').addEventListener('click', ()=>{
    const email = backdrop.querySelector('#login-email').value.trim();
    const pass = backdrop.querySelector('#login-pass').value;
    const users = JSON.parse(localStorage.getItem('pt_users') || '[]');
    const u = users.find(x => x.email === email && x.pass === pass);
    if(u){ localStorage.setItem('pt_user', JSON.stringify(u)); alert('Вход успешен'); backdrop.style.display = 'none'; }
    else alert('Неверные учётные данные');
  });

  return {
    el: backdrop,
    open(){ backdrop.style.display = 'flex'; },
    close(){ backdrop.style.display = 'none'; }
  };
}
