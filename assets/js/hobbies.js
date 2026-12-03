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
  var details = root.querySelector('.hobbies-details');

  function show(key) {
    apps.forEach(function (a) { a.setAttribute('aria-pressed', a.dataset.key === key); });
    cards.forEach(function (c) { c.classList.toggle('is-active', c.id === 'hobby-' + key); });
  }

  apps.forEach(function (a) {
    a.addEventListener('click', function () {
      show(a.dataset.key);
      // On phones the card is below the screen; bring it into view.
      var r = details.getBoundingClientRect();
      if (r.top > window.innerHeight - 120 || r.bottom < 0) {
        details.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  });
})();
