// "My Hobbies" home screen: tap an app to show its card.
(function () {
  var root = document.getElementById('hobbies');
  if (!root) return;
  root.classList.add('js');

  // Status-bar clock shows the visitor's current time, iPhone style (no AM/PM).
  var clock = root.querySelector('.hobbies-clock');
  function tick() {
    var d = new Date(), h = d.getHours() % 12 || 12, m = d.getMinutes();
    clock.textContent = h + ':' + (m < 10 ? '0' : '') + m;
  }
  if (clock) { tick(); setInterval(tick, 15000); }
  var apps = root.querySelectorAll('.hobbies-app');
  var cards = root.querySelectorAll('.hobbies-detail');

  function show(key) {
    apps.forEach(function (a) { a.setAttribute('aria-pressed', a.dataset.key === key); });
    cards.forEach(function (c) { c.classList.toggle('is-active', c.id === 'hobby-' + key); });
  }

  // Clicking the big icon in a card opens the project (normal link, new tab)
  // and plays a quick "app launch" zoom on this page.
  root.querySelectorAll('a.hobbies-hero').forEach(function (h) {
    h.addEventListener('click', function () {
      h.classList.remove('is-launching');
      void h.offsetWidth; // restart the animation if clicked twice
      h.classList.add('is-launching');
    });
    h.addEventListener('animationend', function () { h.classList.remove('is-launching'); });
  });

  apps.forEach(function (a) {
    a.addEventListener('click', function () {
      show(a.dataset.key);
      // On phones the card is below the phone; make sure all of it is in view.
      var card = root.querySelector('.hobbies-detail.is-active');
      var r = card.getBoundingClientRect();
      if (r.bottom > window.innerHeight || r.top < 0) {
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    });
  });
})();
