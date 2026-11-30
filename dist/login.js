const form = document.querySelector('#loginForm');
const email = document.querySelector('#loginEmail');
const password = document.querySelector('#loginPassword');
const error = document.querySelector('#loginError');
const params = new URLSearchParams(location.search);

document.querySelector('#fillDemo').addEventListener('click', () => {
  email.value = 'demo@xiva.uz';
  password.value = 'Demo1234';
  error.hidden = true;
  password.focus();
});

document.querySelector('#togglePassword').addEventListener('click', event => {
  const visible = password.type === 'password';
  password.type = visible ? 'text' : 'password';
  event.currentTarget.textContent = visible ? 'Yashirish' : 'Ko‘rsatish';
  event.currentTarget.setAttribute('aria-label', visible ? 'Parolni yashirish' : 'Parolni ko‘rsatish');
});

form.addEventListener('submit', event => {
  event.preventDefault();
  if (email.value.trim().toLowerCase() !== 'demo@xiva.uz' || password.value !== 'Demo1234') {
    error.textContent = 'Email yoki parol noto‘g‘ri. Sinov ma’lumotlaridan foydalaning.';
    error.hidden = false;
    return;
  }
  sessionStorage.setItem('xivaDemoSession', JSON.stringify({name:'Demo foydalanuvchi',email:'demo@xiva.uz'}));
  const next = params.get('next');
  const id = params.get('id');
  const target = new URL('index.html', location.href);
  if (next === 'book' && /^[a-z0-9-]+$/.test(id || '')) {
    target.searchParams.set('open','book');
    target.searchParams.set('id',id);
    const date=params.get('date'),guests=params.get('guests');
    if(/^\d{4}-\d{2}-\d{2}$/.test(date || ''))target.searchParams.set('date',date);
    if(/^(2|4|6|10|20)$/.test(guests || ''))target.searchParams.set('guests',guests);
  } else if (next === 'bookings') {
    target.searchParams.set('open','bookings');
  }
  location.href = target.href;
});
