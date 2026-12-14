// RC2 Contábil — página inicial
(function () {
  'use strict';
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  // Entradas e animação: rodam quando o bloco aparece na tela e recomeçam na volta
  if (!('IntersectionObserver' in window)) return;
  document.documentElement.classList.add('js');
  function observar(seletor, limite) {
    var o = new IntersectionObserver(function (l) {
      l.forEach(function (e) {
        if (e.intersectionRatio >= limite) e.target.classList.add('ativo');
        else if (!e.isIntersecting) e.target.classList.remove('ativo');
      });
    }, { threshold: [0, limite] });
    document.querySelectorAll(seletor).forEach(function (el) { o.observe(el); });
  }
  observar('.surge', 0.1);
  observar('.ver', 0.4);
})();
