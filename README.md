# Portfólio de Evidências e Reflexões sobre a Aprendizagem

Disciplina **Relações, Princípios e Valores** · Professor Antônio Cesar Mello
Acadêmica: **Karen Lorena Kuhn Silva** · Engenharia de Software · UniCatólica · 2º semestre

> “Escolhas selam destinos.”

Site de uma única página (HTML + CSS + JavaScript puro), com GSAP e ScrollTrigger para as animações.
Aulas 01 a 10, na ordem e com as datas informadas.

## Como abrir

- **Mais simples:** dê dois cliques em `index.html`.
- **Com servidor local (opcional):** na pasta do projeto, `python3 -m http.server 8000` e abra `http://localhost:8000`.

As fontes (Google Fonts) e o GSAP (cdnjs) são carregados pela internet. Sem internet o site continua funcionando, apenas sem as animações.

## Como colocar suas fotos e o vídeo

Cada aula tem a sua pasta. **Cada espaço reservado no site mostra o caminho exato** do arquivo que ele espera.

| Aula | Data | Pasta | Espaços de foto |
|---|---|---|---|
| 01 | 05/08/2026 | `assets/images/aula01/` | — (não compareci) |
| 02 | 12/08/2026 | `assets/images/aula02/` | 6 |
| 03 | 26/08/2026 | `assets/images/aula03/` | 6 |
| 04 | 09/09/2026 | `assets/images/aula04/` | 6 (as fotos 02, 03, 04 e 05 também aparecem no celular) |
| 05 | 23/09/2026 | `assets/images/aula05/` | 6 |
| 06 | 07/10/2026 | `assets/images/aula06/` | — (não houve aula) |
| 07 | 14/10/2026 | `assets/images/aula07/` | — (não houve aula) |
| 08 | 21/10/2026 | `assets/images/aula08/` | 6 |
| 09 | 04/11/2026 | `assets/images/aula09/` | 6 + vídeo |
| 10 | 18/11/2026 | `assets/images/aula10/` | — (sem galeria) |

### Passo a passo

1. Renomeie cada foto como `foto-01.jpg`, `foto-02.jpg`… (também aceita `.jpeg`, `.png`, `.webp`, `.avif`) e coloque na pasta da aula.
2. Rode, na pasta do projeto, **uma vez** (e de novo sempre que adicionar arquivos):
   ```
   python3 tools/atualizar-midia.py      # Mac/Linux
   py tools/atualizar-midia.py           # Windows
   ```
   Ele atualiza o arquivo `js/midia.js`, a lista do que existe nas pastas. O site só pede ao servidor os arquivos listados ali — por isso não há erros de “arquivo não encontrado” enquanto faltam fotos.
3. Atualize a página. A foto ocupa exatamente o espaço planejado (a imagem é recortada com `object-fit: cover`, então a composição não muda).

Sem Python? Edite `js/midia.js` à mão, uma linha por foto:
```js
window.RPV.midia = {
  fotos: { "aula02/foto-01": "assets/images/aula02/foto-01.jpg" },
  video: { arquivo: null, capa: null }
};
```

### Vídeo da Aula 09

- Vídeo: `assets/videos/aula09/parodia.mp4` (também `.webm`, `.mov`, `.m4v`).
- Capa (opcional): `assets/images/aula09/video-capa.jpg`.
- Depois rode `tools/atualizar-midia.py`. O vídeo tem controles, é responsivo e **nunca começa sozinho**.
- Dica: prefira MP4 (H.264) e arquivos abaixo de 100 MB, que é o limite de arquivo do GitHub.

## Publicar no GitHub Pages

1. Crie um repositório e envie todo o conteúdo desta pasta.
2. Em *Settings → Pages*, escolha a branch `main` e a pasta `/ (root)`.
3. O site fica disponível em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.

## Estrutura

Veja `docs/estrutura-do-projeto.md`.

## Acessibilidade e movimento

- Navegação por teclado (Tab, Enter/Espaço nos espaços de foto, Esc fecha a foto ampliada).
- Quem usa “reduzir movimento” no sistema recebe o site sem animações de rolagem.
- As fotos recebem texto alternativo identificando a aula.
