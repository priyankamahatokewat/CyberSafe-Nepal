(function () {
  const root = document.documentElement, $ = s => document.querySelector(s);
  root.classList.add('js');
  const theme = $('#theme'), menu = $('#menu'), nav = $('#nav'), top = $('#top');
  const label = () => theme.textContent = root.dataset.theme === 'light' ? 'Dark mode' : 'Light mode';
  label();
  theme.onclick = () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
    try { localStorage.setItem('cs-theme', root.dataset.theme); } catch (e) { }
    label();
  };
  const setMenu = open => { nav.classList.toggle('open', open); menu.setAttribute('aria-expanded', open); };
  menu.onclick = () => setMenu(!nav.classList.contains('open'));
  nav.onclick = () => setMenu(false);
  document.addEventListener('keydown', e => e.key === 'Escape' && setMenu(false));
  document.querySelectorAll('.rm').forEach(b => b.onclick = () => {
    const more = b.previousElementSibling;
    more.hidden = !more.hidden;
    b.textContent = more.hidden ? 'Read More' : 'Show Less';
    b.setAttribute('aria-expanded', !more.hidden);
  });
  addEventListener('scroll', () => top.classList.toggle('on', scrollY > 300), { passive: true });
  top.onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  const items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(list => list.forEach(x => {
      if (x.isIntersecting) { x.target.classList.add('show'); io.unobserve(x.target); }
    }));
    items.forEach(i => io.observe(i));
  } else items.forEach(i => i.classList.add('show'));
})();
