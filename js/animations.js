/* Animações GSAP + ScrollTrigger (só roda se o GSAP carregou e o usuário não pediu menos movimento). */
window.RPV = window.RPV || {};
(function () {
  window.RPV.animations = {
    iniciar: function () {
      gsap.registerPlugin(ScrollTrigger);

      /* entrada da capa */
      gsap.from('.hero-main-display', { y: 50, opacity: 0, duration: 1, ease: 'power3.out' });
      gsap.from('.hero-sub-kicker', { y: 20, opacity: 0, duration: 0.8, delay: 0.1, ease: 'power3.out' });
      gsap.from('.hero-shape-orange-circle', { scale: 0.85, opacity: 0, duration: 1.2, ease: 'power3.out' });

      /* formas orgânicas flutuando levemente (parallax discreto) */
      [['.hero-shape-orange-circle', -60], ['.motto-shape-red-blob', 40], ['.motto-shape-orange-semi-1', -35], ['.motto-shape-orange-semi-2', 30]]
        .forEach(function (p) {
          var alvo = document.querySelector(p[0]); if (!alvo) return;
          gsap.to(alvo, { y: p[1], ease: 'none', scrollTrigger: { trigger: alvo.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
        });

      /* revelação gradual dos blocos de cada aula */
      gsap.utils.toArray('.aula-top-split, .galeria-fiel-wrapper, .disc-fiel-grid, .video-stage-fiel, .conclusao-fiel .container > *').forEach(function (el) {
        gsap.from(el, { y: 35, opacity: 0, duration: 0.85, ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none none' } });
      });

      /* número gigante da aula acompanha a rolagem por um trecho */
      gsap.utils.toArray('.aula-giant-num').forEach(function (n) {
        var sec = n.closest('.aula-section-fiel'); if (!sec) return;
        gsap.fromTo(n, { y: 0 }, { y: 70, ease: 'none',
          scrollTrigger: { trigger: sec, start: 'top bottom', end: 'center top', scrub: 0.5 } });
      });

      /* entrada em cascata dos espaços de foto (sem transform em hover conflitante: usa autoAlpha + scale no filho) */
      gsap.utils.toArray('.mosaic-fiel-grid').forEach(function (g) {
        gsap.from(g.children, { opacity: 0, y: 28, duration: 0.7, stagger: 0.09, ease: 'power2.out', clearProps: 'transform,opacity',
          scrollTrigger: { trigger: g, start: 'top 85%' } });
      });

      /* conclusão: a frase final cresce ao entrar */
      var frase = document.querySelector('.conclusao-quote-big');
      if (frase) gsap.from(frase, { scale: 0.92, opacity: 0, duration: 1.1, ease: 'power3.out',
        scrollTrigger: { trigger: frase, start: 'top 85%' } });
    }
  };
})();
