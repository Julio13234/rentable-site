// Antes de pintar: com "reduzir movimento" não há animação; a abertura aparece uma vez por visita, só no início.
// Fica num arquivo (e não dentro da página) para a política de segurança (CSP) bloquear qualquer script embutido.
(function (d, home) {
  var h = d.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var seen = false;
  try {
    seen = sessionStorage.getItem('rentable.abertura') === '1';
  } catch (e) {}
  h.className += reduce ? ' reduce' : ' motion';
  if (reduce || seen || !home) h.className += ' no-intro';
  setTimeout(function () {
    if (!window.__rentableReady) h.className = h.className.replace(' motion', ' reduce');
  }, 4000);
})(document, location.pathname === '/' || location.pathname === '/index.html');
