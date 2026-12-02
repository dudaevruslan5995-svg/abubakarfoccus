document.documentElement.classList.add('access-pending');
const screen = document.createElement('main');
screen.className = 'access-screen';
screen.innerHTML = '<div class="access-card"><span class="eyebrow">FOCUS</span><h1>Проверяем доступ</h1></div>';
document.body.append(screen);
async function request(action, body, method = 'POST') {
  const response = await fetch('/api/access?action=' + action, { method, credentials: 'same-origin', headers: body ? { 'Content-Type': 'application/json' } : {}, ...(body ? { body: JSON.stringify(body) } : {}) });
  const data = await response.json(); if (!response.ok) throw new Error(data.error || 'Ошибка соединения'); return data;
}
function showLogin(message = '') {
  if (location.hash !== '#admin') {
    screen.innerHTML = '<div class="access-card"><span class="eyebrow">FOCUS</span><h1>Доступ по приглашению</h1><p class="access-message" role="alert"></p><p>Открой личную ссылку, которую отправил наставник.</p></div>';
    screen.querySelector('.access-message').textContent = message;
    return;
  }
  screen.innerHTML = `<div class="access-card"><span class="eyebrow">FOCUS</span><h1>Вход в FOCUS</h1><p>Ученикам нужна личная ссылка от наставника.</p><form id="mentor-login" class="form-grid"><div class="field full"><label for="login-email">Email наставника</label><input id="login-email" type="email" autocomplete="username" required></div><div class="field full"><label for="login-password">Пароль</label><input id="login-password" type="password" autocomplete="current-password" required></div><p class="access-message field full" role="alert"></p><button class="button button-primary field full" type="submit">Войти</button></form></div>`;
  screen.querySelector('.access-message').textContent = message;
  screen.querySelector('#mentor-login').addEventListener('submit', async event => {
    event.preventDefault(); const button = event.currentTarget.querySelector('button'); button.disabled = true;
    try { await request('login', { email: screen.querySelector('#login-email').value, password: screen.querySelector('#login-password').value }); await start(); }
    catch (error) { screen.querySelector('.access-message').textContent = error.message; button.disabled = false; }
  });
}
async function start() {
  const params = new URLSearchParams(location.hash.slice(1)); const invite = params.get('invite');
  if (invite) {
    history.replaceState(null, '', location.pathname + location.search);
    screen.innerHTML = '<div class="access-card"><span class="eyebrow">FOCUS</span><h1>Начать обучение</h1><p>Укажи свою почту для активации приглашения на этом устройстве.</p><form id="student-activation" class="form-grid"><div class="field full"><label for="student-email">Твоя почта</label><input id="student-email" type="email" autocomplete="email" required maxlength="254"></div><p class="access-message field full" role="alert"></p><button class="button button-primary field full" type="submit">Активировать доступ</button></form></div>';
    screen.querySelector('#student-activation').addEventListener('submit', async event => {
      event.preventDefault(); const button = event.currentTarget.querySelector('button'); button.disabled = true;
      try { await request('redeem', { token: invite, email: screen.querySelector('#student-email').value }); await start(); }
      catch (error) { screen.querySelector('.access-message').textContent = error.message; button.disabled = false; }
    });
    return;
  }
  try {
    const data = await request('me', null, 'GET'); window.focusUser = data.user; screen.remove(); document.documentElement.classList.remove('access-pending');
    const script = document.createElement('script'); script.src = './app.js?v=19'; document.body.append(script);
  } catch { showLogin(); }
}
start();
