/* 7arch · calculadora (/calcular) e resumo de compra (/checkout). Depende de site.js. */
(function () {
  "use strict";
  var P = window.P7;
  if (!P || !P.dados) return;
  var C = P.dados.config;
  var brl = P.brl;

  function linkPagamento(p, m2, tipo) {
    var ck = p.checkout || {};
    if (ck.faixas) {
      for (var i = 0; i < ck.faixas.length; i++) if (m2 <= ck.faixas[i].ate) return ck.faixas[i][tipo] || "";
      return "";
    }
    return ck[tipo] || "";
  }
  function agoraDe(p, total) { return p.pagamento === "sinal" ? Math.round(total * 0.3) : total; }

  function montarItens(st) {
    var itens = [];
    var p = P.pacote(st.p);
    if (!p) return itens;
    itens.push({ p: p, valor: P.preco(p, st.m2, st.q), qtd: p.preco.tipo === "por_unidade" ? st.q : 1 });
    (st.a || []).forEach(function (slug) {
      var ad = P.pacote(slug);
      if (!ad || (p.inclui_addons || []).indexOf(slug) > -1 || slug === p.slug) return;
      itens.push({ p: ad, valor: P.preco(ad, st.m2, 1), qtd: 1 });
    });
    return itens;
  }
  function totais(itens) {
    var t = { total: 0, agora: 0, consulta: false };
    itens.forEach(function (it) {
      if (it.valor == null) { t.consulta = true; return; }
      t.total += it.valor;
      t.agora += agoraDe(it.p, it.valor);
    });
    return t;
  }
  function checkoutURL(st) {
    var u = new URL(document.querySelector("[data-root]").getAttribute("data-root") + "checkout/", location.href);
    u.searchParams.set("p", st.p);
    u.searchParams.set("m2", st.m2);
    if (st.q > 1) u.searchParams.set("q", st.q);
    if (st.a && st.a.length) u.searchParams.set("a", st.a.join(","));
    return u.toString();
  }
  function nomeItem(it) { return it.p.nome + (it.qtd > 1 ? " × " + it.qtd : ""); }
  function resumoTexto(st, itens, t) {
    var l = ["Olá! Montei meu projeto no site da 7arch:"];
    itens.forEach(function (it) { l.push("• " + nomeItem(it) + ": " + (it.valor == null ? "sob consulta" : brl.format(it.valor))); });
    l.push("Metragem: " + st.m2 + " m²");
    if (!t.consulta) l.push("Total: " + brl.format(t.total));
    return l.join("\n");
  }

  /* ================= CALCULADORA ================= */
  var calc = document.getElementById("calc");
  if (calc) {
    var params = new URLSearchParams(location.search);
    var st = { p: params.get("p") || "", m2: +params.get("m2") || C.m2_padrao, q: 1, a: [] };
    var passo = 1, iniciou = false;
    var form = calc.querySelector("form");
    var passos = calc.querySelectorAll(".passo");
    var marcadores = calc.querySelectorAll(".passos li");
    var m2In = document.getElementById("calc-m2");
    var m2Out = document.getElementById("calc-m2-out");

    if (st.p) { var r = form.querySelector('input[name=tipo][value="' + st.p + '"]'); if (r) r.checked = true; }
    m2In.value = Math.min(C.m2_max + 20, Math.max(C.m2_min, st.m2));

    function lerForm() {
      var tipo = form.querySelector("input[name=tipo]:checked");
      st.p = tipo ? tipo.value : "";
      st.m2 = +m2In.value;
      var amb = form.querySelectorAll("input[name=ambientes]:checked").length;
      st.q = Math.min(4, Math.max(1, amb));
      st.a = Array.prototype.map.call(form.querySelectorAll("input[name=addon]:checked"), function (i) { return i.value; });
    }
    function render() {
      lerForm();
      var p = P.pacote(st.p);
      m2Out.value = st.m2 > C.m2_max ? "mais de " + C.m2_max + " m²" : st.m2 + " m²";
      m2In.setAttribute("aria-valuetext", m2Out.value);
      // preços das opções de tipo
      form.querySelectorAll("[data-opcao-preco]").forEach(function (el) {
        var op = P.pacote(el.getAttribute("data-opcao-preco"));
        var v = P.preco(op, st.m2, op.preco.tipo === "por_unidade" ? st.q : 1);
        el.textContent = v == null ? "sob consulta" : brl.format(v) + (op.m2_max && st.m2 > op.m2_max ? " (só até " + op.m2_max + " m²)" : "");
      });
      // add-ons incluídos
      form.querySelectorAll("input[name=addon]").forEach(function (i) {
        var incl = p && (p.inclui_addons || []).indexOf(i.value) > -1;
        i.disabled = !!incl;
        if (incl) i.checked = false;
        i.closest(".opcao").classList.toggle("incluso", !!incl);
        var tag = i.closest(".opcao").querySelector("[data-incluso]");
        if (tag) tag.hidden = !incl;
      });
      // dica de ambientes
      var dica = document.getElementById("calc-dica");
      if (dica) dica.textContent = p && p.preco.tipo === "por_unidade"
        ? "Cada ambiente marcado conta como um projeto (até " + (p.preco.max || 4) + "). " + p.preco.nota + "."
        : p && p.preco.tipo === "fixo" ? "Este pacote tem preço fixo. A metragem nos ajuda a preparar a conversa." : "O preço do pacote muda conforme a faixa de metragem.";
      // resumo
      var itens = montarItens(st), t = totais(itens);
      var foraLimite = !!(p && p.m2_max && st.m2 > p.m2_max);
      var ul = document.getElementById("resumo-linhas");
      ul.innerHTML = "";
      if (!itens.length) { ul.innerHTML = "<li>Escolha o tipo de projeto.</li>"; }
      itens.forEach(function (it) {
        var li = document.createElement("li");
        var a = document.createElement("span"); a.textContent = nomeItem(it);
        var b = document.createElement("span"); b.textContent = it.valor == null ? "sob consulta" : brl.format(it.valor);
        li.append(a, b); ul.appendChild(li);
      });
      document.getElementById("resumo-total").textContent = !itens.length ? "—" : t.consulta ? "Sob consulta" : brl.format(t.total);
      var nota = document.getElementById("resumo-nota");
      nota.textContent = !itens.length || t.consulta ? !itens.length ? "Escolha o tipo de projeto." : "Acima de " + C.m2_max + " m² fazemos projeto sob medida, com proposta." :
        "No Pix: " + brl.format(t.total * (1 - C.desconto_pix)) + ". " + (p.pagamento === "sinal" ? "Você paga agora o sinal de 30% (" + brl.format(t.agora) + ")." : "Pagamento integral na contratação.") + " Prazo: " + p.prazo_texto + ".";
      var sm = document.getElementById("calc-sob-medida");
      if (sm) sm.hidden = !t.consulta;
      var ir = document.getElementById("calc-checkout");
      if (foraLimite) nota.textContent = "O " + p.nome + " é para até " + p.m2_max + " m². Para " + st.m2 + " m², escolha o Apê completo · Interiores.";
      var pronto = itens.length && !t.consulta && !foraLimite && passo === 4;
      ir.setAttribute("aria-disabled", String(!pronto));
      ir.href = pronto ? checkoutURL(st) : "#";
      ir.setAttribute("data-pacote", st.p);
      var wa = document.getElementById("calc-wa");
      if (wa) wa.href = P.waLink(resumoTexto(st, itens, t));
      var lead = document.getElementById("lead-resumo");
      if (lead) lead.value = resumoTexto(st, itens, t);
      // botão avançar do passo 1
      document.querySelector('[data-ir="2"]').disabled = !st.p;
    }
    function irPara(n) {
      passo = n;
      passos.forEach(function (s, i) { s.hidden = i !== n - 1; });
      marcadores.forEach(function (m, i) {
        if (i === n - 1) m.setAttribute("aria-current", "step"); else m.removeAttribute("aria-current");
        m.classList.toggle("feito", i < n - 1);
      });
      var h = passos[n - 1].querySelector("h2");
      if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: false }); }
      if (n === 4) P.track("calcular_fim", { pacote: st.p, m2: st.m2, valor: totais(montarItens(st)).total });
      render();
    }
    form.addEventListener("input", function () {
      if (!iniciou) { iniciou = true; P.track("calcular_inicio"); }
      render();
    });
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    calc.addEventListener("click", function (e) {
      var b = e.target.closest("[data-ir]");
      if (b) { e.preventDefault(); irPara(+b.getAttribute("data-ir")); }
    });
    render();
    if (st.p && params.get("p")) irPara(2);
  }

  /* ================= CHECKOUT (resumo antes do pagamento) ================= */
  var ck = document.getElementById("checkout");
  if (ck) {
    var q = new URLSearchParams(location.search);
    var s = { p: q.get("p") || "", m2: +q.get("m2") || C.m2_padrao, q: Math.max(1, +q.get("q") || 1), a: (q.get("a") || "").split(",").filter(Boolean) };
    var principal = P.pacote(s.p);
    if (principal && principal.m2_max && !q.get("m2")) s.m2 = principal.m2_max;
    var itens = montarItens(s), t = totais(itens);
    var vazio = document.getElementById("ck-vazio");
    if (!itens.length || t.consulta || (principal.m2_max && s.m2 > principal.m2_max)) { ck.hidden = true; vazio.hidden = false; return; }
    var p = itens[0].p;

    var lista = document.getElementById("ck-itens");
    itens.forEach(function (it) {
      var art = document.createElement("article");
      art.className = "bloco";
      var h = document.createElement("h2"); h.textContent = nomeItem(it);
      var v = document.createElement("p"); v.className = "preco-valor"; v.textContent = brl.format(it.valor);
      var dl = document.createElement("dl"); dl.className = "fatos";
      [["Prazo", it.p.prazo_texto], ["Revisões", it.p.revisoes_texto], ["Pagamento", it.p.pagamento === "sinal" ? "Sinal de 30%" : "Integral"], ["Metragem", it.p.preco.tipo === "faixa_m2" ? s.m2 + " m²" : it.p.m2_max ? "até " + it.p.m2_max + " m²" : "não se aplica"]]
        .forEach(function (par) { var dt = document.createElement("dt"); dt.textContent = par[0]; var dd = document.createElement("dd"); dd.textContent = par[1]; dl.append(dt, dd); });
      var ul = document.createElement("ul"); ul.className = "checks";
      it.p.entregaveis.forEach(function (x) { var li = document.createElement("li"); li.textContent = x; ul.appendChild(li); });
      var esc = document.createElement("h3"); esc.textContent = "Escopo";
      art.append(h, v, dl, esc, ul);
      lista.appendChild(art);
    });
    document.getElementById("ck-total").textContent = brl.format(t.total);
    document.getElementById("ck-agora").textContent = brl.format(t.agora);
    document.getElementById("ck-pix").textContent = brl.format(t.agora * (1 - C.desconto_pix));
    document.getElementById("ck-parcelas").textContent = C.parcelas_cartao + "x de " + P.brl2.format(t.agora / C.parcelas_cartao);
    document.getElementById("ck-condicoes").textContent = p.pagamento === "sinal" ? C.condicoes_sinal : "Pagamento integral na contratação.";
    var edit = document.getElementById("ck-editar");
    edit.href = edit.getAttribute("href") + "?p=" + encodeURIComponent(s.p) + "&m2=" + s.m2;

    var links = itens.map(function (it) { return { pix: linkPagamento(it.p, s.m2, "pix"), cartao: linkPagamento(it.p, s.m2, "cartao") }; });
    var direto = itens.length === 1 && links[0].pix && links[0].cartao;
    var bPix = document.getElementById("ck-btn-pix"), bCartao = document.getElementById("ck-btn-cartao"), bWa = document.getElementById("ck-btn-wa");
    var msg = resumoTexto(s, itens, t) + "\nQuero pagar o " + (p.pagamento === "sinal" ? "sinal" : "valor") + " de " + brl.format(t.agora) + ". Li e aceito os termos.";
    if (direto) { bPix.href = links[0].pix; bCartao.href = links[0].cartao; bWa.hidden = true; }
    else { bPix.hidden = true; bCartao.hidden = true; bWa.href = P.waLink(msg); }

    var expresso = document.getElementById("ck-expresso");
    function msgFinal() { return msg + (expresso && expresso.checked ? "\nPeço para começar antes do 8º dia." : "\nPosso começar a partir do 8º dia."); }
    if (expresso) expresso.addEventListener("change", function () {
      try { localStorage.setItem("7arch-expresso", expresso.checked ? "sim" : "nao"); } catch (e) {}
      if (!direto) bWa.href = P.waLink(msgFinal());
    });
    try { localStorage.setItem("7arch-expresso", "nao"); } catch (e) {}
    if (!direto) bWa.href = P.waLink(msgFinal());
    var aceite = document.getElementById("ck-aceite");
    function upd() {
      [bPix, bCartao, bWa].forEach(function (b) { b.setAttribute("aria-disabled", String(!aceite.checked)); b.tabIndex = aceite.checked ? 0 : -1; });
    }
    aceite.addEventListener("change", upd);
    upd();
    [bPix, bCartao, bWa].forEach(function (b) {
      b.addEventListener("click", function (e) {
        if (!aceite.checked) { e.preventDefault(); aceite.focus(); return; }
        P.track("checkout_click", { pacote: s.p, valor: t.agora, metodo: b.getAttribute("data-metodo") });
      });
    });
  }
})();
