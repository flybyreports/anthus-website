// Phone header: the menu button opens and closes the Features / Pricing / Help panel.
(function () {
  var bar = document.querySelector('.bar'), btn = document.querySelector('.menu-btn');
  if (!bar || !btn) return;
  function set(open) { bar.classList.toggle('open', open); btn.setAttribute('aria-expanded', open ? 'true' : 'false'); btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu'); }
  btn.addEventListener('click', function () { set(!bar.classList.contains('open')); });
  bar.addEventListener('click', function (e) { if (e.target.closest('.nav a')) set(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && bar.classList.contains('open')) { set(false); btn.focus(); } });
  document.addEventListener('click', function (e) { if (!bar.contains(e.target)) set(false); });
  window.addEventListener('resize', function () { if (window.innerWidth > 700) set(false); });
})();
