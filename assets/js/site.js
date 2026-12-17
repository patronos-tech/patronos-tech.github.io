/* Patronos Tech — comportamento do site.
   Os dados editáveis (contatos, imagens, fotos, medição) ficam em /assets/dados/dados.json,
   que pode ser editado pelo painel Pages CMS. Não precisa mexer aqui. */
(function () {
  "use strict";
  var doc = document.documentElement;
  var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var cssScroll = window.CSS && CSS.supports && CSS.supports("animation-timeline: view()");

  /* ---- Animação ao rolar: CSS quando o navegador suporta; senão, IntersectionObserver ---- */
  if (!cssScroll && !calmo && "IntersectionObserver" in window) {
    doc.classList.add("io");
    var io = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    document.querySelectorAll(".rv").forEach(function (el) { io.observe(el); });
  }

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

  document.querySelectorAll("[data-ano]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  function vazio(v) { return v == null || String(v).trim() === "" || /^\s*\[PREENCHER\]\s*$/i.test(String(v)); }
  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; });
  }

  /* ---- Código de rastreio do sistema Patronos IA (PT + 5 letras/números, ex.: PT9CRUS) ----
     Um post ou flyer pode apontar para o site com ?c=PT9CRUS: o código fica guardado só nesta aba
     (sessionStorage, sem cookie e sem identificar ninguém) e vai na mensagem do WhatsApp, onde o CRM
     o reconhece e atribui o cliente à peça. Sem código na URL, vale o mapa whatsapp.rastreio do
     dados.json (SITE-ELETRICA -> código PT cadastrado no sistema) e, por último, o código SITE-*. */
  var PT_RE = /^PT[2-9A-HJ-NP-Z]{5}$/;
  function normPT(v) { var c = String(v || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase(); return PT_RE.test(c) ? c : ""; }
  var ptOrigem = "";
  try {
    var q = new URLSearchParams(location.search);
    ptOrigem = normPT(q.get("c") || q.get("codigo"));
    if (ptOrigem) sessionStorage.setItem("pt_codigo", ptOrigem);
    else ptOrigem = normPT(sessionStorage.getItem("pt_codigo"));
  } catch (e) { /* navegador sem URLSearchParams/sessionStorage: segue com SITE-* */ }

  /* ---- Dados do painel ---- */
  var D = {};
  function linkWa(codigo, extra) {
    var W = D.whatsapp || {}, cods = W.codigos || {}, E = D.empresa || {};
    var serv = extra && extra.servico != null ? extra.servico : (cods[codigo] != null ? cods[codigo] : "");
    codigo = ptOrigem || normPT((W.rastreio || {})[codigo]) || codigo;
    var msg = (W.mensagem || "Olá! Vim pelo site e quero um orçamento{servico}. Código: {codigo}");
    if (extra && extra.detalhes) msg = msg.replace(". Código:", ". " + extra.detalhes + " Código:");
    msg = msg.replace("{servico}", serv).replace("{codigo}", codigo);
    return "https://wa.me/" + String(E.whatsapp || "5511952544885").replace(/\D/g, "") + "?text=" + encodeURIComponent(msg);
  }

  function aplicar() {
    var E = D.empresa || {};
    document.querySelectorAll("[data-wa]").forEach(function (a) { a.href = linkWa(a.getAttribute("data-wa")); });
    document.querySelectorAll("[data-campo]").forEach(function (el) {
      var v = E[el.getAttribute("data-campo")];
      if (v != null) el.textContent = v;
      if (el.hasAttribute("data-ocultar-vazio")) { (el.closest("[data-some]") || el).hidden = vazio(v); }
    });
    document.querySelectorAll("[data-link]").forEach(function (el) {
      var v = E[el.getAttribute("data-link")], alvo = el.closest("[data-some]") || el;
      if (vazio(v)) { alvo.hidden = true; } else { el.href = v; alvo.hidden = false; }
    });
    document.querySelectorAll("[data-email]").forEach(function (el) {
      if (!vazio(E.email)) { el.href = "mailto:" + E.email; el.textContent = E.email; }
    });

    /* Imagens: quando há foto real no painel, troca a ilustrativa e tira a etiqueta */
    var IM = D.imagens || {};
    document.querySelectorAll("img[data-img]").forEach(function (img) {
      var cfg = IM[img.getAttribute("data-img")];
      if (!cfg) return;
      if (!vazio(cfg.foto)) {
        img.removeAttribute("srcset");
        img.src = cfg.foto;
        var tag = img.parentNode.querySelector("[data-ilus]");
        if (tag) tag.hidden = true;
      }
      if (!vazio(cfg.alt)) img.alt = cfg.alt;
    });

    /* Galeria de trabalhos reais */
    document.querySelectorAll("[data-galeria]").forEach(function (sec) {
      var filtro = sec.getAttribute("data-galeria");
      var fotos = (D.fotos || []).filter(function (f) { return f && !vazio(f.arquivo) && (filtro === "todas" || f.servico === filtro); });
      var grade = sec.querySelector(".gal");
      if (!fotos.length || !grade) { sec.hidden = true; return; }
      grade.innerHTML = fotos.slice(0, 12).map(function (f, i) {
        var leg = f.legenda || "Serviço realizado pela Patronos Tech";
        return '<figure><button type="button" class="gal-btn" data-i="' + i + '" aria-label="Ampliar foto: ' + esc(leg) + '">' +
          '<img src="' + esc(f.arquivo) + '" alt="' + esc(leg) + '" loading="lazy" decoding="async" width="800" height="600"></button>' +
          (f.legenda ? "<figcaption>" + esc(f.legenda) + "</figcaption>" : "") + "</figure>";
      }).join("");
      sec.hidden = false;
      lightbox(grade, fotos);
    });

    medicao(D.medicao || {});
  }

  /* ---- Lightbox próprio (sem biblioteca externa) ---- */
  var dlg;
  function lightbox(grade, fotos) {
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.className = "lb";
      dlg.setAttribute("aria-label", "Foto ampliada");
      dlg.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure>' +
        '<button type="button" class="lb-x" aria-label="Fechar">✕</button>' +
        '<button type="button" class="lb-p" aria-label="Foto anterior">‹</button>' +
        '<button type="button" class="lb-n" aria-label="Próxima foto">›</button>';
      document.body.appendChild(dlg);
    }
    var atual = 0, lista = fotos;
    var img = dlg.querySelector("img"), cap = dlg.querySelector("figcaption");
    function mostrar(i) {
      atual = (i + lista.length) % lista.length;
      img.src = lista[atual].arquivo;
      img.alt = lista[atual].legenda || "Serviço realizado pela Patronos Tech";
      cap.textContent = lista[atual].legenda || "";
      var multi = lista.length > 1;
      dlg.querySelector(".lb-p").hidden = !multi;
      dlg.querySelector(".lb-n").hidden = !multi;
    }
    grade.addEventListener("click", function (e) {
      var b = e.target.closest(".gal-btn");
      if (!b) return;
      lista = fotos; mostrar(+b.getAttribute("data-i"));
      if (dlg.showModal) dlg.showModal(); else window.open(lista[atual].arquivo, "_blank");
    });
    if (dlg._pronto) return;
    dlg._pronto = true;
    dlg.querySelector(".lb-x").addEventListener("click", function () { dlg.close(); });
    dlg.querySelector(".lb-p").addEventListener("click", function () { mostrar(atual - 1); });
    dlg.querySelector(".lb-n").addEventListener("click", function () { mostrar(atual + 1); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") mostrar(atual - 1);
      if (e.key === "ArrowRight") mostrar(atual + 1);
    });
    var x0 = null;
    dlg.addEventListener("touchstart", function (e) { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener("touchend", function (e) {
      if (x0 == null) return;
      var dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) mostrar(atual + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---- Montador de mensagem do WhatsApp ---- */
  var form = document.getElementById("montar");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var sel = form.querySelector("[name=servico]");
      var bairro = form.querySelector("[name=bairro]").value.trim();
      var urg = form.querySelector("[name=urgencia]:checked");
      var fotos = form.querySelector("[name=fotos]").checked;
      var det = [];
      if (bairro) det.push("Bairro/cidade: " + bairro + ".");
      if (urg && urg.value === "sim") det.push("É urgente.");
      if (fotos) det.push("Vou enviar fotos do local.");
      var url = linkWa(form.getAttribute("data-codigo") || "SITE-INICIO", { servico: sel.value ? " de " + sel.value : "", detalhes: det.join(" ") });
      if (window.umami && umami.track) umami.track("whatsapp", { codigo: "MONTADOR" });
      window.open(url, "_blank", "noopener");
    });
  }

  /* ---- Medição de visitas sem cookies (ligada pelo painel) ---- */
  var medindo = false;
  function medicao(M) {
    if (medindo) return;
    if (!vazio(M.umamiId)) {
      medindo = true;
      var s = document.createElement("script");
      s.defer = true; s.src = "https://cloud.umami.is/script.js";
      s.setAttribute("data-website-id", M.umamiId);
      document.head.appendChild(s);
      document.addEventListener("click", function (e) {
        var a = e.target.closest && e.target.closest("[data-wa]");
        if (a && window.umami && umami.track) umami.track("whatsapp", { codigo: a.getAttribute("data-wa") });
      });
    } else if (!vazio(M.cloudflareToken)) {
      medindo = true;
      var c = document.createElement("script");
      c.defer = true; c.src = "https://static.cloudflareinsights.com/beacon.min.js";
      c.setAttribute("data-cf-beacon", JSON.stringify({ token: M.cloudflareToken }));
      document.head.appendChild(c);
    }
  }

  /* Carrega os dados. Se falhar, o site continua com os dados já gravados nas páginas. */
  if (window.fetch) {
    fetch("/assets/dados/dados.json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (j) { D = j || {}; aplicar(); })
      .catch(function () { aplicar(); });
  } else { aplicar(); }
})();
