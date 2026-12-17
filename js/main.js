(function () {
  // Prévia de temas
  document.querySelectorAll('.previa [data-tema]').forEach(function (b) {
    b.addEventListener('click', function () {
      var t = b.getAttribute('data-tema');
      document.documentElement.setAttribute('data-tema', t);
      try { sessionStorage.setItem('tema-previa', t); } catch (e) {}
      marcarPrevia();
    });
  });
  function marcarPrevia() {
    var t = document.documentElement.getAttribute('data-tema');
    document.querySelectorAll('.previa [data-tema]').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-tema') === t);
    });
  }
  marcarPrevia();

  // Topo com sombra ao rolar
  var topo = document.getElementById('topo');
  function rolar() { topo.classList.toggle('rolado', window.scrollY > 20); }
  window.addEventListener('scroll', rolar, { passive: true });
  rolar();

  // Revelar ao rolar
  var reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var itens = document.querySelectorAll('.revelar');
  if (reduz || !('IntersectionObserver' in window)) {
    itens.forEach(function (el) { el.classList.add('visivel'); });
  } else {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('visivel'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    itens.forEach(function (el) { io.observe(el); });
  }

  // Carrossel de depoimentos
  var car = document.querySelector('[data-carrossel]');
  if (car) {
    var trilho = car.querySelector('.trilho');
    var depos = trilho.children;
    var pontos = car.querySelector('[data-pontos]');
    var i = 0, timer;
    for (var k = 0; k < depos.length; k++) {
      var d = document.createElement('button');
      d.type = 'button';
      d.setAttribute('aria-label', 'Ir para a avaliação ' + (k + 1));
      d.addEventListener('click', (function (n) { return function () { ir(n); reiniciar(); }; })(k));
      pontos.appendChild(d);
    }
    function porTela() { return window.innerWidth >= 900 ? 2 : 1; }
    function ir(n) {
      var max = depos.length - porTela();
      i = Math.max(0, Math.min(n, max));
      if (n > max) i = 0;
      trilho.style.transform = 'translateX(-' + (i * 100 / porTela()) + '%)';
      Array.prototype.forEach.call(pontos.children, function (p, j) { p.classList.toggle('ativo', j === i); });
    }
    car.querySelector('[data-next]').addEventListener('click', function () { ir(i + 1); reiniciar(); });
    car.querySelector('[data-prev]').addEventListener('click', function () { ir(i - 1 < 0 ? depos.length - porTela() : i - 1); reiniciar(); });
    function reiniciar() { clearInterval(timer); if (!reduz) timer = setInterval(function () { ir(i + 1); }, 6000); }
    window.addEventListener('resize', function () { ir(i); });
    ir(0); reiniciar();
  }
})();
