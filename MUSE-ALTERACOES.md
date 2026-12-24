# Alterações do Muse no site — 24/12/2026

Registro pedido pelo dono: o que o **Muse** mudou na `main`, por quê, e o que ficou para o **Claude** fazer a partir das 12:30 de 24/12/2026. Pacote aprovado pelo dono: "pacote site lote 1" (captação pelo Google / Zona Leste). Preços, condições comerciais, scripts de preço, CRM e Documento Mestre **não** foram tocados.

## O que o Muse mudou

1. **Página nova `area-atendida/zona-leste/index.html`** — modelada na página da Zona Norte (mesmo CSS/estrutura): bairros prioritários (Parque São Rafael, São Mateus, Sapopemba, Itaquera, Jardim Iva, Vila Prudente, Aricanduva, Cidade Líder, Guaianases, José Bonifácio, divisas Santo André/Mauá), o que mais pedem, buscas da região, como funciona o orçamento (valores já publicados no site), FAQ local sem promessa de 24h, cartões de serviço e CTA de WhatsApp. Canonical/OG já em `https://patronos.tech/area-atendida/zona-leste/`.
2. **Rastreio no padrão existente** — os códigos soltos do pacote (GOOGLE/SITE/ZL) **não** foram aplicados, porque o CRM reconhece `?c=PTxxxxx` e o mapa `whatsapp.rastreio` do `dados.json`. Em vez disso: novo código interno `SITE-ZONA-LESTE` em `whatsapp.codigos` e `whatsapp.rastreio` (valor PT vazio) no `assets/dados/dados.json`, usado nos botões da página nova. Quando o sistema cadastrar um código PT para a página, basta preencher o mapa. Entrada `imagens.zona-leste` também criada (foto vazia = mantém a ilustrativa atual).
3. **Home (`index.html`)** — title/OG/meta citando Zona Leste e Zona Norte; linha de região; seção de área renomeada com texto de atendimento prioritário e cartão da Zona Leste como primeiro; FAQ "Quais regiões vocês atendem?" (visível e schema) atualizada; `areaServed` do schema ganhou "Zona Leste de São Paulo" (sem duplicar schema, sem horário de domingo).
4. **`area-atendida/index.html`** — title/OG/meta, abertura, cartão da Zona Leste primeiro e seção "São Paulo capital" com os bairros da Zona Leste.
5. **Páginas de serviço (7) e condomínios** — titles/meta que citavam só Zona Norte agora citam Zona Leste e Zona Norte (com bairros em ar-condicionado e montagem); parágrafo de área atendida incluindo Zona Leste com link para a página nova.
6. **Rodapé das páginas editadas** (home, área atendida, Zona Leste, 7 serviços, condomínios) — linha de região atualizada e link "Avalie a gente no Google" (https://g.page/r/CQshKjvet-eHEAE/review) junto do contato/pagamento.
7. **`sitemap.xml` e `robots.txt`** — domínio trocado de `patronos-tech.github.io` para `patronos.tech` (o CNAME já aponta para patronos.tech) e página da Zona Leste incluída no sitemap.

## O que ficou para o Claude (a partir das 12:30)

- **Fotos reais (binário)** — a ferramenta do Muse só sobe UTF-8, então nenhuma foto foi trocada; a página nova e os cartões usam a ilustrativa atual com selo. Mapa de fotos do pacote: `capa.jpg` na página/cartão Zona Leste; `galeria-ar-instalado.jpg`, `galeria-ar.jpg`, `galeria-ar-manifold.jpg`, `galeria-ar-antes-depois.jpg` e `post-ar-condicionado.jpg` em ar-condicionado/Zona Leste; `galeria-moveis.jpg` em montagem; `galeria-manutencao-caixa-dagua.jpg` em manutenção; alt texts no pacote. Arquivos com o dono/Muse em `patronos/google-agentes/fotos-selecionadas/`. Ao entrar foto real, remover o selo "Imagem ilustrativa" e preencher `imagens.zona-leste.foto` no `dados.json` se for o caminho escolhido.
- **Rastreio/CRM** — cadastrar código PT da página Zona Leste (e, se fizer sentido, do perfil do Google) no sistema Patronos IA e preencher `whatsapp.rastreio["SITE-ZONA-LESTE"]`; decidir o link do site no Perfil da Empresa (UTM ou `?c=PT...`).
- **Canonical/OG/schema das páginas antigas** — ainda apontam para `patronos-tech.github.io`; trocar para `patronos.tech` em todas (o Muse só fez na página nova, sitemap e robots para não reescrever o site inteiro sem o gerador).
- **Rodapé das demais páginas** (Zona Norte, Alphaville, Praia Grande, dicas, sobre, privacidade, termos, créditos, 404, lista de serviços) — propagar linha de região e link de avaliação.
- **Search Console/indexação** — propriedade de domínio patronos.tech, enviar sitemap, pedir indexação das páginas principais e da Zona Leste, conferir canonical www/http.
- **Domingo 24h/emergência** — aguardando confirmação do dono; não entrou em schema nem texto. Se não for real, corrigir também o horário de domingo no Perfil da Empresa.
- **Conferir este commit** e reverter/ajustar qualquer trecho que conflite com o Documento Mestre ou com o gerador do site.
