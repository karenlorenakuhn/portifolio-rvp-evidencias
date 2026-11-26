# Estrutura do projeto

```text
portfolio-evidencias-aprendizagem/
├── index.html              página única (aulas 01 a 10)
├── README.md               como abrir, trocar mídias e publicar
├── .gitignore
├── assets/
│   ├── images/capa, aula01 … aula10   fotos: foto-01.jpg, foto-02.jpg …
│   ├── videos/aula09                  parodia.mp4
│   └── icons/favicon.svg
├── css/
│   ├── variables.css   cores e fontes
│   ├── reset.css
│   ├── base.css        corpo, foco visível, link de pulo
│   ├── typography.css
│   ├── layout.css      container e menu superior
│   ├── sections.css    capa, lema, disciplina, aulas, conclusão
│   ├── gallery.css     lightbox, mosaicos de foto, vídeo
│   ├── smartphone.css  celular "Quero, Posso e Devo"
│   ├── animations.css  movimento reduzido
│   └── responsive.css  tablet e celular
├── js/
│   ├── midia.js        lista de arquivos existentes (gerado por tools/atualizar-midia.py)
│   ├── content.js      textos da dinâmica e dados do vídeo
│   ├── gallery.js      galerias, lightbox e vídeo
│   ├── smartphone.js   celular sincronizado com a rolagem
│   ├── scroll.js       menu: item ativo e cor
│   ├── animations.js   GSAP + ScrollTrigger
│   └── app.js          inicialização
├── tools/atualizar-midia.py
└── docs/estrutura-do-projeto.md
```

## Aulas e datas

01 · 05/08/2026 — Não compareci
02 · 12/08/2026 — Relações familiares, amizades e aprofundamento dos vínculos
03 · 26/08/2026 — Competências, habilidades, mercado de trabalho e desenvolvimento pessoal
04 · 09/09/2026 — Ética, moralidade e consciência humana (celular “Quero, Posso e Devo”)
05 · 23/09/2026 — Atividades no ambiente virtual e aprendizagem autônoma
06 · 07/10/2026 — Não houve aula
07 · 14/10/2026 — Não houve aula
08 · 21/10/2026 — Competências coletivas, cooperação e trabalho em equipe
09 · 04/11/2026 — Criatividade, expressão e apresentação por meio da paródia (vídeo)
10 · 18/11/2026 — Encerramento e reflexões finais

## Ordem dos scripts

`midia.js → content.js → gallery.js → smartphone.js → scroll.js → animations.js → app.js`
(scripts clássicos, sem módulos, para funcionar abrindo `index.html` direto do disco).
