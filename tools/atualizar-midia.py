#!/usr/bin/env python3
"""
Atualiza js/midia.js com as fotos e o vídeo que já estão nas pastas.

Uso (na raiz do projeto):
    python3 tools/atualizar-midia.py        (Mac/Linux)
    py tools/atualizar-midia.py             (Windows)

Regras de nome:
    assets/images/<pasta>/foto-01.jpg   (também .jpeg .png .webp .avif)
    assets/images/aula09/video-capa.jpg (capa opcional do vídeo)
    assets/videos/aula09/parodia.mp4    (também .webm .mov .m4v)

O site só pede ao servidor os arquivos listados em js/midia.js — por isso
não aparece nenhum erro "404" no console para as fotos que ainda não existem.
"""
import re
import sys
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
IMG = RAIZ / "assets" / "images"
VID = RAIZ / "assets" / "videos" / "aula09"
SAIDA = RAIZ / "js" / "midia.js"

EXT_IMG = (".jpg", ".jpeg", ".png", ".webp", ".avif")
EXT_VID = (".mp4", ".webm", ".mov", ".m4v")
PADRAO_FOTO = re.compile(r"^foto-(\d+)$", re.IGNORECASE)

CABECALHO = """/* ==========================================================
   MÍDIA — lista das fotos e do vídeo que já existem nas pastas.

   Este arquivo é reescrito por:  python3 tools/atualizar-midia.py
   (você também pode editá-lo à mão: uma linha por foto)

   Enquanto uma foto não estiver listada aqui, o site mostra o espaço
   reservado (com o caminho onde o arquivo deve ficar) — e sem erros no console.
   ========================================================== */
"""


def js(texto):
    return '"' + texto.replace("\\", "\\\\").replace('"', '\\"') + '"'


def main():
    fotos = {}
    sem_espaco = []
    for pasta in sorted(p for p in IMG.iterdir() if p.is_dir()):
        for arq in sorted(pasta.iterdir()):
            if arq.suffix.lower() not in EXT_IMG:
                continue
            m = PADRAO_FOTO.match(arq.stem)
            if not m:
                if arq.stem.lower() != "video-capa":
                    sem_espaco.append(arq.relative_to(RAIZ).as_posix())
                continue
            chave = f"{pasta.name}/foto-{int(m.group(1)):02d}"
            fotos[chave] = arq.relative_to(RAIZ).as_posix()

    video = None
    if VID.is_dir():
        for arq in sorted(VID.iterdir()):
            if arq.suffix.lower() in EXT_VID:
                video = arq.relative_to(RAIZ).as_posix()
                break

    capa = None
    for ext in EXT_IMG:
        c = IMG / "aula09" / f"video-capa{ext}"
        if c.exists():
            capa = c.relative_to(RAIZ).as_posix()
            break

    linhas = [CABECALHO, "window.RPV = window.RPV || {};\n", "window.RPV.midia = {", "  fotos: {"]
    itens = sorted(fotos.items())
    for i, (k, v) in enumerate(itens):
        linhas.append(f"    {js(k)}: {js(v)}" + ("," if i < len(itens) - 1 else ""))
    linhas.append("  },")
    linhas.append("  video: {")
    linhas.append(f"    arquivo: {js(video) if video else 'null'},")
    linhas.append(f"    capa: {js(capa) if capa else 'null'}")
    linhas.append("  }")
    linhas.append("};\n")
    SAIDA.write_text("\n".join(linhas), encoding="utf-8")

    print(f"{len(fotos)} foto(s) listada(s) em js/midia.js")
    for k, v in itens:
        print(f"  {k:16s} <- {v}")
    print("vídeo:", video or "(nenhum ainda)")
    print("capa do vídeo:", capa or "(nenhuma)")
    if sem_espaco:
        print("\nAtenção: estes arquivos não seguem o nome foto-NN e foram ignorados:")
        for s in sem_espaco:
            print("  -", s)
    return 0


if __name__ == "__main__":
    sys.exit(main())
