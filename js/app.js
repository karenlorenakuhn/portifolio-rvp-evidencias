/* Inicialização: galerias, celular, navegação e (se possível) animações. */
document.addEventListener('DOMContentLoaded', async function () {
  var R = window.RPV;
  var reduz = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var temGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  try { await R.gallery.iniciar(); } catch (e) { console.warn('Galeria:', e); }

  R.smartphone.iniciar(temGsap && !reduz);
  R.scroll.iniciar();

  if (!temGsap) { console.info('GSAP não carregou (sem internet?). O site continua funcionando sem animações.'); return; }
  if (reduz) return;           /* movimento reduzido: sem animações de rolagem */
  gsap.registerPlugin(ScrollTrigger);
  R.animations.iniciar();
  ScrollTrigger.refresh();
});
