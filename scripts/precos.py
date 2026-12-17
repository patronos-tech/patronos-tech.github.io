"""Leva a tabela de preços aprovada pelo dono para as páginas de serviço do site.

Fonte única: seção 18 do Documento Mestre (repositório Patronos-IA-agents,
docs/empresa/DOCUMENTO_MESTRE_PATRONOS_TECH.md). Só entram linhas com preço e
"Vigente desde" preenchidos. Nada é inventado: serviço sem preço na tabela
aparece como "após avaliação".

Uso (rode de novo sempre que o dono mudar a tabela):
    python scripts/precos.py CAMINHO/DOCUMENTO_MESTRE_PATRONOS_TECH.md

Escreve entre os marcadores <!-- PRECOS:INICIO --> e <!-- PRECOS:FIM --> de cada
página (cria o bloco antes da seção "extra-t" na primeira vez). Idempotente.
"""
import html
import json
import re
import sys
from datetime import date
from pathlib import Path

RAIZ = Path(__file__).resolve().parent.parent
SITE = "https://patronos-tech.github.io"
INI, FIM = "<!-- PRECOS:INICIO -->", "<!-- PRECOS:FIM -->"

# página -> (título da seção, filtro: categoria da tabela e, opcional, palavras do nome)
PAGINAS = {
    "eletrica": ("elétrica", "ELÉTRICA", None),
    "ar-condicionado": ("ar-condicionado", "AR", None),
    "cftv-e-seguranca": ("câmeras (CFTV)", "CFTV", None),
    "redes-e-telefonia": ("redes e telefonia", "REDES", None),
    "automacao": ("automação", "AUTOMAÇÃO", None),
    "montagem-de-moveis": ("montagem e fixação", "MANUTENÇÃO", ("montagem", "prateleira", "suporte")),
    "manutencao-geral": ("manutenção geral", "MANUTENÇÃO", None),
}
# Serviços confirmados no Documento Mestre que não têm preço na tabela (orçamento após avaliação).
SEM_PRECO = {
    "manutencao-geral": [("Caixa d'água, calhas e telhado",
                          "Instalação, reparo, troca e limpeza; acesso e condições de segurança avaliados antes")],
}


def ler_tabela(doc: str):
    sec = doc.split("## 18.", 1)[1]
    sec, _, cond = sec.partition("### Condições comerciais")
    linhas = []
    for ln in sec.splitlines():
        cel = [c.strip() for c in ln.strip().strip("|").split("|")]
        if len(cel) != 5 or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", cel[4]):
            continue
        nome, inclui, minimo, _rec, vig = cel
        if not minimo:
            continue
        cat, _, serv = nome.partition(" — ") if " — " in nome else ("VISITA", "", nome)
        unidade, apartir = "", False
        m = re.search(r"\s*\(([^)]*)\)\s*$", serv)
        if m:
            dentro = m.group(1)
            if "a partir de" in dentro:
                apartir, serv = True, serv[:m.start()]
            elif dentro.startswith("por "):
                unidade, serv = dentro.split(",")[0], serv[:m.start()]
        linhas.append({"cat": cat.strip(), "nome": serv.strip(), "inclui": inclui, "unidade": unidade,
                       "apartir": apartir, "preco": float(minimo.replace(".", "").replace(",", ".")),
                       "vigente": vig})
    return linhas


def brl(v: float) -> str:
    return "R$ " + f"{v:,.2f}".replace(",", "X").replace(".", ",").replace("X", ".")


def bloco(slug, titulo, itens, extras, visitas, vigente):
    vig = date.fromisoformat(vigente).strftime("%d/%m/%Y")
    tr = []
    for it in itens:
        rot = "a partir de" if it["apartir"] else it["unidade"]
        tr.append(f'<tr><td>{html.escape(it["nome"])}<small>{html.escape(it["inclui"])}</small></td>'
                  f'<td class="val">{brl(it["preco"])}{f"<i>{rot}</i>" if rot else ""}</td></tr>')
    for nome, inclui in extras:
        tr.append(f'<tr><td>{html.escape(nome)}<small>{html.escape(inclui)}</small></td>'
                  f'<td class="val">após avaliação</td></tr>')
    v = {k: brl(x["preco"]).replace(",00", "") for k, x in visitas.items()}
    offers = [{"@type": "Offer", "itemOffered": {"@type": "Service", "name": it["nome"], "description": it["inclui"]},
               "priceSpecification": {"@type": "UnitPriceSpecification", "price": f'{it["preco"]:.2f}',
                                      "priceCurrency": "BRL", "valueAddedTaxIncluded": False,
                                      **({"unitText": it["unidade"]} if it["unidade"] else {}),
                                      **({"minPrice": f'{it["preco"]:.2f}'} if it["apartir"] else {})},
               "validFrom": it["vigente"]} for it in itens]
    ld = {"@context": "https://schema.org", "@type": "OfferCatalog",
          "@id": f"{SITE}/servicos/{slug}/#precos", "name": f"Preços de referência de {titulo} — Patronos Tech",
          "url": f"{SITE}/servicos/{slug}/#precos", "itemListElement": offers}
    return f"""{INI}
<section class="sec sec-alt" id="precos" aria-labelledby="precos-t"><div class="wrap">
<div class="sec-head rv"><h2 id="precos-t">Preços de referência de {titulo}</h2><p class="muted">Mão de obra da tabela vigente desde {vig}. O valor final vem no orçamento por escrito, depois de avaliarmos fotos ou o local.</p></div>
<div class="tbox rv"><table class="ptable"><thead><tr><th scope="col">Serviço</th><th scope="col">Mão de obra</th></tr></thead><tbody>
{chr(10).join(tr)}
</tbody></table></div>
<ul class="pcond rv">
<li>Materiais e equipamentos são cobrados à parte. Orientamos a especificação certa antes da compra.</li>
<li>Atendimento mínimo de R$ 150 por técnico: se a soma dos itens ficar abaixo disso, vale o mínimo.</li>
<li>Visita técnica: {v["residencial"]} em residência, {v["condominio"]} em condomínio e {v["comercial"]} em comércio. É abatida se você fechar o serviço.</li>
<li>Urgência pode ter acréscimo de 30% a 50%. Altura e serviços mais complexos são avaliados à parte.</li>
<li>Garantia de 90 dias sobre a mão de obra. Pix, cartão ou dinheiro.</li>
</ul>
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False, separators=(",", ":"))}</script>
</div></section>
{FIM}"""


def main():
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    tabela = ler_tabela(Path(sys.argv[1]).read_text(encoding="utf-8"))
    visitas = {k: next(x for x in tabela if x["cat"] == "VISITA" and k in x["nome"].lower())
               for k in ("residencial", "condom", "comercial")}
    visitas["condominio"] = visitas.pop("condom")
    for slug, (titulo, cat, palavras) in PAGINAS.items():
        itens = [x for x in tabela if x["cat"] == cat
                 and (not palavras or any(p in x["nome"].lower() for p in palavras))]
        if not itens:
            print(f"{slug}: sem itens na tabela, página não alterada")
            continue
        vigente = max(x["vigente"] for x in itens)
        novo = bloco(slug, titulo, itens, SEM_PRECO.get(slug, []), visitas, vigente)
        arq = RAIZ / "servicos" / slug / "index.html"
        txt = arq.read_text(encoding="utf-8")
        if INI in txt:
            txt = re.sub(re.escape(INI) + ".*?" + re.escape(FIM), lambda _: novo, txt, flags=re.S)
        else:
            alvo = '<section class="sec" aria-labelledby="extra-t">'
            if alvo not in txt:
                sys.exit(f"{arq}: ponto de inserção não encontrado")
            txt = txt.replace(alvo, novo + "\n" + alvo, 1)
        arq.write_text(txt, encoding="utf-8")
        print(f"{slug}: {len(itens)} preços")


if __name__ == "__main__":
    main()
