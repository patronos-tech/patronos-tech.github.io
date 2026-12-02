/* =====================================================================
   PATRONOS TECH — ARQUIVO DE DADOS DO SITE
   ---------------------------------------------------------------------
   Este é o ÚNICO arquivo que você precisa mexer para trocar:
   contatos, preços, códigos do WhatsApp, fotos dos trabalhos.

   REGRAS SIMPLES PARA NÃO QUEBRAR O SITE:
   1. Mude só o que está entre aspas "assim" ou os números.
   2. Não apague vírgulas, chaves { } nem colchetes [ ].
   3. Preço é número com PONTO nos centavos: 150 ou 150.50 (sem "R$").
   4. Enquanto um dado não existir, deixe "[PREENCHER]".
      O site esconde sozinho os botões de Instagram, Facebook e Google
      que ainda estão como "[PREENCHER]".
   ===================================================================== */

window.PATRONOS = {

  /* ---------- DADOS DA EMPRESA ---------- */
  empresa: {
    nome: "Patronos Tech",
    slogan: "Um contato para resolver tudo",
    whatsapp: "5511952544885",               // só números: 55 + DDD + número
    telefoneExibicao: "(11) 95254-4885",
    email: "[PREENCHER]",                    // ex.: contato@seudominio.com.br
    razaoSocial: "[PREENCHER]",
    cnpj: "[PREENCHER]",
    endereco: "[PREENCHER]",                 // deixe "[PREENCHER]" se atende sem endereço aberto ao público
    instagram: "[PREENCHER]",                // link completo: https://www.instagram.com/...
    facebook: "[PREENCHER]",                 // link completo: https://www.facebook.com/...
    googlePerfil: "[PREENCHER]",             // link do Perfil da Empresa no Google
    googleAvaliacoes: "[PREENCHER]"          // link que abre as avaliações no Google
  },

  /* ---------- WHATSAPP COM CÓDIGO (rastreio do sistema Patronos IA) ----------
     {servico} e {codigo} são trocados automaticamente. Não apague. */
  mensagemWhatsapp: "Olá! Vim pelo site e quero um orçamento{servico}. Código: {codigo}",
  codigos: {
    "SITE-INICIO":      "",
    "SITE-ELETRICA":    " de elétrica",
    "SITE-AR":          " de ar-condicionado",
    "SITE-CFTV":        " de câmeras de segurança",
    "SITE-REDES":       " de redes e telefonia",
    "SITE-AUTOMACAO":   " de automação",
    "SITE-MOVEIS":      " de montagem de móveis",
    "SITE-MANUTENCAO":  " de manutenção geral",
    "SITE-CONDOMINIOS": " para condomínio ou empresa",
    "SITE-AREA":        ""
  },

  /* ---------- PREÇOS (tabela aprovada) ----------
     linhas: em quais páginas o item aparece
       visita, eletrica, ar, cftv, redes, automacao, moveis, manutencao
     destaque: o item que aparece no cartão da página inicial (1 por linha)
     valor: "a partir de" em reais (mão de obra) */
  precosVigentesDesde: "2026-11-25",
  observacaoPreco: "Mão de obra; materiais à parte; valor final após avaliação.",
  precos: [
    { id: "visita-res",   linhas: ["visita"], servico: "Visita técnica residencial", inclui: "Ida ao local, avaliação e orçamento; pode ser abatida se o serviço for fechado", valor: 100 },
    { id: "visita-cond",  linhas: ["visita"], servico: "Visita técnica em condomínio", inclui: "Ida ao local, avaliação e orçamento; pode ser abatida se o serviço for fechado", valor: 150 },
    { id: "visita-com",   linhas: ["visita"], servico: "Visita técnica comercial", inclui: "Ida ao local, avaliação e orçamento; pode ser abatida se o serviço for fechado", valor: 180 },

    { id: "ele-diag",     linhas: ["eletrica"], destaque: true, servico: "Diagnóstico de falha elétrica (por visita)", inclui: "Identificar a causa da falha; o conserto vai em orçamento à parte", valor: 200 },
    { id: "ele-tomada",   linhas: ["eletrica"], servico: "Troca de tomada ou interruptor (por ponto, em várias unidades)", inclui: "Mão de obra de troca; peça à parte; uma só tomada sai pelo serviço mínimo de R$ 150", valor: 30 },
    { id: "ele-luz",      linhas: ["eletrica"], servico: "Instalação de luminária ou ponto de luz (por ponto)", inclui: "Fixação e ligação em ponto existente; luminária à parte", valor: 120 },
    { id: "ele-disj",     linhas: ["eletrica"], servico: "Troca de disjuntor (por unidade)", inclui: "Troca no quadro e teste; disjuntor à parte", valor: 100 },
    { id: "ele-dps",      linhas: ["eletrica"], servico: "Instalação de DPS no quadro", inclui: "Instalação e teste; DPS à parte", valor: 180 },
    { id: "ele-dr",       linhas: ["eletrica"], servico: "Instalação de DR no quadro", inclui: "Instalação e teste de disparo; DR à parte", valor: 200 },
    { id: "ele-circ",     linhas: ["eletrica"], servico: "Circuito dedicado novo (até 3 metros)", inclui: "Passagem, ligação e teste; acima de 3 m avaliar; materiais à parte", valor: 500 },
    { id: "ele-quadro",   linhas: ["eletrica"], servico: "Organização / adequação de quadro", inclui: "Organização, identificação de circuitos e correções simples; valor final após avaliação", valor: 700 },
    { id: "ele-insp",     linhas: ["eletrica"], servico: "Inspeção preventiva residencial", inclui: "Vistoria do quadro, tomadas e proteções, com relatório", valor: 250 },

    { id: "ar-limp12",    linhas: ["ar"], destaque: true, servico: "Limpeza de split até 12.000 BTU", inclui: "Limpeza de filtros, evaporadora, condensadora e dreno", valor: 180 },
    { id: "ar-limp24",    linhas: ["ar"], servico: "Limpeza de split de 18.000 a 24.000 BTU", inclui: "Limpeza de filtros, evaporadora, condensadora e dreno", valor: 280 },
    { id: "ar-inst12",    linhas: ["ar"], servico: "Instalação de split até 12.000 BTU (infraestrutura pronta)", inclui: "Fixação das unidades, conexão, vácuo e teste; materiais à parte", valor: 950 },
    { id: "ar-inst24",    linhas: ["ar"], servico: "Instalação de split de 18.000 a 24.000 BTU (infraestrutura pronta)", inclui: "Fixação das unidades, conexão, vácuo e teste; materiais à parte", valor: 1300 },
    { id: "ar-infra",     linhas: ["ar"], servico: "Infraestrutura de split (por metro)", inclui: "Passagem de cobre, isolamento, dreno e cabo; materiais à parte", valor: 110 },
    { id: "ar-desinst",   linhas: ["ar"], servico: "Desinstalação de split (por aparelho)", inclui: "Retirada com recolhimento do gás quando possível", valor: 350 },
    { id: "ar-vacuo",     linhas: ["ar"], servico: "Vácuo e teste de estanqueidade", inclui: "Vácuo com bomba e teste de vazamento", valor: 200 },
    { id: "ar-vaz",       linhas: ["ar"], servico: "Diagnóstico de vazamento", inclui: "Localizar o vazamento; correção em orçamento à parte", valor: 180 },
    { id: "ar-gas",       linhas: ["ar"], servico: "Complemento de gás", inclui: "Só após diagnóstico; valor final conforme a carga necessária", valor: 250 },

    { id: "cftv-cam",     linhas: ["cftv"], destaque: true, servico: "Instalação de câmera (por ponto)", inclui: "Fixação, cabo, conectores, ajuste de posição e teste; câmera e materiais à parte", valor: 180 },
    { id: "cftv-dvr",     linhas: ["cftv"], servico: "Instalação e configuração de DVR/NVR", inclui: "Instalação, configuração, gravação e acesso pelo celular; equipamento à parte", valor: 300 },
    { id: "cftv-manut",   linhas: ["cftv"], servico: "Manutenção de câmeras (por visita)", inclui: "Teste, ajuste e troca de conectores ou fontes; peças à parte", valor: 200 },

    { id: "rede-ponto",   linhas: ["redes"], destaque: true, servico: "Ponto de rede cabeada (por ponto)", inclui: "Cabo, tomada RJ45, crimpagem e teste; materiais à parte", valor: 180 },
    { id: "rede-roteador",linhas: ["redes"], servico: "Instalação de roteador ou access point (por aparelho)", inclui: "Fixação física, ligação e configuração básica", valor: 150 },
    { id: "rede-switch",  linhas: ["redes"], servico: "Instalação de switch e organização de cabos", inclui: "Instalação física, patch cords e identificação", valor: 350 },
    { id: "rede-tel",     linhas: ["redes"], servico: "Ponto de telefonia (por ponto)", inclui: "Cabo, tomada e teste; materiais à parte", valor: 150 },

    { id: "auto-disp",    linhas: ["automacao"], destaque: true, servico: "Instalação e configuração de dispositivo inteligente (por dispositivo)", inclui: "Instalação física e configuração no app; dispositivo à parte", valor: 150 },

    { id: "mov-armario",  linhas: ["moveis"], destaque: true, servico: "Montagem de armário ou móvel", inclui: "Montagem e fixação na parede quando indicado; valor final conforme o móvel", valor: 250 },
    { id: "man-tv",       linhas: ["moveis", "manutencao"], servico: "Instalação de suporte de TV", inclui: "Fixação do suporte e da TV; suporte à parte", valor: 180 },
    { id: "man-prat",     linhas: ["moveis", "manutencao"], servico: "Instalação de prateleira (por peça)", inclui: "Fixação com bucha adequada à parede", valor: 100 },
    { id: "man-hora",     linhas: ["manutencao"], destaque: true, servico: "Hora técnica de pequenos reparos (por hora)", inclui: "Ajustes e reparos simples definidos no orçamento", valor: 120 }
  ],

  /* ---------- FOTOS REAIS DOS TRABALHOS ----------
     1. Envie a foto para a pasta assets/img/trabalhos/ (de preferência .webp, até 300 KB).
     2. Copie uma linha de exemplo abaixo, tire as barras // do começo e ajuste.
     3. "servico" diz em qual página a foto também aparece:
        eletrica, ar, cftv, redes, automacao, moveis, manutencao (ou "" só na inicial).
     Sem rosto, placa de carro ou endereço de cliente sem autorização.
     Enquanto a lista estiver vazia, a seção de fotos fica escondida. */
  fotos: [
    // { arquivo: "/assets/img/trabalhos/quadro-organizado.webp", legenda: "Quadro elétrico organizado e identificado — Santana", servico: "eletrica" },
    // { arquivo: "/assets/img/trabalhos/split-instalado.webp", legenda: "Instalação de split 12.000 BTU", servico: "ar" },
  ],

  /* ---------- MEDIÇÃO DE VISITAS (desligada) ----------
     Para ligar: crie uma conta grátis em https://www.goatcounter.com
     (não usa cookies), coloque o seu código abaixo e mude ligada para true. */
  medicao: { ligada: false, goatcounter: "" }
};
