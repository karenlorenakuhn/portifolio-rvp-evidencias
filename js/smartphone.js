/* Celular "Quero, Posso e Devo": a tela muda conforme a rolagem (ScrollTrigger)
   e também pelos botões. Se existirem fotos da aula 04, elas aparecem na tela. */
window.RPV = window.RPV || {};
(function () {
  var R = window.RPV, atual = null;

  function definir(chave) {
    var D = R.dinamica, st = D.estados[chave];
    if (!st || chave === atual) return;
    atual = chave;
    var tela = document.getElementById('iphoneScreen');
    if (tela) tela.style.backgroundColor = st.bg;
    var q = function (id) { return document.getElementById(id); };
    if (q('iphoneWord')) q('iphoneWord').textContent = st.word;
    if (q('iphoneSub')) q('iphoneSub').textContent = st.sub;
    if (q('iphoneNote')) q('iphoneNote').textContent = st.note;
    document.querySelectorAll('.dinamica-word-btn').forEach(function (b) {
      var on = b.dataset.key === chave;
      b.classList.toggle('active', on); b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    var imgs = document.querySelectorAll('#iphonePhotos img'), temFoto = false;
    imgs.forEach(function (i) { var on = i.dataset.key === chave; i.classList.toggle('on', on); if (on) temFoto = true; });
    if (tela) tela.classList.toggle('has-photo', temFoto);
    var hint = q('iphoneHint');
    if (hint) hint.textContent = temFoto ? '' : 'foto: assets/images/' + D.fotos[chave].replace('/', '/') + '.jpg';
  }

  function montarFotos() {
    var box = document.getElementById('iphonePhotos');
    if (!box) return;
    var M = (R.midia && R.midia.fotos) || {};
    Object.keys(R.dinamica.fotos).forEach(function (chave) {
      var arq = M[R.dinamica.fotos[chave]];
      if (!arq) return;
      var i = document.createElement('img'); i.src = arq; i.alt = ''; i.dataset.key = chave; i.loading = 'lazy';
      box.appendChild(i);
    });
  }

  R.smartphone = {
    iniciar: function (usarScroll) {
      if (!document.getElementById('iphoneScreen')) return;
      montarFotos();
      definir('quero');
      document.querySelectorAll('.dinamica-word-btn').forEach(function (b) {
        b.onclick = function () { definir(b.dataset.key); };
      });
      var sec = document.getElementById('dinamicaPhone');
      if (usarScroll && sec && window.ScrollTrigger) {
        var ks = R.dinamica.ordem;
        ScrollTrigger.create({
          trigger: sec, start: 'top top', end: 'bottom bottom',
          onUpdate: function (self) {
            definir(ks[Math.min(ks.length - 1, Math.floor(self.progress * ks.length))]);
          }
        });
      }
    }
  };
})();
