/* Patronos Tech — movimento luxo tech. Leve, pausa fora da tela e respeita reduced-motion. */
(function () {
  "use strict";
  var reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* Rede de pontos dourados no hero */
  var hero = document.querySelector(".lux-hero");
  if (hero && !reduced) {
    var cv = document.createElement("canvas");
    cv.className = "lux-canvas"; cv.setAttribute("aria-hidden", "true");
    hero.insertBefore(cv, hero.firstChild);
    var ctx = cv.getContext("2d"), W = 0, H = 0, pts = [], running = false, visible = true;
    function size() {
      W = cv.width = hero.clientWidth; H = cv.height = hero.clientHeight;
      var n = W < 640 ? 42 : 78;
      pts = Array.from({ length: n }, function () {
        return { x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.8 + .5,
          vx: (Math.random() - .5) * .42, vy: -Math.random() * .55 - .1, a: Math.random() * .85 + .25 };
      });
    }
    function draw() {
      if (!visible || document.hidden) { running = false; return; }
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < pts.length; i++) {
        var p = pts[i]; p.x += p.vx; p.y += p.vy;
        if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; }
        if (p.x < 0 || p.x > W) p.vx *= -1;
        for (var j = i + 1; j < pts.length; j++) {
          var q = pts[j], dx = p.x - q.x, dy = p.y - q.y, d = dx * dx + dy * dy;
          if (d < 5200) {
            ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = "rgba(212,175,55," + (0.15 * (1 - d / 5200)) + ")"; ctx.stroke();
          }
        }
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7);
        ctx.fillStyle = "rgba(240,205,110," + p.a + ")";
        ctx.shadowColor = "rgba(212,175,55,.9)"; ctx.shadowBlur = 9; ctx.fill(); ctx.shadowBlur = 0;
      }
      requestAnimationFrame(draw);
    }
    function start() { if (!running && visible && !document.hidden) { running = true; requestAnimationFrame(draw); } }
    size(); start();
    window.addEventListener("resize", size);
    document.addEventListener("visibilitychange", start);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (e) { visible = e[0].isIntersecting; start(); }).observe(hero);
    }
  }

  /* Pergunta digitando os serviços */
  var typed = document.querySelector("[data-typed]");
  if (typed) {
    var words = ["eletricista?", "ar-condicionado gelando?", "câmeras no celular?", "Wi-Fi na casa toda?", "fechadura digital?"];
    if (reduced) { typed.textContent = words[0]; }
    else {
      var wi = 0, ci = 0, del = false;
      (function type() {
        var w = words[wi]; typed.textContent = w.slice(0, ci);
        if (!del) { ci++; if (ci > w.length) { del = true; setTimeout(type, 1250); return; } }
        else { ci--; if (ci === 0) { del = false; wi = (wi + 1) % words.length; } }
        setTimeout(type, del ? 34 : 62);
      })();
    }
  }

  /* Painel que inclina com mouse/toque */
  var panel = document.querySelector(".home-panel");
  if (panel && hero && !reduced) {
    hero.addEventListener("pointermove", function (e) {
      var r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5;
      panel.style.transform = "perspective(850px) rotateY(" + (x * 7) + "deg)";
    });
    hero.addEventListener("pointerleave", function () { panel.style.transform = ""; });
  }

  /* Contadores com números reais já escritos no HTML */
  document.querySelectorAll("[data-count]").forEach(function (el) {
    var target = parseFloat(el.getAttribute("data-count")), dec = el.hasAttribute("data-dec");
    if (reduced || !("IntersectionObserver" in window)) return;
    var done = false;
    new IntersectionObserver(function (ents, obs) {
      if (!ents[0].isIntersecting || done) return;
      done = true; obs.disconnect();
      var v = 0, step = target / 42;
      var iv = setInterval(function () {
        v += step; if (v >= target) { v = target; clearInterval(iv); }
        el.textContent = dec ? v.toFixed(1).replace(".", ",") : String(Math.round(v));
      }, 34);
    }).observe(el);
  });

  /* Orçamento em 3 toques, preservando o rastreio PT existente.
     Prioridade igual ao site.js: ?c=PT da URL/sessão, depois mapa rastreio, depois SITE-*. */
  var quote = document.querySelector("[data-chip-quote]");
  if (quote) {
    var state = { servico: "", bairro: "", urgencia: "" };
    var msgEl = quote.querySelector(".chip-msg"), send = quote.querySelector(".chip-send");
    var rastreio = {};
    fetch("/assets/dados/dados.json", { cache: "no-cache" })
      .then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (j) { rastreio = ((j || {}).whatsapp || {}).rastreio || {}; render(); })
      .catch(function () { render(); });
    function codigo() {
      var re = /^PT[2-9A-HJ-NP-Z]{5}$/, c = "";
      try {
        var q = new URLSearchParams(location.search);
        c = String(q.get("c") || q.get("codigo") || "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
        if (!re.test(c)) c = String(sessionStorage.getItem("pt_codigo") || "").toUpperCase();
      } catch (e) { c = ""; }
      if (re.test(c)) return c;
      c = String(rastreio["SITE-INICIO"] || "").toUpperCase();
      return re.test(c) ? c : "SITE-INICIO";
    }
    function render() {
      var done = state.servico && state.bairro && state.urgencia;
      var text = done
        ? "Olá! Vim pelo site e quero um orçamento de " + state.servico + ". Bairro/cidade: " + state.bairro + ". Urgência: " + state.urgencia + ". Vou enviar fotos do local. Código: " + codigo()
        : "Escolha serviço, bairro e urgência. A mensagem sai pronta.";
      msgEl.textContent = text;
      send.setAttribute("aria-disabled", done ? "false" : "true");
      send.href = done ? "https://wa.me/5511952544885?text=" + encodeURIComponent(text) : "#pedir";
    }
    quote.querySelectorAll(".chip").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var group = btn.getAttribute("data-group");
        state[group] = btn.getAttribute("data-value");
        quote.querySelectorAll('.chip[data-group="' + group + '"]').forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        render();
      });
    });
    render();
  }
})();
