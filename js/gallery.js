/* Galerias: mostra as fotos listadas em js/midia.js; os espaços sem foto
   mostram o caminho onde o arquivo deve ficar. */
window.RPV = window.RPV || {};
(function () {
  var R = window.RPV;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  /* ---------- Lightbox ---------- */
  var ultimoFoco = null;
  function abrirLightbox(url, tipo, legenda) {
    var lb = document.getElementById('fielLightbox'), box = document.getElementById('lightboxMediaSlot');
    var cap = document.getElementById('lightboxCaptionSlot');
    box.textContent = '';
    var m;
    if (tipo === 'video') { m = document.createElement('video'); m.controls = true; }
    else { m = document.createElement('img'); m.alt = legenda || 'Foto ampliada'; }
    m.src = url; box.appendChild(m);
    cap.textContent = legenda || '';
    ultimoFoco = document.activeElement;
    lb.classList.add('open');
    document.getElementById('lightboxCloseBtn').focus();
  }
  function fecharLightbox() {
    var lb = document.getElementById('fielLightbox');
    if (!lb.classList.contains('open')) return;
    lb.classList.remove('open');
    var v = lb.querySelector('video'); if (v) v.pause();
    document.getElementById('lightboxMediaSlot').textContent = '';
    if (ultimoFoco && ultimoFoco.focus) ultimoFoco.focus();
  }
  R.lightbox = { abrir: abrirLightbox, fechar: fecharLightbox };

  /* ---------- Galeria ---------- */
  async function renderizar(aulaId) {
    var grid = document.querySelector('.mosaic-fiel-grid[data-aula="' + aulaId + '"]');
    if (!grid) return;
    var total = parseInt(grid.dataset.n, 10) || 4;
    var rotulo = grid.dataset.label, pasta = grid.dataset.pasta;
    var manifesto = (R.midia && R.midia.fotos) || {};
    grid.textContent = '';

    for (var i = 1; i <= total; i++) {
      var chave = aulaId + '/foto-' + pad(i);
      var arquivo = manifesto[chave];
      var slot = el('div', 'fiel-slot');

      if (arquivo) {
        slot.classList.add('has-photo');
        var img = el('img'); img.src = arquivo; img.loading = 'lazy';
        img.alt = (R.alts && R.alts[chave]) || ('Registro da ' + rotulo.split(' · ')[0].toLowerCase() + ', foto ' + pad(i));
        slot.appendChild(img);
        slot.tabIndex = 0; slot.setAttribute('role', 'button');
        slot.setAttribute('aria-label', 'Ampliar foto ' + pad(i) + ' — ' + rotulo);
        (function (a, r, n) {
          var abre = function () { abrirLightbox(a, 'image', r + ' · foto ' + pad(n)); };
          slot.onclick = abre;
          slot.onkeydown = function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); abre(); } };
        })(arquivo, rotulo, i);
      } else {
        slot.setAttribute('aria-label', 'Espaço reservado para a foto ' + pad(i) + ' — ' + rotulo + '. Caminho: ' + pasta + '/foto-' + pad(i) + '.jpg');
        slot.appendChild(el('span', 'slot-meta-top', rotulo + ' · FOTO ' + pad(i)));
        var centro = el('div', 'slot-center-block');
        centro.appendChild(el('span', 'slot-center-text', 'Espaço reservado'));
        centro.appendChild(el('span', 'slot-path', pasta + '/foto-' + pad(i) + '.jpg'));
        slot.appendChild(centro);
        slot.appendChild(el('span', 'slot-action-bottom', 'Substituir aqui pela foto definitiva'));
      }
      grid.appendChild(slot);
    }
  }

  /* ---------- Vídeo da Aula 09 ---------- */
  async function renderizarVideo() {
    var palco = document.querySelector('.video-stage-fiel');
    if (!palco) return;
    var aulaId = palco.dataset.aula, corpo = palco.querySelector('.video-stage-body');
    var V = R.video, M = (R.midia && R.midia.video) || {};
    corpo.textContent = '';

    var src = M.arquivo;
    if (src) {
      var v = document.createElement('video');
      v.controls = true; v.preload = 'metadata'; v.playsInline = true;      /* sem autoplay */
      v.setAttribute('aria-label', 'Vídeo da apresentação da paródia — Aula 09, ' + V.data);
      if (M.capa) v.poster = M.capa;
      /* vídeo vertical (celular): ajusta a proporção da caixa ao vídeo */
      v.addEventListener('loadedmetadata', function () {
        if (v.videoWidth && v.videoHeight < v.videoWidth * 1.01 && v.videoHeight > v.videoWidth) return;
        if (v.videoHeight > v.videoWidth) { v.style.aspectRatio = v.videoWidth + ' / ' + v.videoHeight; v.style.maxHeight = '80vh'; v.style.width = 'auto'; v.style.maxWidth = '100%'; v.style.margin = '1.5rem auto 0'; }
      });
      v.src = src;
      corpo.appendChild(v);
    } else {
      var capa = el('div', 'video-cover');
      if (M.capa) { capa.style.backgroundImage = 'url("' + M.capa + '")'; capa.style.backgroundSize = 'cover'; }
      capa.appendChild(el('div', 'play'));
      capa.lastChild.setAttribute('aria-hidden', 'true');
      capa.appendChild(el('div', 'vc-title', 'Vídeo da paródia · Aula 09 · ' + V.data));
      capa.appendChild(el('div', 'vc-path', 'Vídeo: ' + V.arquivoSugerido + '  ·  Capa: ' + V.capaSugerida));
      corpo.appendChild(capa);
      corpo.appendChild(el('p', null, 'Espaço reservado para o vídeo da apresentação da paródia.'));
      corpo.lastChild.style.cssText = 'opacity:.82;margin:1rem 0 0;font-size:.92rem;';
    }
  }

  R.gallery = {
    iniciar: async function () {
      var grids = document.querySelectorAll('.mosaic-fiel-grid[data-aula]');
      for (var i = 0; i < grids.length; i++) await renderizar(grids[i].dataset.aula);
      await renderizarVideo();
      var lb = document.getElementById('fielLightbox');
      document.getElementById('lightboxCloseBtn').onclick = fecharLightbox;
      lb.onclick = function (e) { if (e.target === lb) fecharLightbox(); };
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fecharLightbox(); });
    }
  };
})();
