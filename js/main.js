(function () {
  // Шапка становится светлой после первого экрана
  var bar = document.querySelector('.topbar');
  var hero = document.querySelector('.hero');
  var callbar = document.querySelector('.callbar');
  function onScroll() {
    var limit = hero ? hero.offsetHeight - 80 : 200;
    bar.classList.toggle('is-solid', window.scrollY > limit);
    if (callbar) callbar.classList.toggle('is-visible', window.scrollY > limit);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Мобильное меню
  var burger = document.querySelector('.burger');
  var menu = document.getElementById('menu');
  function setMenu(open) {
    burger.setAttribute('aria-expanded', open);
    burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) bar.classList.remove('is-solid'); else onScroll();
  }
  burger.addEventListener('click', function () {
    setMenu(burger.getAttribute('aria-expanded') !== 'true');
  });
  menu.addEventListener('click', function (e) {
    if (e.target.closest('a')) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !menu.hidden) setMenu(false);
  });

  // Открыто / закрыто сейчас (время Челябинска)
  var box = document.querySelector('.status');
  var text = document.getElementById('statusText');
  var note = document.getElementById('statusNote');
  function status() {
    var parts = new Intl.DateTimeFormat('ru-RU', {
      timeZone: 'Asia/Yekaterinburg', weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false
    }).formatToParts(new Date());
    var get = function (t) { var p = parts.find(function (x) { return x.type === t; }); return p ? p.value : ''; };
    var day = get('weekday').toLowerCase().replace('.', '');
    var m = parseInt(get('hour'), 10) * 60 + parseInt(get('minute'), 10);
    var sunday = day.indexOf('вс') === 0;
    var open = false, t, n;
    if (sunday) {
      t = 'Сегодня выходной'; n = 'Откроемся в понедельник в 9:00';
    } else if (m < 540) {
      t = 'Откроемся в 9:00'; n = 'Пн–Сб 9:00–19:00, перерыв 13:00–14:00';
    } else if (m >= 780 && m < 840) {
      t = 'Перерыв до 14:00'; n = 'Позвоните после перерыва';
    } else if (m >= 1140) {
      t = 'Сейчас закрыто';
      n = day.indexOf('сб') === 0 ? 'Откроемся в понедельник в 9:00' : 'Откроемся завтра в 9:00';
    } else {
      open = true; t = 'Сейчас открыто';
      n = m < 780 ? 'До перерыва в 13:00' : 'Работаем до 19:00';
    }
    box.classList.toggle('is-open', open);
    text.textContent = t; note.textContent = n;
  }
  try { status(); setInterval(status, 60000); } catch (e) { /* оставляем статичный график */ }
})();
