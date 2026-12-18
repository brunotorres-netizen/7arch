/* 7arch · atendimento de orçamento no site.
   Abre por qualquer link com data-orcamento (sem JS, o link leva a /orcamento/).
   Na página /orcamento/ a conversa aparece dentro de #orc-inline.
   Guarda só o texto da conversa nesta aba (sessionStorage). Fotos vão só no turno em que são enviadas. */
(function () {
  "use strict";
  var API = "/api/orcamento";
  var CHAVE = "orc7arch.v2";
  var WA = "5511933830735";
  var MAX_LADO = 1280;
  var ABERTURA = "Olá, que bom ter você aqui. Sou a assistente da Seven Arch: vou entender o que você imagina para o seu projeto e deixar tudo pronto para a Christal dar sequência pessoalmente.\n\nPara começar, como posso te chamar e qual o seu WhatsApp?";
  function pergunta(nome) {
    if (st.assunto) return "Obrigada, " + nome + ". Vi que você estava vendo " + st.assunto + ". Me conte um pouco sobre o seu projeto: é um apto, uma casa? O que você imagina para ele?";
    return "Obrigada, " + nome + ". Agora me conte um pouco sobre o seu projeto: é um apto, uma casa? O que você imagina para ele?";
  }
  /* De onde a pessoa abriu o atendimento: texto do link, pacote com metragem e preço de referência na tela */
  function contextoDe(a) {
    if (!a) return null;
    var partes = [];
    var c = a.getAttribute("data-contexto");
    if (c) partes.push(c);
    var slug = a.getAttribute("data-pacote");
    if (slug) {
      var box = a.closest(".compra, .card") || document;
      var m2 = box.querySelector(".m2 output") || document.querySelector("[data-m2] output");
      var qtd = box.querySelector("[data-qtd] output") || document.querySelector("[data-qtd] output");
      var preco = box.querySelector('[data-preco="' + slug + '"]') || box.querySelector(".preco-valor");
      var faixa = box.querySelector("[data-preco]") || document.querySelector('[data-preco="' + slug + '"]');
      if (m2 && faixa && faixa.hasAttribute("data-preco")) partes.push(m2.textContent.trim());
      if (qtd) partes.push(qtd.textContent.trim() + " ambiente(s)");
      if (preco) partes.push("preço de referência " + preco.textContent.trim());
    }
    var titulo = document.querySelector("h1");
    partes.push("página " + location.pathname + (titulo ? " (" + titulo.textContent.trim().replace(/\s+/g, " ") + ")" : ""));
    return { texto: partes.join(" · ").slice(0, 400), assunto: a.getAttribute("data-assunto") || "" };
  }
  function usarContexto(a) {
    var c = contextoDe(a);
    if (!c) return;
    st.contexto = c.texto;
    if (c.assunto) st.assunto = c.assunto;
    salvar();
  }
  var SUGESTOES = ["Apto recém-entregue", "Apto na planta", "Casa ou cobertura", "Prefiro que a Christal me ligue"];

  var st = carregar();
  var ui = null;          // elementos da conversa montada
  var dlg = null;         // <dialog> do modo gaveta
  var enviando = false;
  var fotoPendente = null; // { mime, base64, url }

  function carregar() {
    try {
      var s = JSON.parse(sessionStorage.getItem(CHAVE));
      if (s && Array.isArray(s.mensagens)) return s;
    } catch (e) {}
    return { id: Math.random().toString(36).slice(2) + Date.now().toString(36), lead: null, mensagens: [], fotos: 0, contato: null };
  }
  function salvar() { try { sessionStorage.setItem(CHAVE, JSON.stringify(st)); } catch (e) {} }
  function track(n, p) { if (window.P7 && window.P7.track) window.P7.track(n, p || {}); }
  function waLink(txt) { return "https://wa.me/" + WA + "?text=" + encodeURIComponent(txt); }

  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt != null) e.textContent = txt;
    return e;
  }

  /* ---------- montagem ---------- */
  function montar(alvo, modo) {
    var raiz = el("div", "orc orc--" + modo);
    var topo = el("div", "orc-topo");
    var tit = el("div", "orc-tit");
    var nome = el("p", "orc-nome", "Seven Arch");
    nome.id = "orc-nome-" + modo;
    tit.appendChild(nome);
    tit.appendChild(el("p", "orc-sub", "Atendimento · a Christal retorna pessoalmente"));
    topo.appendChild(tit);
    if (modo === "gaveta") {
      var fechar = el("button", "orc-fechar");
      fechar.type = "button";
      fechar.setAttribute("aria-label", "Fechar conversa");
      fechar.innerHTML = '<span aria-hidden="true">Fechar</span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
      fechar.addEventListener("click", function () { dlg.close(); });
      topo.appendChild(fechar);
    }
    raiz.appendChild(topo);

    var lista = el("div", "orc-lista");
    lista.setAttribute("role", "log");
    lista.tabIndex = -1;
    lista.setAttribute("aria-live", "polite");
    lista.setAttribute("aria-labelledby", nome.id);
    raiz.appendChild(lista);

    var sug = el("div", "orc-sugestoes");
    SUGESTOES.forEach(function (t) {
      var b = el("button", "orc-chip", t);
      b.type = "button";
      b.addEventListener("click", function () { enviar(t); });
      sug.appendChild(b);
    });
    raiz.appendChild(sug);

    var form = el("form", "orc-form");
    var previa = el("div", "orc-previa");
    previa.hidden = true;
    form.appendChild(previa);
    var linha = el("div", "orc-linha");
    var anexo = el("label", "orc-anexo");
    anexo.title = "";
    anexo.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg><span class="sr-only">Enviar foto ou planta</span>';
    var arq = el("input");
    arq.type = "file";
    arq.accept = "image/*";
    arq.className = "sr-only";
    anexo.appendChild(arq);
    var campo = el("textarea", "orc-campo");
    campo.rows = 1;
    campo.placeholder = "Escreva aqui";
    campo.setAttribute("aria-label", "Sua mensagem");
    campo.maxLength = 2000;
    var btn = el("button", "orc-enviar");
    btn.type = "submit";
    btn.setAttribute("aria-label", "Enviar");
    btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';
    linha.appendChild(anexo);
    linha.appendChild(campo);
    linha.appendChild(btn);
    form.appendChild(linha);
    var nota = el("p", "orc-nota");
    nota.innerHTML = 'Suas mensagens servem só para preparar o seu atendimento. <a href="/privacidade/">Privacidade</a> · <a href="' + waLink("Olá! Gostaria de solicitar um orçamento de projeto.") + '" target="_blank" rel="noopener" data-local="orcamento-chat">Prefiro o WhatsApp</a>';
    form.appendChild(nota);
    raiz.appendChild(form);

    campo.addEventListener("input", function () { autoAltura(campo); });
    campo.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey && !e.isComposing) { e.preventDefault(); form.requestSubmit(); }
    });
    form.addEventListener("submit", function (e) { e.preventDefault(); enviar(campo.value); });
    arq.addEventListener("change", function () {
      var f = arq.files && arq.files[0];
      arq.value = "";
      if (f) prepararFoto(f);
    });

    alvo.appendChild(raiz);
    ui = { raiz: raiz, lista: lista, sug: sug, form: form, campo: campo, btn: btn, previa: previa };
    desenharHistorico();
    return ui;
  }

  function autoAltura(t) { t.style.height = "auto"; t.style.height = Math.min(t.scrollHeight, 160) + "px"; }

  function desenharHistorico() {
    ui.lista.textContent = "";
    bolha("assistant", ABERTURA);
    if (!st.lead) {
      ui.form.hidden = true;
      ui.sug.hidden = true;
      ui.lista.appendChild(formContato());
      return;
    }
    bolha("user", st.lead.nome + " · " + st.lead.whatsapp);
    st.mensagens.forEach(function (m) { bolha(m.role, m.content); });
    ui.form.hidden = false;
    ui.sug.hidden = st.mensagens.length > 1;
    if (st.contato && st.contato.etapa === "completo") mostrarWhats();
    rolar();
  }

  /* ---------- contato antes da conversa ---------- */
  function mascara(v) {
    if (/^\s*\+/.test(v)) return "+" + v.replace(/[^\d ]/g, "").slice(0, 18);
    var d = v.replace(/\D/g, "").slice(0, 11);
    if (d.length <= 2) return d.length ? "(" + d : "";
    var meio = d.length === 11 ? 7 : 6;
    return "(" + d.slice(0, 2) + ") " + d.slice(2, meio) + (d.length > meio ? "-" + d.slice(meio) : "");
  }
  function telValido(v) {
    var d = v.replace(/\D/g, "");
    return /^\s*\+/.test(v) ? d.length >= 8 : d.length === 10 || d.length === 11;
  }

  function formContato() {
    var f = el("form", "orc-lead");
    f.noValidate = true;
    f.innerHTML =
      '<div class="orc-lead-campo"><label for="orc-l-nome">Seu nome</label><input id="orc-l-nome" name="nome" autocomplete="name" autocapitalize="words" required maxlength="80"></div>' +
      '<div class="orc-lead-campo"><label for="orc-l-tel">WhatsApp</label><input id="orc-l-tel" name="whatsapp" type="tel" inputmode="tel" autocomplete="tel" placeholder="(11) 98765-4321" required maxlength="22"></div>' +
      '<p class="orc-lead-erro" role="alert" hidden></p>' +
      '<button class="orc-lead-ok" type="submit">Começar a conversa</button>' +
      '<p class="orc-lead-nota">Só a Christal usa estes dados, para falar com você.</p>';
    var nome = f.querySelector("#orc-l-nome"), tel = f.querySelector("#orc-l-tel"), erro = f.querySelector(".orc-lead-erro"), ok = f.querySelector(".orc-lead-ok");
    tel.addEventListener("input", function () {
      var fim = tel.selectionStart === tel.value.length;
      tel.value = mascara(tel.value);
      if (fim) tel.setSelectionRange(tel.value.length, tel.value.length);
    });
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = nome.value.trim().replace(/\s+/g, " ");
      var t = tel.value.trim();
      erro.hidden = true;
      nome.removeAttribute("aria-invalid");
      tel.removeAttribute("aria-invalid");
      if (n.length < 2) { erro.textContent = "Como podemos te chamar?"; erro.hidden = false; nome.setAttribute("aria-invalid", "true"); nome.focus(); return; }
      if (!telValido(t)) { erro.textContent = "Confira o WhatsApp, com DDD. Ex.: (11) 98765-4321"; erro.hidden = false; tel.setAttribute("aria-invalid", "true"); tel.focus(); return; }
      ok.disabled = true;
      ok.textContent = "Um instante…";
      st.lead = { nome: n, whatsapp: t };
      var primeiro = n.split(" ")[0];
      track("generate_lead", { local: "orcamento-chat" });
      fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ acao: "contato", id: st.id, pagina: location.pathname, contexto: st.contexto || "", contato: st.lead }) })
        .then(function (r) { return r.json().catch(function () { return {}; }); })
        .then(function (d) { if (d.ok) st.contato = { nome: n, etapa: "inicial" }; })
        .catch(function () {})
        .then(function () {
          st.mensagens = [{ role: "assistant", content: pergunta(primeiro) }];
          salvar();
          desenharHistorico();
          if (matchMedia("(pointer: fine)").matches) ui.campo.focus();
        });
    });
    setTimeout(function () { if (matchMedia("(pointer: fine)").matches) nome.focus(); }, 60);
    return f;
  }

  function bolha(papel, texto, fotoUrl) {
    var b = el("div", "orc-msg orc-msg--" + (papel === "user" ? "eu" : "7arch"));
    if (fotoUrl) {
      var im = el("img", "orc-foto");
      im.src = fotoUrl;
      im.alt = "Foto enviada";
      b.appendChild(im);
    }
    if (texto) {
      texto.split(/\n{2,}/).forEach(function (par) { b.appendChild(el("p", null, par)); });
    }
    ui.lista.appendChild(b);
    return b;
  }

  function rolar() { ui.lista.scrollTop = ui.lista.scrollHeight; }

  function digitando(on) {
    var d = ui.lista.querySelector(".orc-digitando");
    if (on && !d) {
      d = el("div", "orc-msg orc-msg--7arch orc-digitando");
      d.setAttribute("aria-label", "Escrevendo");
      d.innerHTML = "<span></span><span></span><span></span>";
      ui.lista.appendChild(d);
      rolar();
    } else if (!on && d) d.remove();
  }

  function mostrarWhats() {
    if (ui.raiz.querySelector(".orc-whats")) return;
    var nome = st.lead ? st.lead.nome : "";
    var a = el("a", "orc-whats", "Falar agora com a Christal no WhatsApp");
    a.href = waLink("Olá, Christal! " + (nome ? "Aqui é " + nome + ". " : "") + "Acabei de conversar pelo site sobre o meu projeto.");
    a.target = "_blank";
    a.rel = "noopener";
    a.setAttribute("data-local", "orcamento-chat-fim");
    ui.form.insertBefore(a, ui.form.firstChild);
  }

  /* ---------- fotos ---------- */
  function prepararFoto(f) {
    if (!/^image\//.test(f.type)) return;
    var url = URL.createObjectURL(f);
    var img = new Image();
    img.onload = function () {
      var w = img.naturalWidth, h = img.naturalHeight, k = Math.min(1, MAX_LADO / Math.max(w, h));
      var c = document.createElement("canvas");
      c.width = Math.round(w * k);
      c.height = Math.round(h * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      var dataUrl = c.toDataURL("image/jpeg", 0.82);
      fotoPendente = { mime: "image/jpeg", base64: dataUrl.split(",")[1], url: url };
      ui.previa.textContent = "";
      var mini = el("img");
      mini.src = url;
      mini.alt = "";
      var tirar = el("button", "orc-tirar", "Remover foto");
      tirar.type = "button";
      tirar.addEventListener("click", function () { fotoPendente = null; ui.previa.hidden = true; ui.campo.focus(); });
      ui.previa.appendChild(mini);
      ui.previa.appendChild(el("span", null, "Foto pronta para enviar"));
      ui.previa.appendChild(tirar);
      ui.previa.hidden = false;
      ui.campo.focus();
    };
    img.onerror = function () { URL.revokeObjectURL(url); };
    img.src = url;
  }

  /* ---------- conversa ---------- */
  function enviar(texto) {
    texto = (texto || "").trim();
    if (enviando || (!texto && !fotoPendente)) return;
    var foto = fotoPendente;
    fotoPendente = null;
    ui.previa.hidden = true;
    ui.sug.hidden = true;
    ui.campo.value = "";
    autoAltura(ui.campo);

    bolha("user", texto, foto && foto.url);
    var registro = texto + (foto ? (texto ? "\n\n" : "") + "[enviou uma foto]" : "");
    st.mensagens.push({ role: "user", content: registro });
    if (foto) st.fotos++;
    salvar();
    if (st.mensagens.length === 2) track("orcamento_inicio", { local: location.pathname });

    enviando = true;
    ui.btn.disabled = true;
    digitando(true);

    var corpo = {
      id: st.id,
      pagina: location.pathname,
      contexto: st.contexto || "",
      fotos: st.fotos,
      registrado: st.contato ? st.contato.etapa : null,
      contato: st.lead,
      mensagens: st.mensagens.map(function (m, i, arr) {
        // o último turno vai com o texto puro; a foto segue à parte
        return i === arr.length - 1 && foto ? { role: m.role, content: texto || "Enviei uma foto." } : m;
      }),
      foto: foto ? { mime: foto.mime, base64: foto.base64 } : null,
    };

    fetch(API, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(corpo) })
      .then(function (r) { return r.json().catch(function () { return {}; }); })
      .then(function (d) {
        digitando(false);
        var resp = d.texto || "Tive uma instabilidade agora. Pode tentar de novo em instantes?";
        bolha("assistant", resp);
        if (!d.erro) {
          st.mensagens.push({ role: "assistant", content: resp });
        } else {
          st.mensagens.pop(); // a mensagem volta a ser enviável
          ui.campo.value = texto;
          mostrarWhats();
        }
        if (d.contato && (!st.contato || st.contato.etapa !== d.contato.etapa)) {
          if (d.contato.etapa === "completo") track("orcamento_completo", { local: "orcamento-chat" });
          st.contato = d.contato;
          if (d.contato.etapa === "completo") mostrarWhats();
        }
        salvar();
        rolar();
      })
      .catch(function () {
        digitando(false);
        st.mensagens.pop();
        salvar();
        ui.campo.value = texto;
        bolha("assistant", "Não consegui enviar agora. Confira a sua conexão e tente de novo, ou fale com a gente pelo WhatsApp.");
        mostrarWhats();
        rolar();
      })
      .then(function () {
        enviando = false;
        ui.btn.disabled = false;
        if (matchMedia("(pointer: fine)").matches) ui.campo.focus();
      });
  }

  /* ---------- gaveta ---------- */
  function abrir(origem) {
    if (!dlg) {
      dlg = el("dialog", "orc-dialogo");
      dlg.setAttribute("aria-labelledby", "orc-nome-gaveta");
      document.body.appendChild(dlg);
      montar(dlg, "gaveta");
      dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener("close", function () { document.documentElement.classList.remove("orc-aberto"); });
    }
    if (dlg.open) return;
    dlg.showModal();
    document.documentElement.classList.add("orc-aberto");
    rolar();
    // no toque, não abre o teclado nem acende o foco no Fechar
    var primeiro = st.lead ? ui.campo : ui.lista.querySelector("#orc-l-nome");
    if (matchMedia("(pointer: fine)").matches && primeiro) primeiro.focus(); else ui.lista.focus();
    track("orcamento_abrir", { local: origem || location.pathname });
  }

  var inline = document.getElementById("orc-inline");
  if (inline) {
    montar(inline, "pagina");
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-orcamento]");
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button === 1) return;
    e.preventDefault();
    if (a.getAttribute("aria-disabled") === "true") return;
    usarContexto(a);
    var menu = document.getElementById("mobile-nav");
    if (menu && !menu.hidden) { var mb = document.querySelector("[aria-controls='mobile-nav']"); if (mb) mb.click(); }
    if (inline) { (st.lead ? ui.campo : ui.lista.querySelector("#orc-l-nome")).focus(); ui.raiz.scrollIntoView({ block: "center" }); return; }
    abrir(a.getAttribute("data-local"));
  });

  if (location.hash === "#orcamento" && !inline) abrir("hash");
})();
