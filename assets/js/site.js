/* Patronos Tech — comportamento do site (não precisa mexer aqui; os dados ficam em dados.js) */
(function () {
  "use strict";
  var D = window.PATRONOS || {};
  var E = D.empresa || {};
  var doc = document.documentElement;
  doc.classList.add("js");

  function vazio(v) { return !v || /^\s*\[PREENCHER\]\s*$/i.test(String(v)); }
  function brl(v) {
    return "R$ " + Number(v).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  /* ---- Links do WhatsApp com código da página ---- */
  function linkWa(codigo) {
    var cods = D.codigos || {};
    var serv = cods[codigo] != null ? cods[codigo] : "";
    var msg = (D.mensagemWhatsapp || "Olá! Vim pelo site e quero um orçamento{servico}. Código: {codigo}")
      .replace("{servico}", serv).replace("{codigo}", codigo);
    return "https://wa.me/" + (E.whatsapp || "5511952544885") + "?text=" + encodeURIComponent(msg);
  }
  document.querySelectorAll("[data-wa]").forEach(function (a) {
    a.href = linkWa(a.getAttribute("data-wa"));
  });

  /* ---- Campos de texto (telefone, e-mail, CNPJ...) ---- */
  document.querySelectorAll("[data-campo]").forEach(function (el) {
    var v = E[el.getAttribute("data-campo")];
    if (v != null) el.textContent = v;
    if (el.hasAttribute("data-ocultar-vazio")) {
      var alvo = el.closest("[data-some]") || el;
      alvo.hidden = vazio(v);
    }
  });
  /* ---- Links opcionais: escondidos enquanto estiverem como [PREENCHER] ---- */
  document.querySelectorAll("[data-link]").forEach(function (el) {
    var v = E[el.getAttribute("data-link")];
    var alvo = el.closest("[data-some]") || el;
    if (vazio(v)) { alvo.hidden = true; } else { el.href = v; alvo.hidden = false; }
  });
  document.querySelectorAll("[data-email]").forEach(function (el) {
    if (!vazio(E.email)) { el.href = "mailto:" + E.email; el.textContent = E.email; }
  });

  /* ---- Preços ---- */
  var precos = D.precos || [];
  var porId = {};
  precos.forEach(function (p) { porId[p.id] = p; });
  document.querySelectorAll("[data-preco]").forEach(function (el) {
    var p = porId[el.getAttribute("data-preco")];
    if (p) el.textContent = brl(p.valor);
  });
  document.querySelectorAll("[data-destaque]").forEach(function (el) {
    var linha = el.getAttribute("data-destaque");
    var p = precos.filter(function (x) { return x.destaque && x.linhas.indexOf(linha) > -1; })[0];
    if (!p) return;
    var n = el.querySelector("[data-d-nome]"), v = el.querySelector("[data-d-valor]");
    if (n) n.textContent = p.servico;
    if (v) v.textContent = brl(p.valor);
  });
  document.querySelectorAll("[data-tabela]").forEach(function (box) {
    var linha = box.getAttribute("data-tabela");
    var itens = precos.filter(function (p) { return p.linhas.indexOf(linha) > -1; });
    var tb = box.querySelector("tbody");
    if (!tb || !itens.length) return;
    tb.innerHTML = itens.map(function (p) {
      return '<tr><td><strong>' + esc(p.servico) + '</strong><small>' + esc(p.inclui) + '</small></td>' +
        '<td class="val"><i>a partir de</i>' + brl(p.valor) + '</td></tr>';
    }).join("");
  });
  document.querySelectorAll("[data-obs-preco]").forEach(function (el) {
    if (D.observacaoPreco) el.textContent = D.observacaoPreco;
  });
  document.querySelectorAll("[data-vigencia]").forEach(function (el) {
    var d = String(D.precosVigentesDesde || "").split("-");
    if (d.length === 3) el.textContent = d[2] + "/" + d[1] + "/" + d[0];
  });

  /* ---- Galeria de fotos reais ---- */
  document.querySelectorAll("[data-galeria]").forEach(function (sec) {
    var filtro = sec.getAttribute("data-galeria");
    var fotos = (D.fotos || []).filter(function (f) { return f && f.arquivo && (filtro === "todas" || f.servico === filtro); });
    var grade = sec.querySelector(".gal");
    if (!fotos.length || !grade) { sec.hidden = true; return; }
    grade.innerHTML = fotos.slice(0, 12).map(function (f) {
      return '<figure><img src="' + esc(f.arquivo) + '" alt="' + esc(f.legenda || "Serviço realizado pela Patronos Tech") +
        '" loading="lazy" decoding="async" width="800" height="600"><figcaption>' + esc(f.legenda || "") + "</figcaption></figure>";
    }).join("");
    sec.hidden = false;
  });

  /* ---- Ano no rodapé ---- */
  document.querySelectorAll("[data-ano]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---- Menu do celular ---- */
  var btn = document.querySelector(".menu-btn"), nav = document.getElementById("mnav");
  if (btn && nav) {
    var abrir = function (on) {
      nav.classList.toggle("open", on);
      btn.setAttribute("aria-expanded", on ? "true" : "false");
      btn.setAttribute("aria-label", on ? "Fechar menu" : "Abrir menu");
      document.body.classList.toggle("menu-open", on);
      btn.querySelector(".i-open").style.display = on ? "none" : "";
      btn.querySelector(".i-close").style.display = on ? "" : "none";
    };
    btn.addEventListener("click", function () { abrir(!nav.classList.contains("open")); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && nav.classList.contains("open")) { abrir(false); btn.focus(); } });
    nav.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { abrir(false); }); });
  }

  /* ---- Animação ao rolar (respeita "reduzir movimento") ---- */
  var rv = document.querySelectorAll(".rv");
  var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!("IntersectionObserver" in window) || calmo) {
    rv.forEach(function (el) { el.classList.add("in"); });
  } else {
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    rv.forEach(function (el) { io.observe(el); });
  }

  /* ---- Medição de visitas sem cookies (só se ligada em dados.js) ---- */
  var M = D.medicao || {};
  if (M.ligada && M.goatcounter) {
    var s = document.createElement("script");
    s.async = true;
    s.src = "https://gc.zgo.at/count.js";
    s.setAttribute("data-goatcounter", "https://" + M.goatcounter + ".goatcounter.com/count");
    document.body.appendChild(s);
    document.addEventListener("click", function (e) {
      var a = e.target.closest && e.target.closest("[data-wa]");
      if (a && window.goatcounter && window.goatcounter.count) {
        window.goatcounter.count({ path: "whatsapp-" + a.getAttribute("data-wa"), title: "Clique WhatsApp", event: true });
      }
    });
  }
})();
