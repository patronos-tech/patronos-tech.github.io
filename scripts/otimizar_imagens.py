"""Otimiza as fotos enviadas para assets/img/trabalhos:
- deixa no máximo 1800 px de largura (fotos de celular chegam com 4000 px)
- comprime sem perda visível
- REMOVE os dados escondidos da foto (EXIF), inclusive a localização GPS,
  para não expor o endereço do cliente
Roda sozinho no GitHub (Actions) sempre que uma foto nova é enviada."""
import os, sys
from PIL import Image, ImageOps

PASTA = sys.argv[1] if len(sys.argv) > 1 else "assets/img/trabalhos"
MAX_L = 1800
alteradas = 0
for raiz, _, arquivos in os.walk(PASTA):
    for nome in arquivos:
        ext = nome.lower().rsplit(".", 1)[-1]
        if ext not in ("jpg", "jpeg", "png", "webp"):
            continue
        caminho = os.path.join(raiz, nome)
        antes = os.path.getsize(caminho)
        with Image.open(caminho) as im:
            tem_exif = bool(im.info.get("exif")) or bool(im.getexif())
            grande = im.width > MAX_L
            if not tem_exif and not grande and antes < 400_000:
                continue
            im = ImageOps.exif_transpose(im)
            if im.width > MAX_L:
                im = im.resize((MAX_L, round(im.height * MAX_L / im.width)), Image.LANCZOS)
            if ext in ("jpg", "jpeg"):
                im.convert("RGB").save(caminho, "JPEG", quality=80, optimize=True, progressive=True)
            elif ext == "webp":
                im.save(caminho, "WEBP", quality=78, method=6)
            else:
                im.save(caminho, "PNG", optimize=True)
        alteradas += 1
        print(f"{caminho}: {antes // 1024} KB -> {os.path.getsize(caminho) // 1024} KB")
print(f"{alteradas} foto(s) otimizada(s).")
