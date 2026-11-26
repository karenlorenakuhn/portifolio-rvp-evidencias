/* Navegação: item ativo e troca de cor do menu sobre fundos claros. */
window.RPV = window.RPV || {};
(function () {
  window.RPV.scroll = {
    iniciar: function () {
      var nav = document.getElementById('topNavFiel');
      if (!nav || !('IntersectionObserver' in window)) return;
      var links = document.querySelectorAll('.nav-links-fiel a');
      var claras = document.querySelectorAll('.bg-cream, .motto-author-fiel, .discipline-fiel');
      var visiveisClaras = new Set();

      var ioClaro = new IntersectionObserver(function (es) {
        es.forEach(function (e) { e.isIntersecting ? visiveisClaras.add(e.target) : visiveisClaras.delete(e.target); });
        nav.classList.toggle('on-light', visiveisClaras.size > 0);
      }, { rootMargin: '0px 0px -' + (window.innerHeight - 70) + 'px 0px' });
      claras.forEach(function (s) { ioClaro.observe(s); });

      var ioAtivo = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + e.target.id); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      document.querySelectorAll('section[id]').forEach(function (s) { ioAtivo.observe(s); });
    }
  };
})();
