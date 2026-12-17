/* 7arch · comportamento compartilhado. Sem dependências. */
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");

  var cfg = lerJSON("cfg") || {};
  var dados = lerJSON("dados-pacotes");

  function lerJSON(id) {
    var el = document.getElementById(id);
    if (!el) return null;
    try { return JSON.parse(el.textContent); } catch (e) { return null; }
  }

  /* ---------- Preços (mesma regra do build) ---------- */
  var brl = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
  var brl2 = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });
  function preco(p, m2, qtd) {
    var pr = p.preco;
    if (pr.tipo === "fixo") return pr.valor;
    if (pr.tipo === "por_unidade") return pr.valor * (qtd || 1);
    for (var i = 0; i < pr.faixas.length; i++) if (m2 <= pr.faixas[i].ate) return pr.faixas[i].valor;
    return null; // acima da última faixa: sob consulta
  }
  function pacote(slug) {
    if (!dados) return null;
    for (var i = 0; i < dados.pacotes.length; i++) if (dados.pacotes[i].slug === slug) return dados.pacotes[i];
    return null;
  }
  window.P7 = { cfg: cfg, dados: dados, preco: preco, pacote: pacote, brl: brl, brl2: brl2, track: track, waLink: waLink };

  function waLink(msg) {
    return "https://wa.me/" + (cfg.wa || "") + (msg ? "?text=" + encodeURIComponent(msg) : "");
  }

  /* ---------- Medição: GA4 + Meta Pixel só após consentimento ---------- */
  window.dataLayer = window.dataLayer || [];
  function track(nome, params) {
    params = params || {};
    window.dataLayer.push(Object.assign({ event: nome }, params));
    if (typeof window.gtag === "function") window.gtag("event", nome, params);
    if (typeof window.fbq === "function") window.fbq("trackCustom", nome, params);
  }
  function carregarMedicao() {
    if (cfg.ga4 && !window.gtag) {
      var s = document.createElement("script");
      s.async = true;
      s.src = "https://www.googletagmanager.com/gtag/js?id=" + cfg.ga4;
      document.head.appendChild(s);
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", cfg.ga4);
    }
    if (cfg.pixel && !window.fbq) {
      /* snippet oficial do Meta Pixel, condensado */
      var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!window._fbq) window._fbq = n;
      n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
      var t = document.createElement("script");
      t.async = true; t.src = "https://connect.facebook.net/en_US/fbevents.js";
      document.head.appendChild(t);
      window.fbq("init", cfg.pixel);
      window.fbq("track", "PageView");
    }
  }
  var consent = document.getElementById("consent");
  var escolha = null;
  try { escolha = localStorage.getItem("7arch-consent"); } catch (e) {}
  if (cfg.ga4 || cfg.pixel) {
    if (escolha === "sim") carregarMedicao();
    else if (escolha !== "nao" && consent) consent.hidden = false;
  }
  if (consent) consent.addEventListener("click", function (e) {
    var b = e.target.closest("[data-consent]");
    if (!b) return;
    var v = b.getAttribute("data-consent");
    try { localStorage.setItem("7arch-consent", v); } catch (err) {}
    consent.hidden = true;
    if (v === "sim") carregarMedicao();
  });

  /* Cliques rastreados: data-track="evento" e links de WhatsApp/agendamento */
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a, button");
    if (!a || a.hasAttribute("data-notrack")) return;
    var ev = a.getAttribute("data-track");
    var href = a.getAttribute("href") || "";
    if (!ev && href.indexOf("wa.me/") > -1) ev = "whatsapp_click";
    if (ev) track(ev, { local: a.getAttribute("data-local") || location.pathname, pacote: a.getAttribute("data-pacote") || undefined });
  });

  var view = document.querySelector("[data-view-pacote]");
  if (view) track("view_pacote", { pacote: view.getAttribute("data-view-pacote") });

  /* ---------- Menu mobile ---------- */
  var menuBtn = document.getElementById("menu-btn");
  var menu = document.getElementById("mobile-nav");
  if (menuBtn && menu) {
    menuBtn.addEventListener("click", function () {
      var aberto = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!aberto));
      menu.hidden = aberto;
      document.body.style.overflow = aberto ? "" : "hidden";
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) { menuBtn.click(); menuBtn.focus(); }
    });
  }

  /* ---------- Cabeçalho da home: ganha fundo ao rolar ou com o menu aberto ---------- */
  var topo = document.querySelector(".site-header--sobre");
  if (topo) {
    var marcar = function () { topo.classList.toggle("rolou", window.scrollY > 24 || (menu && !menu.hidden)); };
    window.addEventListener("scroll", marcar, { passive: true });
    if (menuBtn) menuBtn.addEventListener("click", function () { setTimeout(marcar, 0); });
    marcar();
  }

  /* ---------- Hero: fotos que trocam sozinhas, com tracinhos para escolher ---------- */
  var car = document.querySelector("[data-carrossel]");
  if (car) {
    var slides = car.querySelectorAll(".hero-slide");
    var dots = car.querySelectorAll(".hero-dots button");
    var pausa = car.querySelector(".hero-pausa");
    var reduz = matchMedia("(prefers-reduced-motion: reduce)").matches;
    var DUR = 6500, atual = 0, timer = null, pausado = reduz, segurando = false;
    car.style.setProperty("--dur", DUR + "ms");
    function mostrar(n) {
      atual = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        var on = i === atual;
        s.classList.toggle("is-on", on);
        if (on) s.removeAttribute("aria-hidden"); else s.setAttribute("aria-hidden", "true");
        var a = s.querySelector("a");
        if (a) { if (on) a.removeAttribute("tabindex"); else a.setAttribute("tabindex", "-1"); }
      });
      dots.forEach(function (d, i) {
        if (i === atual) {
          d.setAttribute("aria-current", "true");
          var bar = d.querySelector("span"); bar.style.animation = "none"; void bar.offsetWidth; bar.style.animation = "";
        } else d.removeAttribute("aria-current");
      });
      agendarProx();
    }
    function agendarProx() {
      clearTimeout(timer);
      var parado = pausado || segurando || document.hidden;
      car.classList.toggle("parado", parado);
      if (!parado) timer = setTimeout(function () { mostrar(atual + 1); }, DUR);
    }
    dots.forEach(function (d, i) { d.addEventListener("click", function () { mostrar(i); }); });
    if (pausa && !reduz) {
      pausa.hidden = false;
      pausa.addEventListener("click", function () {
        pausado = !pausado;
        pausa.setAttribute("aria-label", pausado ? "Continuar as fotos" : "Pausar as fotos");
        pausa.innerHTML = pausado ? '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3l8 5-8 5z"/></svg>' : '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10"/></svg>';
        if (!pausado) mostrar(atual + 1); else agendarProx();
      });
    }
    car.addEventListener("focusin", function () { segurando = true; agendarProx(); });
    car.addEventListener("focusout", function () { segurando = false; agendarProx(); });
    document.addEventListener("visibilitychange", agendarProx);
    agendarProx();
  }

  /* ---------- Vídeos: carregam só quando aparecem ---------- */
  var vids = document.querySelectorAll("video[data-src]");
  if ("IntersectionObserver" in window) {
    var vio = new IntersectionObserver(function (ents) {
      ents.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) {
          if (!v.src) { v.src = v.getAttribute("data-src"); }
          if (v.hasAttribute("data-autoplay") && !matchMedia("(prefers-reduced-motion: reduce)").matches) v.play().catch(function () {});
        } else if (v.hasAttribute("data-autoplay")) { v.pause(); }
      });
    }, { rootMargin: "200px" });
    vids.forEach(function (v) { vio.observe(v); });
  }

  /* ---------- Antes e depois ---------- */
  document.querySelectorAll(".ad input[type=range]").forEach(function (r) {
    var box = r.closest(".ad");
    function upd() { box.style.setProperty("--pos", r.value + "%"); r.setAttribute("aria-valuetext", r.value + "% depois"); }
    r.addEventListener("input", upd);
    upd();
  });

  /* ---------- Tabela comparativa: ver todos os itens ---------- */
  document.querySelectorAll("[data-tabela-toggle]").forEach(function (b) {
    var t = document.getElementById(b.getAttribute("aria-controls"));
    b.addEventListener("click", function () {
      var aberto = t.classList.toggle("aberta");
      b.setAttribute("aria-expanded", String(aberto));
      b.textContent = aberto ? "Ver menos itens" : "Ver todos os itens";
    });
  });

  /* ---------- Seletor de m²: atualiza preços e links ---------- */
  document.querySelectorAll("[data-m2]").forEach(function (box) {
    var input = box.querySelector("input[type=range]");
    var out = box.querySelector("output");
    var escopo = document.querySelector(box.getAttribute("data-m2")) || document;
    function upd() {
      var m2 = +input.value;
      out.value = m2 + " m²";
      input.setAttribute("aria-valuetext", m2 + " metros quadrados");
      escopo.querySelectorAll("[data-preco]").forEach(function (el) {
        var p = pacote(el.getAttribute("data-preco"));
        if (!p || p.preco.tipo !== "faixa_m2") return;
        var v = preco(p, m2);
        el.textContent = v ? brl.format(v) : "Sob consulta";
      });
      escopo.querySelectorAll("[data-pix]").forEach(function (el) {
        var p = pacote(el.getAttribute("data-pix"));
        if (!p || p.preco.tipo !== "faixa_m2") return;
        var v = preco(p, m2);
        el.textContent = v ? brl.format(v * (1 - dados.config.desconto_pix)) : "—";
      });
      escopo.querySelectorAll("a[data-checkout]").forEach(function (a) {
        var u = new URL(a.href);
        u.searchParams.set("m2", m2);
        a.href = u.toString();
      });
      escopo.querySelectorAll("[data-m2-texto]").forEach(function (el) { el.textContent = m2 + " m²"; });
    }
    input.addEventListener("input", upd);
    upd();
  });

  /* Quantidade de ambientes */
  document.querySelectorAll("[data-qtd]").forEach(function (box) {
    var p = pacote(box.getAttribute("data-qtd"));
    var out = box.querySelector("output");
    var q = 1;
    function upd() {
      out.value = q;
      document.querySelectorAll('[data-preco="' + p.slug + '"]').forEach(function (el) { el.textContent = brl.format(preco(p, 0, q)); });
      document.querySelectorAll('[data-pix="' + p.slug + '"]').forEach(function (el) { el.textContent = brl.format(preco(p, 0, q) * (1 - dados.config.desconto_pix)); });
      document.querySelectorAll("a[data-checkout]").forEach(function (a) { var u = new URL(a.href); u.searchParams.set("q", q); a.href = u.toString(); });
    }
    box.addEventListener("click", function (e) {
      var b = e.target.closest("button");
      if (!b) return;
      q = Math.min(p.preco.max || 4, Math.max(1, q + (+b.getAttribute("data-d"))));
      upd();
    });
  });

  /* ---------- Formulários (Formspree via fetch) ---------- */
  document.querySelectorAll("form[data-ajax]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      if (!f.checkValidity()) return;
      e.preventDefault();
      var btn = f.querySelector("[type=submit]");
      btn.disabled = true;
      fetch(f.action, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } })
        .then(function (r) { if (!r.ok) throw new Error(r.status); })
        .then(function () {
          f.hidden = true;
          var ok = document.getElementById(f.getAttribute("data-ok"));
          if (ok) { ok.hidden = false; ok.focus(); }
          if (f.getAttribute("data-track-ok")) track(f.getAttribute("data-track-ok"));
        })
        .catch(function () { btn.disabled = false; f.submit(); });
    });
  });
})();
