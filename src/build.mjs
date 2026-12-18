// Gera o site estático a partir de data/*.json. Uso: node src/build.mjs
import fs from "node:fs";
import path from "node:path";
import { orc,
  ROOT, PAC, SITE, C, esc, brl, pac, marcar, pendente, precoPara, aPartirDe, pagamentoTxt, notaPreco, categoriaTxt,
  img, planta, chave, wa, agendar, checkoutHref, secHead, card, slider, faq, faixaAgenda, projCard,
  orgSchema, serviceSchema, faqSchema, layout,
} from "./lib.mjs";

const sitemap = [];
function gerar(caminho, opts) {
  const html = layout({ caminho, ...opts });
  const dest = path.join(ROOT, caminho, caminho.endsWith(".html") ? "" : "index.html");
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, html);
  if (!opts.noindex) sitemap.push(caminho);
}
const r = (caminho) => { const n = caminho.split("/").filter(Boolean).length; return n ? "../".repeat(n) : "./"; };

const principais = PAC.pacotes.filter((p) => p.categoria !== "addon");
const addons = PAC.pacotes.filter((p) => p.categoria === "addon");
const destaque = PAC.pacotes.filter((p) => p.destaque_home);
const minimo = Math.min(...principais.map(aPartirDe));
const proj = (slug) => SITE.projetos.find((p) => p.slug === slug);

const ETAPAS = [
  { t: "Briefing", d: "até 5 dias úteis", txt: "Conversa de 1h30 por vídeo ou no apto. Você manda a planta da construtora e fotos; nós medimos." },
  { t: "Layout", d: "até 10 dias úteis", txt: "Até 2 opções de distribuição dos ambientes. Você escolhe e pede ajustes dentro das revisões do pacote." },
  { t: "3D", d: "até 15 dias úteis", txt: "Imagens realistas de cada ambiente, com cores, materiais e móveis. Você vê o apto pronto antes de comprar qualquer coisa." },
  { t: "Executivo", d: "até 15 dias úteis", txt: "Marcenaria, pisos, forro, pontos elétricos e lista de compras: o projeto completo, pronto para executar." },
  { t: "Entrega", d: "na entrega", txt: "Apresentamos o projeto, entregamos os arquivos e indicamos profissionais de confiança. Se quiser, acompanhamos a obra." },
];
const ETAPA_DIAS = [5, 10, 15, 15, 0];
const etapasHtml = (detalhe = false, total = true) => `<div class="crono">
  ${total ? `<p class="crono-total"><span>${ETAPA_DIAS.reduce((a, b) => a + b, 0)} dias úteis, do briefing ao executivo</span></p>` : ""}
  <ol class="etapas">${ETAPAS.map((e, i) => `<li class="etapa" style="--dias:${ETAPA_DIAS[i]}"><span class="etapa-cota"><span>${e.d}</span></span><span class="etapa-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><h3>${e.t}</h3>${detalhe ? `<p>${e.txt}</p>` : `<p>${e.txt.split(". ")[0].replace(/\.?$/, ".")}</p>`}</li>`).join("")}</ol>
</div>`;


/* Ancoragem: o projeto perto do custo da obra */
const ancoraHtml = (root) => {
  const p = pac("ape-completo-interiores"), m2 = 90, v = precoPara(p, m2), obra = 400000;
  return `<aside class="ancora" aria-labelledby="anc-t">
  <h3 id="anc-t">Quanto o projeto pesa no custo total</h3>
  <div class="ancora-barra" role="img" aria-label="Barra: o projeto ocupa ${(v / obra * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% do custo total"><span style="--pct:${(v / obra * 100).toFixed(2)}%"></span></div>
  <div class="ancora-conta">
    <p><span>Obra, marcenaria e móveis de um apto de ${m2} m²</span><strong>${brl(obra)}</strong></p>
    <p><span>${esc(p.nome)} para ${m2} m²</span><strong class="preco-mini">${brl(v)}</strong></p>
    <p class="ancora-total"><span>O projeto representa</span><strong>${(v / obra * 100).toLocaleString("pt-BR", { maximumFractionDigits: 1 })}% do total</strong></p>
  </div>
  <p class="muted">Exemplo ilustrativo. O projeto costuma custar de 1% a 3% do que se gasta na obra e ajuda a evitar compras erradas e retrabalho, que saem bem mais caros.</p>
</aside>`;
};

/* Amostra do entregável: ilustrações de prancha em linha fina */
const folhaLayout = `<svg class="folha" viewBox="0 0 220 240" fill="none" stroke="currentColor" stroke-width="1" role="img" aria-label="Ilustração de prancha de layout"><rect x="10" y="10" width="200" height="220"/><path d="M20 20h180v150H20zM20 90h70M90 20v40M90 80v90M140 120h60M140 120v50"/><rect x="30" y="30" width="45" height="30" stroke-dasharray="2 2"/><rect x="105" y="35" width="40" height="22" rx="3"/><circle cx="170" cy="60" r="14"/><rect x="30" y="110" width="40" height="45"/><rect x="150" y="135" width="40" height="25"/><path d="M20 185h180M20 200h120M20 212h90" stroke-width=".6"/></svg>`;
const folhaMarcenaria = `<svg class="folha" viewBox="0 0 220 240" fill="none" stroke="currentColor" stroke-width="1" role="img" aria-label="Ilustração de vista de marcenaria"><rect x="10" y="10" width="200" height="220"/><rect x="30" y="35" width="160" height="120"/><path d="M30 75h160M83 35v120M137 35v120M30 120h53M137 100h53"/><path d="M78 95v10M88 95v10M132 130v10M142 130v10" stroke-width="2"/><path d="M30 170h160M30 166v8M190 166v8M83 166v8M137 166v8" stroke-width=".6"/><path d="M20 195h120M20 207h150M20 219h80" stroke-width=".6"/></svg>`;
const folhaLista = `<svg class="folha" viewBox="0 0 220 240" fill="none" stroke="currentColor" stroke-width="1" role="img" aria-label="Ilustração de lista de compras"><rect x="10" y="10" width="200" height="220"/><path d="M20 30h180M20 50h180M20 70h180M20 90h180M20 110h180M20 130h180M20 150h180M20 170h180"/><path d="M60 30v140M160 30v140" stroke-width=".6"/>${[40, 60, 80, 100, 120, 140, 160].map((y) => `<rect x="25" y="${y - 6}" width="28" height="12" stroke-width=".6"/><path d="M68 ${y}h${50 + (y % 30)}M168 ${y}h22" stroke-width=".8"/>`).join("")}<path d="M120 200h80" stroke-width="2"/></svg>`;
const entregavelHtml = (root) => `<div class="entregavel" tabindex="0" role="region" aria-label="Exemplos do que você recebe">
  <figure>${folhaLayout}<figcaption><strong>Layout</strong>Planta com a distribuição de móveis, medidas e circulação.</figcaption></figure>
  <figure>${img("projeto-2", "Dormitório do Apto J+M pronto", { root, sizes: "(min-width: 1000px) 280px, 78vw", cls: "folha" })}<figcaption><strong>3D realista</strong>Foto do Apto J+M pronto: ficou como o 3D mostrou.</figcaption></figure>
  <figure>${folhaMarcenaria}<figcaption><strong>Marcenaria</strong>Vistas e cortes com medidas para o marceneiro orçar igual.</figcaption></figure>
  <figure>${folhaLista}<figcaption><strong>Lista de compras</strong>Cada item com link, quantidade e preço de referência.</figcaption></figure>
</div>
<p class="muted mt-1"><small>Pranchas ilustrativas. Na conversa de apresentação mostramos um projeto real completo.</small></p>`;

const casalHtml = (root, n = 5) => `<div class="casal">
  <div class="casal-foto">${img("sobre", "Christal e Rodrigo, fundadores da 7arch", { root, sizes: "(min-width: 860px) 420px, 90vw" })}</div>
  <div class="casal-txt">
    ${secHead(n, "Quem faz", "Somos um casal. Você fala direto com quem desenha.")}
    <p>A 7arch nasceu em 2017, quando voltamos de uma temporada fora do Brasil com muitas referências e vontade de trabalhar juntos. Desde então foram mais de 100 projetos em São Paulo.</p>
    <p>Somos só nós dois. Não há atendimento terceirizado nem estagiário no seu projeto, e por isso trabalhamos com pacotes de escopo fechado: você sabe o que vai receber, quando e por quanto.</p>
    <ul class="selos"><li>Desde 2017</li><li>+100 projetos</li>${pendente(SITE.empresa.cau_arquiteta) ? "" : `<li>CAU ${esc(SITE.empresa.cau_arquiteta)}</li>`}</ul>
    <p><a class="link" href="${root}sobre/">Conheça nossa história</a></p>
  </div>
</div>`;

const depoHtml = (root) => `<div class="depo">
  <div class="depo-video"><video controls playsinline preload="none" poster="${root}assets/img/depo-poster-720.webp" width="720" height="1280" aria-label="Vídeo: casal de clientes conta como foi o projeto"><source src="${root}images/depoimento.mp4" type="video/mp4"></video></div>
  <div>
    ${secHead(6, "Depoimentos", "Quem já recebeu a chave e passou por isso")}
    <p class="lead">Neste vídeo, um casal de clientes conta como foi sair do apartamento entregue pela construtora até a mudança.</p>
    <p class="mt-1"><a class="link" href="${SITE.contato.instagram}" target="_blank" rel="noopener">Veja mais no Instagram ${SITE.contato.instagram_handle}</a></p>
  </div>
</div>`;

const AD_PROJ = { "antes-depois-jm.mp4": "ad-jm", "antes-depois-ns.mp4": "ad-ns" };
const antesDepoisHtml = (root) => `<div class="ad-grid">
  <div>${slider("ad-jm-antes", "ad-jm-depois", "Apto J+M, Moema. Arraste para comparar.", root, "projetos/ape-jm-moema/")}</div>
  <div class="videos-ad">
    ${slider("ad-jm2-antes", "ad-jm2-depois", "Apto J+M · Moema · 140 m²", root, "projetos/ape-jm-moema/")}
    ${slider("ad-ns-antes", "ad-ns-depois", "Apto N+S · Jardins · 120 m²", root, "projetos/ape-ns-jardins/")}
  </div>
</div>`;

/* ================= HOME ================= */
/* Hero em carrossel: três fotos de projetos diferentes, cada uma leva ao seu projeto. */
const SLIDES = [
  { foto: "projeto-1", proj: "ape-jm-moema", alt: "Sala de estar do Apto J+M, em Moema, com iluminação indireta e marcenaria clara" },
  { foto: "apto-ns-2", proj: "ape-ns-jardins", alt: "Sala de jantar integrada do Apto N+S, nos Jardins, com vista da cidade" },
  { foto: "projeto-2", proj: "ape-jm-moema", alt: "Dormitório do Apto J+M com cabeceira de madeira e cortina de linho", legenda: "Apto J+M · Moema · dormitório" },
];
const portCard = (pr, root, i) => `<a class="port${i === 0 ? " port--grande" : ""}" href="${root}projetos/${pr.slug}/">
  <span class="port-img">${img(i === 0 && pr.fotos.includes("apto-jm-3") ? "apto-jm-3" : pr.capa, `${pr.nome}, ${pr.bairro}`, { root, sizes: i === 0 ? "(min-width: 900px) 1200px, 100vw" : "(min-width: 900px) 400px, (min-width: 600px) 50vw, 100vw" })}</span>
  <span class="port-txt"><strong>${esc(pr.nome)} · ${esc(pr.bairro)}</strong><span>${pr.m2} m²${pr.fotos.length > 1 ? ` · ${pr.fotos.length} fotos` : ""}</span></span>
</a>`;
{
  const c = "";
  const root = r(c);
  const corpo = `
<section class="hero" aria-labelledby="hero-t" data-carrossel>
  <div class="hero-slides" aria-roledescription="carrossel" aria-label="Projetos da 7arch">
    ${SLIDES.map((sl, i) => {
      const pr = proj(sl.proj);
      return `<figure class="hero-slide${i === 0 ? " is-on" : ""}" aria-roledescription="slide" aria-label="${i + 1} de ${SLIDES.length}"${i ? ' aria-hidden="true"' : ""}>
      ${img(sl.foto, sl.alt, { root, eager: i === 0, sizes: "100vw" })}
      <figcaption><a href="${root}projetos/${pr.slug}/"${i ? ' tabindex="-1"' : ""}>${esc(sl.legenda || `${pr.nome} · ${pr.bairro} · ${pr.m2} m²`)}</a></figcaption>
    </figure>`;
    }).join("\n    ")}
  </div>
  <div class="hero-txt container">
    <h1 id="hero-t">Arquitetura e interiores para apartamentos novos</h1>
    <p class="lead">Desde 2017, mais de 100 aptos recém-entregues em São Paulo. Projetos completos, prontos para executar.</p>
    <div class="btn-row">${orc(root, { cls: "btn btn--luz", local: "hero" })}<a class="btn btn--linha" href="#projetos">Ver projetos</a></div>
  </div>
  <div class="hero-ctrl container">
    <div class="hero-dots" role="group" aria-label="Escolher foto">
      ${SLIDES.map((_, i) => `<button type="button" aria-label="Foto ${i + 1} de ${SLIDES.length}"${i === 0 ? ' aria-current="true"' : ""}><span></span></button>`).join("")}
    </div>
    <button type="button" class="hero-pausa" aria-label="Pausar as fotos" hidden><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3v10M11 3v10"/></svg></button>
  </div>
</section>

<section class="section" id="projetos" aria-labelledby="port-t">
  <div class="container">
    ${secHead(1, "Projetos", "Projetos", "Apartamentos recém-entregues em São Paulo, do layout à marcenaria.", { id: "port-t" })}
    <div class="portfolio">${SITE.projetos.map((pr, i) => portCard(pr, root, i)).join("")}</div>
    <p class="mt-2"><a class="link" href="${root}projetos/">Ver todos os projetos</a></p>
  </div>
</section>

<section class="section section--bege" aria-labelledby="ad-t">
  <div class="container">
    ${secHead(2, "Antes e depois", "Do apto sem identidade ao lar da sua família", "", { id: "ad-t" })}
    ${antesDepoisHtml(root)}
  </div>
</section>

<section class="section" aria-labelledby="cf-t">
  <div class="container">
    ${secHead(3, "Como funciona", "Como trabalhamos", "No apto completo são 45 dias úteis do briefing ao projeto executivo.", { id: "cf-t" })}
    ${etapasHtml()}
    <p class="mt-1 muted">O projeto sai pronto para executar e, se você quiser, acompanhamos a obra para que ela fique como no projeto. <a class="link" href="${root}como-funciona/">Entenda cada etapa</a></p>
  </div>
</section>

<section class="section section--bege" aria-label="Quem faz"><div class="container">${casalHtml(root)}</div></section>

<section class="section" aria-label="Depoimentos"><div class="container">${depoHtml(root)}</div></section>

<section class="section section--verde orc-convite" id="contratar" aria-labelledby="ct-t">
  <div class="container orc-convite-grade">
    <div>
      <h2 id="ct-t">Vamos conversar sobre o seu projeto</h2>
      <p class="lead">Conte o que você imagina e, se quiser, mande fotos ou a planta. Nossa assistente organiza tudo e a Christal retorna pessoalmente com os próximos passos.</p>
    </div>
    <div class="btn-row">${orc(root, { cls: "btn btn--claro", local: "home-convite" })}${agendar(root, { cls: "btn btn--linha", local: "home-convite" })}</div>
  </div>
</section>

<section class="section" aria-labelledby="faq-t">
  <div class="container">
    ${secHead(8, "Dúvidas", "Perguntas frequentes", "", { id: "faq-t" })}
    ${faq(SITE.faq.filter((f) => f.home))}
    <p class="mt-2"><a class="link" href="${root}faq/">Ver todas as dúvidas</a></p>
  </div>
</section>
`;
  gerar(c, {
    titulo: "Arquitetura e interiores para apartamento novo em SP | 7arch",
    desc: "Arquitetura e interiores para apartamentos novos e casas em São Paulo desde 2017. Projetos completos, prontos para executar, com acompanhamento de obra se você quiser.",
    corpo, barra: false, headerSobre: true,
    schema: [orgSchema(), faqSchema(SITE.faq.filter((f) => f.home))],
  });
}

/* ================= PACOTES ================= */
{
  const c = "pacotes/";
  const root = r(c);
  const cols = PAC.comparativo.colunas.map(pac);
  const linhas = PAC.comparativo.linhas;
  const tabela = `<div class="tabela-wrap" tabindex="0" role="region" aria-label="Tabela comparativa dos pacotes">
<table class="tabela" id="tabela-comp">
  <caption>Compare o que cada pacote inclui</caption>
  <thead><tr><th scope="col"><span class="sr-only">Item</span></th>${cols.map((p) => `<th scope="col"><a href="${root}pacotes/${p.slug}/">${esc(p.nome)}</a></th>`).join("")}</tr></thead>
  <tbody>
    <tr><th scope="row">Preço</th>${cols.map((p) => `<td class="td-preco"${p.preco.tipo === "faixa_m2" ? ` data-preco="${p.slug}"` : ""}>${brl(precoPara(p))}</td>`).join("")}</tr>
    <tr><th scope="row">Prazo</th>${cols.map((p) => `<td>${p.prazo_dias} dias úteis</td>`).join("")}</tr>
    <tr><th scope="row">Revisões</th>${cols.map((p) => `<td>${p.revisoes || "—"}</td>`).join("")}</tr>
    <tr><th scope="row">Pagamento</th>${cols.map((p) => `<td>${pagamentoTxt(p)}</td>`).join("")}</tr>
    ${linhas.map((l, i) => `<tr${i >= PAC.comparativo.visiveis ? ' class="extra"' : ""}><th scope="row">${esc(l.item)}</th>${cols.map((p) => (l.em.includes(p.slug) ? '<td class="sim">Sim</td>' : '<td class="nao"><span aria-hidden="true">—</span><span class="sr-only">Não</span></td>')).join("")}</tr>`).join("")}
  </tbody>
</table></div>
<button class="btn btn--ghost tabela-mais" data-tabela-toggle aria-controls="tabela-comp" aria-expanded="false">Ver todos os itens</button>`;

  const corpo = `
<section class="page-hero">${planta()}
  <div class="container">
    <h1>Pacotes e preços</h1>
    <p class="lead">Preços do projeto completo, pronto para executar. Pix com 5% de desconto e cartão em até ${C.parcelas_cartao}x.</p>
  </div>
</section>
<section class="section" id="lista" aria-labelledby="l-t">
  <div class="container">
    ${secHead(1, "Projetos", "Para o seu apto", "Mova o seletor para ver o preço dos pacotes completos na metragem do seu apartamento.", { id: "l-t" })}
    <div class="m2" data-m2="main">
      <label for="m2-sel">Metragem privativa do apartamento</label>
      <div class="m2-linha"><input type="range" id="m2-sel" min="${C.m2_min}" max="${C.m2_max}" step="5" value="${C.m2_padrao}"><output for="m2-sel">${C.m2_padrao} m²</output></div>
      <small>Acima de ${C.m2_max} m² ou casa: <a class="link" href="${root}sob-medida/">projeto sob medida</a>.</small>
    </div>
    <div class="cards cards--3">${[...principais].sort((a, b) => (b.categoria === "completo") - (a.categoria === "completo")).map((p) => card(p, root, { m2Dinamico: true, local: "pacotes" })).join("")}</div>
    ${ancoraHtml(root)}
  </div>
</section>
<section class="section section--bege" aria-labelledby="comp-t">
  <div class="container">
    ${secHead(2, "Comparativo", "O que cada pacote entrega", "", { id: "comp-t" })}
    ${tabela}
  </div>
</section>
<section class="section" aria-labelledby="ad-t2">
  <div class="container">
    ${secHead(3, "Complementos", "Para somar ao seu projeto", "Contrate junto com o projeto ou depois.", { id: "ad-t2" })}
    <div class="cards cards--3">${addons.map((p) => card(p, root, { local: "addons" })).join("")}</div>
  </div>
</section>
${faixaAgenda(root, { local: "pacotes", pacote: true })}`;
  gerar(c, {
    titulo: "Pacotes e preços de projeto de interiores | 7arch",
    desc: `Compare os pacotes de projeto de interiores e arquitetura para apartamento novo: preço por metragem, prazo e revisões. A partir de ${brl(minimo)}.`,
    corpo, crumbs: [[c, "Pacotes"]], dadosPacotes: true, barra: true,
    schema: [orgSchema(), { "@type": "OfferCatalog", name: "Pacotes de projeto 7arch", itemListElement: PAC.pacotes.map((p) => ({ ...serviceSchema(p).offers, itemOffered: { "@type": "Service", name: p.nome, description: p.resumo, url: `${SITE.url}/pacotes/${p.slug}/` } })) }],
  });
}

/* ================= PÁGINA DE CADA PACOTE ================= */
for (const p of PAC.pacotes) {
  const c = `pacotes/${p.slug}/`;
  const root = r(c);
  const faixa = p.preco.tipo === "faixa_m2";
  const unid = p.preco.tipo === "por_unidade";
  const relacionados = SITE.projetos.filter((x) => x.pacote === p.slug).slice(0, 3);
  const inclusos = (p.inclui_addons || []).map(pac);
  const extras = addons.filter((a) => a.slug !== p.slug && !(p.inclui_addons || []).includes(a.slug));
  const faqs = SITE.faq.filter((f) => ["Vocês acompanham a obra?", "Como funciona o pagamento?", "Posso desistir depois de pagar?", "Quantas revisões estão incluídas?"].includes(f.p));

  const compra = `<aside class="compra" aria-label="Contratar ${esc(p.nome)}">
  ${faixa ? `<div class="m2" data-m2=".compra"><label for="m2-p">Metragem do apartamento</label><div class="m2-linha"><input type="range" id="m2-p" min="${C.m2_min}" max="${C.m2_max}" step="5" value="${C.m2_padrao}"><output for="m2-p">${C.m2_padrao} m²</output></div></div>` : ""}
  ${unid ? `<div class="qtd" data-qtd="${p.slug}"><span>Ambientes</span><button type="button" data-d="-1" aria-label="Menos um ambiente">−</button><output aria-live="polite">1</output><button type="button" data-d="1" aria-label="Mais um ambiente">+</button></div>` : ""}
  <div class="preco"><span class="preco-de">${faixa ? "para o seu apto" : unid ? "total" : "preço fechado"}</span><span class="preco-valor" data-preco="${p.slug}">${brl(precoPara(p))}</span><span class="preco-nota">${esc(notaPreco(p))}</span></div>
  <p class="pix">No Pix: <strong data-pix="${p.slug}">${brl(precoPara(p) * (1 - C.desconto_pix))}</strong> · ou em até ${C.parcelas_cartao}x no cartão</p>
  <dl class="fatos"><div><dt>Prazo</dt><dd>${esc(p.prazo_texto)}</dd></div><div><dt>Revisões</dt><dd>${esc(p.revisoes_texto)}</dd></div><div><dt>Pagamento</dt><dd>${p.pagamento === "sinal" ? "Sinal de 30%" : "100% na contratação"}</dd></div></dl>
  <a class="btn btn--cta btn--bloco" href="${checkoutHref(root, p)}" data-checkout data-pacote="${p.slug}" data-local="pacote">Contratar agora</a>
  ${p.categoria !== "addon" ? `<a class="btn btn--ghost btn--bloco" href="${root}calcular/?p=${p.slug}" data-local="pacote">Somar complementos</a>` : ""}
  ${agendar(root, { cls: "link center", txt: "Prefiro conversar antes", local: "pacote" })}
</aside>`;

  const corpo = `
<section class="page-hero" data-view-pacote="${p.slug}">${planta()}
  <div class="container pacote-topo">
    <div>
      <span class="card-tipo">${categoriaTxt[p.categoria]}</span>
      <h1>${esc(p.nome).replace(" · ", "&nbsp;· ")}</h1>
      <p class="lead">${esc(p.resumo)}</p>
      <h2 class="mt-2">O que você recebe</h2>
      <ul class="checks mt-1">${p.entregaveis.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
      ${inclusos.length ? `<p class="aviso">Incluso neste pacote: ${inclusos.map((a) => `<a class="link" href="${root}pacotes/${a.slug}/">${esc(a.nome)}</a>`).join(", ")}.</p>` : ""}
    </div>
    ${compra}
  </div>
</section>
<section class="section" aria-labelledby="pq-t">
  <div class="container">
    ${secHead(1, "Para quem é", "Este pacote faz sentido para você?", "", { id: "pq-t" })}
    <div class="pq">
      <div><h3>É para você se</h3><ul class="checks">${p.para_quem.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
      ${p.para_quem_nao.length ? `<div><h3>Não é para você se</h3><ul class="checks checks--nao">${p.para_quem_nao.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>` : ""}
    </div>
    ${p.slug !== "acompanhamento-de-obra" ? `<p class="aviso">O projeto sai pronto para executar. Se quiser, acompanhamos a obra: veja o <a class="link" href="${root}pacotes/acompanhamento-de-obra/">Acompanhamento de obra</a>.</p>` : ""}
  </div>
</section>
${p.categoria === "completo" ? `<section class="section section--bege" aria-labelledby="et-t"><div class="container">${secHead(2, "Etapas", `${p.prazo_dias} dias úteis, do briefing ao executivo`, "", { id: "et-t" })}${etapasHtml(false, false)}</div></section>
<section class="section section--areia" aria-labelledby="ex-t"><div class="container">${secHead(3, "Amostra", "Como é o entregável", "", { id: "ex-t" })}${entregavelHtml(root)}</div></section>` : ""}
${relacionados.length ? `<section class="section" aria-labelledby="pr-t"><div class="container">${secHead(4, "Projetos", "Projetos equivalentes a este pacote", "", { id: "pr-t" })}<div class="projetos projetos--3">${relacionados.map((x) => projCard(x, root)).join("")}</div></div></section>` : ""}
${extras.length && p.categoria !== "addon" ? `<section class="section" aria-labelledby="ex2-t"><div class="container">${secHead(5, "Complementos", "Some ao seu projeto", "", { id: "ex2-t" })}<div class="cards cards--3">${extras.map((a) => card(a, root, { itens: 3, local: "pacote-addons" })).join("")}</div></div></section>` : ""}
<section class="section section--bege" aria-labelledby="fq-t"><div class="container">${secHead(6, "Dúvidas", "Antes de contratar", "", { id: "fq-t" })}${faq(faqs)}</div></section>
${faixaAgenda(root, { local: "pacote-" + p.slug, pacote: true })}`;
  gerar(c, {
    titulo: `${p.nome}: ${p.preco.tipo === "fixo" ? brl(p.preco.valor) : "a partir de " + brl(aPartirDe(p))} | 7arch`,
    desc: `${p.resumo} ${p.preco.tipo === "fixo" ? brl(p.preco.valor) : "A partir de " + brl(aPartirDe(p))}, prazo de ${p.prazo_dias} dias úteis.`,
    corpo, crumbs: [["pacotes/", "Pacotes"], [c, p.nome]], dadosPacotes: true, barra: true,
    schema: [serviceSchema(p), faqSchema(faqs)],
  });
}

/* ================= CALCULAR ================= */
{
  const c = "calcular/";
  const root = r(c);
  const opTipo = principais.concat(pac("kit-condominio")).map((p) => `<label class="opcao"><input type="radio" name="tipo" value="${p.slug}" required><span><strong>${esc(p.nome)}</strong><span class="desc">${esc(p.resumo)}</span></span><span class="opcao-preco" data-opcao-preco="${p.slug}">${brl(precoPara(p))}</span></label>`).join("");
  const ambientes = ["Sala de estar e jantar", "Cozinha", "Varanda", "Suíte", "Dormitório", "Home office", "Banheiro", "Lavanderia"];
  const opAddon = addons.map((p) => `<label class="opcao"><input type="checkbox" name="addon" value="${p.slug}"><span><strong>${esc(p.nome)}</strong><span class="desc">${esc(p.resumo)}</span><span class="desc" data-incluso hidden> Já incluso no pacote escolhido.</span></span><span class="opcao-preco">${brl(precoPara(p))}</span></label>`).join("");
  const corpo = `
<section class="page-hero">${planta()}
  <div class="container"><h1>Calcule seu projeto</h1><p class="lead">Três passos e você vê o preço, o prazo e o que está incluso. Sem cadastro.</p></div>
</section>
<section class="section" aria-label="Calculadora">
  <div class="container calc" id="calc">
    <form novalidate>
      <ol class="passos" role="list"><li aria-current="step">1. Tipo</li><li>2. Metragem</li><li>3. Complementos</li><li>4. Resumo</li></ol>
      <fieldset class="passo"><legend class="sr-only">Passo 1</legend>
        <h2>Que tipo de projeto você precisa?</h2>
        <div class="opcoes">${opTipo}</div>
        <div class="passo-nav"><span></span><button type="button" class="btn" data-ir="2">Continuar</button></div>
      </fieldset>
      <fieldset class="passo" hidden><legend class="sr-only">Passo 2</legend>
        <h2>Metragem e ambientes</h2>
        <div class="m2"><label for="calc-m2">Metragem privativa</label><div class="m2-linha"><input type="range" id="calc-m2" name="m2" min="${C.m2_min}" max="${C.m2_max + 20}" step="5" value="${C.m2_padrao}"><output id="calc-m2-out" for="calc-m2">${C.m2_padrao} m²</output></div><small id="calc-dica">O preço do pacote muda conforme a faixa de metragem.</small></div>
        <fieldset class="campo"><legend>Quais ambientes entram no projeto?</legend>
          <div class="opcoes">${ambientes.map((a, i) => `<label class="opcao"><input type="checkbox" name="ambientes" value="${a}"${i === 0 ? " checked" : ""}><span><strong>${a}</strong></span><span></span></label>`).join("")}</div>
        </fieldset>
        <div class="passo-nav"><button type="button" class="btn btn--ghost" data-ir="1">Voltar</button><button type="button" class="btn" data-ir="3">Continuar</button></div>
      </fieldset>
      <fieldset class="passo" hidden><legend class="sr-only">Passo 3</legend>
        <h2>Quer somar algum complemento?</h2>
        <div class="opcoes">${opAddon}</div>
        <div class="passo-nav"><button type="button" class="btn btn--ghost" data-ir="2">Voltar</button><button type="button" class="btn" data-ir="4">Ver resumo</button></div>
      </fieldset>
      <div class="passo" hidden>
        <h2>Seu projeto</h2>
        <p>Confira o resumo ao lado. Na próxima tela você vê o escopo completo, a política de 7 dias e escolhe a forma de pagamento.</p>
        <div class="btn-row mt-2"><button type="button" class="btn btn--ghost" data-ir="3">Voltar</button>${agendar(root, { cls: "btn btn--ghost", txt: "Agendar conversa", local: "calcular" })}<a class="btn" id="calc-wa" href="${wa()}" target="_blank" rel="noopener" data-local="calcular">Enviar pelo WhatsApp</a></div>
        <div class="bloco mt-2">
          <h3>Quer receber este orçamento por e-mail?</h3>
          <form class="form" action="${SITE.formspree}" method="POST" data-ajax data-ok="lead-ok" data-track-ok="lead_calculadora">
            <input type="hidden" name="_subject" value="Orçamento pela calculadora · 7arch"><input type="hidden" name="resumo" id="lead-resumo">
            <input class="hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
            <div class="form-2"><div class="campo"><label for="l-nome">Nome</label><input id="l-nome" name="nome" required autocomplete="name"></div><div class="campo"><label for="l-email">E-mail</label><input id="l-email" name="email" type="email" required autocomplete="email"></div></div>
            <div class="campo"><label for="l-emp">Empreendimento ou bairro (opcional)</label><input id="l-emp" name="empreendimento"></div>
            <button class="btn" type="submit">Receber por e-mail</button>
          </form>
          <p class="form-ok" id="lead-ok" tabindex="-1" hidden>Pronto! Enviamos para o seu e-mail em até 1 dia útil.</p>
        </div>
      </div>
    </form>
    <aside class="resumo" aria-live="polite" aria-label="Resumo do orçamento">
      <h2>Resumo</h2>
      <ul class="resumo-linhas" id="resumo-linhas"><li>Escolha o tipo de projeto.</li></ul>
      <div class="resumo-total"><span>Total do projeto</span><strong id="resumo-total">—</strong></div>
      <small id="resumo-nota"></small>
      <a class="btn btn--ghost btn--bloco" id="calc-sob-medida" href="${root}sob-medida/" hidden data-local="calcular">Ir para o projeto sob medida</a>
      <a class="btn btn--cta btn--bloco" id="calc-checkout" href="#" aria-disabled="true" data-local="calcular">Revisar e contratar</a>
    </aside>
  </div>
</section>`;
  gerar(c, {
    titulo: "Calcule o preço do projeto do seu apartamento | 7arch",
    desc: "Simule o preço do projeto de interiores ou arquitetura do seu apartamento novo pela metragem, em 3 passos.",
    corpo, crumbs: [[c, "Calcular"]], dadosPacotes: true, scripts: ["calc.js"], barra: false,
  });
}

/* ================= CHECKOUT (resumo antes de pagar) ================= */
{
  const c = "checkout/";
  const root = r(c);
  const e = SITE.empresa;
  const corpo = `
<section class="page-hero"><div class="container"><h1>Revise antes de pagar</h1><p class="lead">Confira escopo, prazo e condições. O pagamento é feito em ambiente seguro do provedor de pagamento.</p></div></section>
<section class="section">
  <div class="container">
    <div class="checkout" id="checkout">
      <div class="grid-1" id="ck-itens" style="display:grid;gap:1rem"></div>
      <aside class="resumo">
        <h2>Pagamento</h2>
        <ul class="resumo-linhas"><li><span>Total do projeto</span><span id="ck-total"></span></li><li><span>A pagar agora</span><strong id="ck-agora"></strong></li></ul>
        <ul class="resumo-linhas"><li><span>Pix (5% off)</span><span id="ck-pix"></span></li><li><span>Cartão</span><span>até <span id="ck-parcelas"></span></span></li></ul>
        <small id="ck-condicoes"></small>
        <label class="aceite"><input type="checkbox" id="ck-aceite"><span>Li e aceito os <a class="link" href="${root}termos/" target="_blank">termos de contratação</a> e a <a class="link" href="${root}cancelamento/" target="_blank">política de cancelamento</a>, e peço que o trabalho comece logo após o pagamento.</span></label>
        <div class="pagar">
          <a class="btn btn--cta btn--bloco" id="ck-btn-pix" href="#" data-metodo="pix" data-notrack>Pagar com Pix</a>
          <a class="btn btn--bloco" id="ck-btn-cartao" href="#" data-metodo="cartao" data-notrack>Pagar com cartão</a>
          <a class="btn btn--cta btn--bloco" id="ck-btn-wa" href="#" target="_blank" rel="noopener" data-metodo="whatsapp" data-notrack>Receber link de pagamento no WhatsApp</a>
        </div>
        <small>Você pode desistir em até 7 dias corridos (art. 49 do CDC). Devolvemos o valor pago menos o trabalho já feito, conforme a <a class="link" href="${root}cancelamento/" target="_blank">política de cancelamento</a>.</small>
        <a class="link" id="ck-editar" href="${root}calcular/">Alterar metragem ou complementos</a>
      </aside>
    </div>
    <div id="ck-vazio" hidden class="bloco"><h2>Nenhum pacote selecionado</h2><p>Escolha um pacote ou use a calculadora. Acima de ${C.m2_max} m², o caminho é o projeto sob medida.</p><div class="btn-row"><a class="btn btn--cta" href="${root}pacotes/">Ver pacotes</a><a class="btn btn--ghost" href="${root}sob-medida/">Projeto sob medida</a></div></div>
    <div class="bloco mt-2">
      <h2>Quem está vendendo</h2>
      <p>${[pendente(e.razao_social) ? "7arch Arquitetura e Interiores" : esc(e.razao_social) + (pendente(e.cnpj) ? "" : ` · CNPJ ${esc(e.cnpj)}`), pendente(e.endereco) ? "" : esc(e.endereco), `${SITE.contato.email} · ${SITE.contato.telefone}`, pendente(e.arquiteta) || pendente(e.cau_arquiteta) ? "" : `Arquiteta responsável: ${esc(e.arquiteta)}, CAU ${esc(e.cau_arquiteta)}`].filter(Boolean).join("<br>")}</p>
      <p class="muted"><small>Informações exigidas pelo Decreto 7.962/2013 (comércio eletrônico). Após o pagamento você recebe a confirmação por e-mail e é levado à página de agendamento do briefing.</small></p>
    </div>
  </div>
</section>`;
  gerar(c, { titulo: "Revisar contratação | 7arch", desc: "Resumo do pacote antes do pagamento.", corpo, crumbs: [["pacotes/", "Pacotes"], [c, "Revisar"]], dadosPacotes: true, scripts: ["calc.js"], noindex: true, barra: false });
}

/* ================= COMO FUNCIONA ================= */
{
  const c = "como-funciona/";
  const root = r(c);
  const corpo = `
<section class="page-hero">${planta()}<div class="container"><h1>Como funciona</h1><p class="lead">Do primeiro encontro ao projeto pronto para executar. Prazos em dias úteis e revisões combinadas desde o início.</p></div></section>
<section class="section"><div class="container">${secHead(1, "Etapas", "Do briefing à entrega do projeto", "Prazos do apto completo · Interiores. O pacote com arquitetura soma 15 dias úteis ao executivo.")}${etapasHtml(true)}</div></section>
<section class="section"><div class="container grid-2">
  <div>${secHead(3, "NBR 16280", "A norma que o síndico vai pedir")}</div>
  <div class="prosa">
    <p>Desde 2014, toda reforma em apartamento de condomínio precisa seguir a NBR 16280. Na prática, antes de começar a obra você entrega ao síndico um <strong>plano de reforma</strong>.</p>
    <ul><li><strong>O que entra no plano:</strong> o que vai ser demolido ou construído, quais instalações mudam, quem são os responsáveis técnicos e o cronograma.</li><li><strong>Parte de projeto:</strong> plantas, memorial e RRT de projeto. É o que o nosso <a class="link" href="${root}pacotes/kit-condominio/">Kit condomínio</a> entrega.</li><li><strong>Parte de execução:</strong> ART ou RRT de execução e cronograma da obra, emitidos por quem executa.</li></ul>
    <p>Sem o plano aprovado, o condomínio pode embargar a obra. Por isso o kit já vem incluso no pacote com arquitetura.</p>
  </div>
</div></section>
<section class="section section--areia"><div class="container">${secHead(4, "Entregável", "O que chega para você")}${entregavelHtml(root)}</div></section>
${faixaAgenda(root, { local: "como-funciona" })}`;
  gerar(c, { titulo: "Como funciona o projeto da 7arch · prazos e NBR 16280", desc: "As 5 etapas do projeto de interiores da 7arch, com prazos em dias úteis e a NBR 16280 explicada.", corpo, crumbs: [[c, "Como funciona"]] });
}

/* ================= PROJETOS ================= */
{
  const c = "projetos/";
  const root = r(c);
  const corpo = `
<section class="page-hero">${planta()}<div class="container"><h1>Projetos</h1><p class="lead">Apartamentos novos em São Paulo. Para cada um, mostramos o pacote equivalente hoje e quanto custaria o projeto.</p></div></section>
<section class="section"><div class="container"><div class="projetos projetos--3">${SITE.projetos.map((p) => projCard(p, root)).join("")}</div>
<p class="muted mt-2"><small>Investimento refere-se ao projeto, pelos preços atuais. Marcenaria e mobiliário não estão incluídos.</small></p></div></section>
${faixaAgenda(root, { local: "projetos" })}`;
  gerar(c, { titulo: "Projetos de interiores em apartamentos novos | 7arch", desc: "Portfólio de projetos de interiores em apartamentos novos em Moema, Jardins, Campo Belo, Itaim e outros bairros de São Paulo.", corpo, crumbs: [[c, "Projetos"]] });
}
for (const pr of SITE.projetos) {
  const c = `projetos/${pr.slug}/`;
  const root = r(c);
  const p = pac(pr.pacote);
  const corpo = `
<section class="page-hero"><div class="container"><h1>${esc(pr.nome)} · ${esc(pr.bairro)}</h1><p class="lead">${esc(pr.texto)}</p>
<dl class="ficha"><div><dt>Bairro</dt><dd>${esc(pr.bairro)}</dd></div><div><dt>Metragem</dt><dd>${pr.m2} m²</dd></div><div><dt>Pacote equivalente</dt><dd><a class="link" href="${root}pacotes/${p.slug}/">${esc(p.nome)}</a></dd></div><div><dt>Projeto hoje</dt><dd class="preco-mini">${brl(precoPara(p, pr.m2))}</dd></div></dl>
<div class="btn-row"><a class="btn btn--cta" href="${checkoutHref(root, p, pr.m2)}" data-checkout data-pacote="${p.slug}" data-local="projeto">Quero um projeto assim</a>${agendar(root, { local: "projeto" })}</div></div></section>
<section class="section"><div class="container">
  <div class="galeria">${pr.fotos.map((f, i) => img(f, `${pr.nome}, ${pr.bairro}: foto ${i + 1}`, { root, sizes: i === 0 ? "(min-width: 1200px) 1200px, 100vw" : "(min-width: 900px) 600px, 100vw" })).join("")}</div>
  ${AD_PROJ[pr.video] ? `<div class="mt-2" style="max-width:${AD_PROJ[pr.video] === "ad-ns" ? 520 : 720}px">${slider(`${AD_PROJ[pr.video]}-antes`, `${AD_PROJ[pr.video]}-depois`, "Arraste para comparar o antes e o depois.", root)}</div>` : pr.video ? `<div class="videos-ad mt-2" style="max-width:520px"><figure><video controls playsinline preload="none" poster="${root}assets/img/${pr.video.startsWith("antes-depois-jm") ? "jm-poster-480" : pr.video.startsWith("antes-depois-ns") ? "ns-poster-480" : "dorm-poster-480"}.webp" width="480" height="853"><source src="${root}images/${pr.video}" type="video/mp4"></video><figcaption>Vídeo do projeto</figcaption></figure></div>` : ""}
  <p class="muted mt-2"><small>Valor do projeto pelos preços atuais do pacote equivalente. Marcenaria e mobiliário não estão incluídos.</small></p>
</div></section>
${faixaAgenda(root, { local: "projeto" })}`;
  gerar(c, { titulo: `${pr.nome}, ${pr.bairro}, ${pr.m2} m² | 7arch`, desc: `${pr.texto} Projeto equivalente: ${p.nome}.`, corpo, crumbs: [["projetos/", "Projetos"], [c, `${pr.nome} · ${pr.bairro}`]], ogImg: `assets/img/${pr.capa}-960.webp` });
}

/* ================= BAIRROS ================= */
for (const b of SITE.bairros) {
  const c = `bairros/${b.slug}/`;
  const root = r(c);
  const projs = b.projetos.map(proj).filter(Boolean);
  const corpo = `
<section class="page-hero">${planta()}<div class="container"><h1>Projeto de interiores para apartamento novo em ${esc(b.nome)}</h1><p class="lead">${esc(b.texto)}</p>
<div class="btn-row">${orc(root, { local: "bairro" })}<a class="btn btn--ghost" href="${root}projetos/">Ver projetos</a></div></div></section>
${projs.length ? `<section class="section section--bege"><div class="container">${secHead(2, "Projetos", `Feitos na região`)}<div class="projetos projetos--3">${projs.map((x) => projCard(x, root)).join("")}</div></div></section>` : ""}
${faixaAgenda(root, { local: "bairro-" + b.slug })}`;
  gerar(c, { titulo: `Projeto de interiores em ${b.nome}: apartamento novo | 7arch`, desc: `Projeto de interiores e arquitetura para apartamento recém-entregue em ${b.nome}, São Paulo. Projeto completo, pronto para executar.`, corpo, crumbs: [[c, `Interiores em ${b.nome}`]], schema: [orgSchema()] });
}

/* ================= EMPREENDIMENTOS ================= */
{
  const pubs = SITE.empreendimentos.filter((e) => e.publicar);
  const c = "empreendimentos/";
  const root = r(c);
  const corpo = `
<section class="page-hero">${planta()}<div class="container"><h1>Projetos por empreendimento</h1><p class="lead">Conhecemos as plantas de prédios recém-entregues em São Paulo. Escolha o seu e veja sugestões de layout.</p></div></section>
<section class="section"><div class="container">
${pubs.length ? `<div class="cards cards--3">${pubs.map((e) => `<article class="card"><span class="card-tipo">${esc(e.bairro)}</span><h3><a href="${root}empreendimentos/${e.slug}/">${esc(e.nome)}</a></h3><p>${esc(e.construtora)} · entrega ${esc(e.entrega)}</p></article>`).join("")}</div>` : `<div class="bloco"><h2>Seu prédio ainda não está aqui?</h2><p>Mande o nome do empreendimento e a planta. Respondemos com 3 ideias de layout para a sua unidade.</p><div class="btn-row">${agendar(root, { cls: "btn btn--cta", txt: "Mandar minha planta", local: "empreendimentos" })}</div></div>`}
</div></section>`;
  gerar(c, { titulo: "Projeto de interiores por empreendimento em SP | 7arch", desc: "Sugestões de layout e projeto de interiores para plantas de empreendimentos recém-entregues em São Paulo.", corpo, crumbs: [[c, "Empreendimentos"]] });
  for (const e of pubs) {
    const c2 = `empreendimentos/${e.slug}/`;
    const root2 = r(c2);
    const corpo2 = `
<section class="page-hero">${planta()}<div class="container"><span class="card-tipo">${esc(e.construtora)} · ${esc(e.bairro)}</span><h1>Projeto de interiores no ${esc(e.nome)}</h1><p class="lead">Entrega ${esc(e.entrega)}. Conhecemos as plantas deste prédio e já temos ideias para a sua unidade.</p>
<div class="btn-row">${orc(root2, { local: "empreendimento" })}${agendar(root2, { local: "empreendimento" })}</div></div></section>
<section class="section"><div class="container">${secHead(1, "Plantas", "Plantas do empreendimento")}
<div class="cards">${e.plantas.map((pl) => { const pi = pac("ape-completo-interiores"); return `<article class="card"><h3>${esc(pl.nome)}</h3><p>${pl.m2} m² · ${esc(pl.dorms)}</p><div class="preco"><span class="preco-de">Apto completo · Interiores</span><span class="preco-valor">${brl(precoPara(pi, pl.m2))}</span></div><a class="btn btn--cta" href="${checkoutHref(root2, pi, pl.m2)}" data-checkout data-pacote="${pi.slug}">Contratar para esta planta</a></article>`; }).join("")}</div></div></section>
<section class="section section--bege"><div class="container">${secHead(2, "Ideias", "3 sugestões de layout")}<ol class="etapas" style="grid-template-columns:repeat(auto-fit,minmax(240px,1fr))">${e.sugestoes.map((s, i) => `<li class="etapa"><span class="etapa-num">${String(i + 1).padStart(2, "0")}</span><h3>${esc(s.titulo)}</h3><p>${marcar(s.texto)}</p></li>`).join("")}</ol></div></section>
${faixaAgenda(root2, { local: "empreendimento" })}`;
    gerar(c2, { titulo: `Projeto de interiores ${e.nome} | 7arch`, desc: `Sugestões de layout e preço do projeto de interiores para as plantas do ${e.nome}, ${e.bairro}.`, corpo: corpo2, crumbs: [["empreendimentos/", "Empreendimentos"], [c2, e.nome]], noindex: !e.publicar });
  }
}

/* ================= SOB MEDIDA ================= */
{
  const c = "sob-medida/";
  const root = r(c);
  const sm = SITE.sob_medida;
  const msg = "Olá! Quero conversar sobre um projeto sob medida. Meu imóvel é: ";
  const etapas = [
    ["Conversa", "20 minutos por vídeo ou WhatsApp. Você conta o que precisa e manda a planta."],
    ["Visita ou medição", "Vamos ao imóvel em São Paulo. Fora de SP, trabalhamos com a planta e fotos."],
    ["Proposta", `Escopo, prazo, revisões e preço por escrito em até ${sm.prazo_proposta}. Ajustamos juntos o que entra e o que sai.`],
    ["Sinal e início", "Aprovada a proposta, você paga o sinal de 30% e marcamos o briefing."],
    ["Projeto e passagem", "Mesmas etapas dos pacotes: layout, 3D e executivo, até o projeto pronto para executar."],
  ];
  const corpo = `
<section class="page-hero">${planta()}<div class="container">
  <h1>Projeto sob medida</h1>
  <p class="lead">Quando o seu imóvel ou o seu escopo não cabe em pacote, a gente conversa, visita e manda uma proposta. Você ajusta o escopo com quem vai desenhar.</p>
  <div class="btn-row">${orc(root, { local: "sob-medida-topo" })}${agendar(root, { local: "sob-medida-topo" })}</div>
</div></section>
<section class="section"><div class="container">
  ${secHead(1, "Para quem é", "Quando vale o sob medida")}
  <div class="pq">
    <div><h3>Faz sentido se</h3><ul class="checks"><li>O imóvel tem mais de 200 m² ou é uma casa</li><li>É um projeto de alto padrão, com materiais e marcenaria especiais</li><li>Você quer só parte de um pacote, ou um pacote com mais coisas</li><li>Prefere conversar antes de decidir</li></ul></div>
    <div><h3>Um pacote resolve se</h3><ul class="checks checks--nao"><li>É um apto de até 200 m² com escopo padrão</li><li>Você quer contratar hoje, com preço e prazo já publicados</li></ul><p class="mt-1"><a class="link" href="${root}pacotes/">Ver pacotes e preços</a></p></div>
  </div>
</div></section>
<section class="section section--bege"><div class="container">
  ${secHead(2, "Como funciona", "Da conversa à proposta")}
  <ol class="etapas etapas--5">${etapas.map(([t, x], i) => `<li class="etapa"><span class="etapa-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span><h3>${t}</h3><p>${x}</p></li>`).join("")}</ol>
</div></section>
<section class="section"><div class="container grid-2">
  <div>
    ${secHead(3, "Investimento", "Quanto costuma custar")}
    <p class="lead">Projetos sob medida costumam ficar entre <strong class="preco-mini">${esc(sm.referencia)}</strong>, conforme o escopo. A proposta traz o valor fechado.</p>
    <p class="mt-1">O preço é o mesmo para quem pede igual: o que muda de uma proposta para outra é o escopo.</p>
  </div>
  <div class="bloco">
    <h2>Conte sobre o seu projeto</h2>
    <form class="form" action="${SITE.formspree}" method="POST" data-ajax data-ok="sm-ok" data-track-ok="lead_sob_medida">
      <input type="hidden" name="_subject" value="Projeto sob medida · 7arch">
      <input class="hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="form-2"><div class="campo"><label for="s-nome">Nome</label><input id="s-nome" name="nome" required autocomplete="name"></div><div class="campo"><label for="s-tel">WhatsApp</label><input id="s-tel" name="telefone" type="tel" required autocomplete="tel"></div></div>
      <div class="campo"><label for="s-email">E-mail</label><input id="s-email" name="email" type="email" required autocomplete="email"></div>
      <div class="form-2"><div class="campo"><label for="s-tipo">Tipo de imóvel</label><select id="s-tipo" name="tipo"><option>Apartamento</option><option>Casa</option><option>Cobertura</option><option>Outro</option></select></div><div class="campo"><label for="s-m2">Metragem aproximada</label><input id="s-m2" name="metragem" inputmode="numeric" placeholder="Ex.: 240 m²"></div></div>
      <div class="campo"><label for="s-local">Bairro ou cidade</label><input id="s-local" name="local"></div>
      <div class="campo"><label for="s-msg">O que você precisa?</label><textarea id="s-msg" name="mensagem" rows="4"></textarea></div>
      <button class="btn btn--cta" type="submit">Pedir proposta</button>
    </form>
    <p class="form-ok" id="sm-ok" tabindex="-1" hidden>Recebemos. Respondemos em até 1 dia útil para marcar a conversa.</p>
  </div>
</div></section>
${faixaAgenda(root, { titulo: "Prefere falar agora?", texto: "Solicite um orçamento ou agende 20 minutos por vídeo. Sem compromisso.", local: "sob-medida" })}`;
  gerar(c, {
    titulo: "Projeto de interiores sob medida em SP | 7arch",
    desc: "Projeto de interiores e arquitetura sob medida para casas, apartamentos acima de 200 m² e alto padrão. Conversa, visita e proposta em até 2 dias úteis.",
    corpo, crumbs: [[c, "Sob medida"]],
    schema: [orgSchema(), { "@type": "Service", name: "Projeto de interiores sob medida", provider: { "@id": SITE.url + "/#empresa" }, areaServed: "BR", serviceType: "Projeto de arquitetura e interiores" }],
  });
}

/* ================= ORÇAMENTO ================= */
{
  const c = "orcamento/";
  const root = r(c);
  const corpo = `
<section class="orc-pagina">
  <div class="container orc-pagina-grade">
    <div class="orc-pagina-txt">
      <h1>Solicite um orçamento</h1>
      <p class="lead">Conte o que você imagina para o seu apto ou a sua casa. Se quiser, mande fotos ou a planta. Organizamos tudo e a Christal retorna pessoalmente, em até 1 dia útil.</p>
      <ul class="orc-pagina-fatos"><li>Desde 2017, mais de 100 projetos em São Paulo</li><li>Projeto completo, pronto para executar</li><li>Atendemos também quem mora fora</li></ul>
      <p class="muted"><small>Prefere o WhatsApp? <a class="link" href="${wa("Olá! Gostaria de solicitar um orçamento de projeto.")}" target="_blank" rel="noopener" data-local="orcamento">Fale direto com a gente</a>.</small></p>
    </div>
    <div class="orc-inline" id="orc-inline">
      <noscript><p>Para conversar com a nossa assistente, ative o JavaScript. Ou <a class="link" href="${wa("Olá! Gostaria de solicitar um orçamento de projeto.")}">fale pelo WhatsApp</a>.</p></noscript>
    </div>
  </div>
</section>`;
  gerar(c, { titulo: "Solicite um orçamento de projeto | 7arch", desc: "Conte sobre o seu apartamento ou casa e receba o retorno da 7arch em até 1 dia útil. Arquitetura e interiores em São Paulo desde 2017.", corpo, crumbs: [[c, "Orçamento"]] });
}

/* ================= DE FORA ================= */
{
  const c = "de-fora/";
  const root = r(c);
  const corpo = `
<section class="page-hero">${planta()}<div class="container"><h1>Comprou em São Paulo morando fora?</h1><p class="lead">A gente cuida do projeto à distância. Você aprova tudo por vídeo e recebe o projeto pronto para executar.</p>
<div class="btn-row">${orc(root, { local: "de-fora" })}${agendar(root, { local: "de-fora" })}</div></div></section>
<section class="section"><div class="container">${secHead(1, "Processo remoto", "Como fazemos sem você estar aqui")}
<ol class="etapas etapas--5">
<li class="etapa"><span class="etapa-num">01</span><h3>Conversa por vídeo</h3><p>No horário que funciona no seu fuso. Gravamos para você rever.</p></li>
<li class="etapa"><span class="etapa-num">02</span><h3>Medição</h3><p>Vamos ao apto com a chave que você deixar na portaria ou com um familiar. Se não der, usamos a planta da construtora.</p></li>
<li class="etapa"><span class="etapa-num">03</span><h3>Aprovação online</h3><p>Layout e 3D por link. Comentários por mensagem, sem precisar marcar reunião a cada ajuste.</p></li>
<li class="etapa"><span class="etapa-num">04</span><h3>Pagamento</h3><p>Pix ou cartão, inclusive cartão internacional pelo link de pagamento.</p></li>
<li class="etapa"><span class="etapa-num">05</span><h3>Obra sem você</h3><p>Se quiser, acompanhamos a obra e mandamos relatórios com fotos.</p></li>
</ol></div></section>
<section class="section section--bege"><div class="container">${secHead(2, "Fuso", "Respondemos em horário de Brasília")}<p class="lead">Atendimento de segunda a sexta, das 9h às 18h (BRT). Reuniões fora desse horário podem ser agendadas para clientes na Europa, EUA e Ásia.</p></div></section>
${faixaAgenda(root, { local: "de-fora" })}`;
  gerar(c, { titulo: "Projeto de interiores à distância para apto em SP | 7arch", desc: "Comprou apartamento em São Paulo e mora em outra cidade ou país? Projeto de interiores 100% remoto, medição local e aprovação por vídeo.", corpo, crumbs: [[c, "Comprou em SP morando fora"]] });
}

/* ================= EMPREITEIRAS ================= */
{
  const c = "empreiteiras/";
  const root = r(c);
  const corpo = `
<section class="page-hero">${planta()}<div class="container"><h1>Para empreiteiras</h1><p class="lead">Nossos clientes compram o projeto e precisam de quem execute a obra. Indicamos empreiteiras parceiras.</p></div></section>
<section class="section"><div class="container grid-2">
  <div>${secHead(1, "Parceria", "Como funciona")}
  <ul class="checks"><li>Indicamos até 3 empreiteiras por projeto, conforme região, porte e agenda</li><li>O cliente contrata e paga a empreiteira diretamente</li><li>Você recebe um projeto completo: marcenaria, paginação, elétrica e lista de materiais</li><li>A ART ou RRT de execução e a responsabilidade técnica da obra são suas</li><li>Fazemos uma reunião de passagem do projeto antes do início</li></ul></div>
  <div class="bloco">
    <h2>Quero ser parceira</h2>
    <form class="form" action="${SITE.formspree}" method="POST" data-ajax data-ok="emp-ok">
      <input type="hidden" name="_subject" value="Cadastro de empreiteira · 7arch">
      <input class="hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="campo"><label for="e-empresa">Empresa</label><input id="e-empresa" name="empresa" required autocomplete="organization"></div>
      <div class="form-2"><div class="campo"><label for="e-cnpj">CNPJ</label><input id="e-cnpj" name="cnpj" required inputmode="numeric"></div><div class="campo"><label for="e-resp">Responsável técnico e registro (CREA/CAU)</label><input id="e-resp" name="responsavel_tecnico" required></div></div>
      <div class="form-2"><div class="campo"><label for="e-nome">Seu nome</label><input id="e-nome" name="nome" required autocomplete="name"></div><div class="campo"><label for="e-tel">WhatsApp</label><input id="e-tel" name="telefone" type="tel" required autocomplete="tel"></div></div>
      <div class="campo"><label for="e-email">E-mail</label><input id="e-email" name="email" type="email" required autocomplete="email"></div>
      <div class="campo"><label for="e-bairros">Regiões que atende</label><input id="e-bairros" name="regioes" placeholder="Ex.: Zona Sul, Moema, Brooklin"></div>
      <div class="campo"><label for="e-port">Portfólio ou Instagram</label><input id="e-port" name="portfolio" type="url" placeholder="https://"></div>
      <button class="btn btn--cta" type="submit">Enviar cadastro</button>
    </form>
    <p class="form-ok" id="emp-ok" tabindex="-1" hidden>Recebemos seu cadastro. Entramos em contato em até 5 dias úteis.</p>
  </div>
</div></section>`;
  gerar(c, { noindex: true, titulo: "Empreiteiras parceiras: cadastro | 7arch", desc: "Empreiteiras em São Paulo: cadastre-se para receber indicações de clientes com projeto completo pronto.", corpo, crumbs: [[c, "Para empreiteiras"]] });
}

/* ================= SOBRE ================= */
{
  const c = "sobre/";
  const root = r(c);
  const e = SITE.empresa;
  const corpo = `
<section class="page-hero">${planta()}<div class="container"><h1>Sobre a 7arch</h1><p class="lead">Somos um escritório de duas pessoas e fazemos só projeto para apartamento novo.</p></div></section>
<section class="section"><div class="container">${casalHtml(root, 1)}</div></section>
<section class="section section--bege"><div class="container grid-2">
  <div>${secHead(2, "Nosso jeito", "Projeto bem resolvido, do conceito ao detalhe")}</div>
  <div class="prosa"><p>Cada projeto sai completo e pronto para executar: layout, 3D, marcenaria, iluminação e lista de compras, tudo detalhado. Se você quiser, acompanhamos a obra para que ela saia como no projeto.</p><p>Indicamos profissionais em quem confiamos, e a escolha é sempre sua.</p></div>
</div></section>
${pendente(e.arquiteta) || pendente(e.cau_arquiteta) ? "" : `<section class="section"><div class="container grid-2">
  <div>${secHead(3, "Registro", "Responsabilidade técnica")}</div>
  <div class="prosa"><p>Arquiteta responsável: ${esc(e.arquiteta)}, CAU ${esc(e.cau_arquiteta)}.</p>${pendente(e.cau_pj) ? "" : `<p>Registro da empresa no CAU: ${esc(e.cau_pj)}.</p>`}<p>Emitimos RRT dos projetos que elaboramos.</p></div>
</div></section>`}
${faixaAgenda(root, { local: "sobre" })}`;
  gerar(c, { titulo: "Sobre a 7arch: o casal por trás dos projetos", desc: "A 7arch é um escritório de arquitetura e interiores fundado em 2017 em São Paulo. Projetos completos, prontos para executar.", corpo, crumbs: [[c, "Sobre"]], schema: [orgSchema()] });
}

/* ================= FAQ ================= */
{
  const c = "faq/";
  const root = r(c);
  const corpo = `<section class="page-hero"><div class="container"><h1>Dúvidas frequentes</h1></div></section>
<section class="section"><div class="container">${faq(SITE.faq)}</div></section>${faixaAgenda(root, { titulo: "Não achou sua dúvida?", local: "faq" })}`;
  gerar(c, { titulo: "Dúvidas frequentes | 7arch", desc: "Respostas sobre projeto, pagamento, desistência, revisões, NBR 16280 e projeto remoto.", corpo, crumbs: [[c, "Dúvidas"]], schema: [faqSchema(SITE.faq)] });
}

/* ================= LEGAIS ================= */
const e = SITE.empresa;
const fornecedor = pendente(e.razao_social) || pendente(e.cnpj) ? "7arch Arquitetura e Interiores (\"7arch\")" : `${esc(e.razao_social)}, CNPJ ${esc(e.cnpj)}${pendente(e.endereco) ? "" : `, com sede em ${esc(e.endereco)}`} ("7arch")`;
const legais = {
  "termos/": ["Termos de contratação", "Condições para contratar pacotes de projeto da 7arch pelo site.", `
<p>Estes termos valem para a contratação de pacotes de projeto pelo site, oferecidos por ${fornecedor}. Ao marcar o aceite antes do pagamento, você concorda com eles.</p>
<h2>1. O que você contrata</h2><p>Você contrata um projeto de arquitetura e/ou interiores, com o escopo, o prazo e o número de revisões publicados na página do pacote e no resumo antes do pagamento. Os preços valem para a metragem informada; se a metragem real for de outra faixa, o valor é ajustado e você pode desistir com reembolso integral.</p>
<h2>2. O que não está incluído</h2><p>Este contrato cobre o projeto. A execução, quando houver, é contratada à parte com quem você escolher, que responde tecnicamente por ela e emite a ART ou RRT de execução. O acompanhamento de obra, quando contratado, são visitas para conferir se a obra segue o projeto e esclarecer dúvidas, sem gerenciamento nem fiscalização contínua. Também não estão incluídos: compra de materiais e móveis, taxas do condomínio e da prefeitura e revisões além das previstas.</p>
<h2>3. Prazos</h2><p>Os prazos são contados em dias úteis a partir do briefing e ficam suspensos enquanto aguardamos aprovações, informações ou arquivos seus.</p>
<h2>4. Revisões</h2><p>Cada pacote tem um número fixo de revisões. Revisões extras são orçadas à parte, antes de serem feitas.</p>
<h2>5. Pagamento</h2><p>Pacotes de entrada e complementos: 100% na contratação. Pacotes de apto completo: ${esc(C.condicoes_sinal.toLowerCase())} Pix com 5% de desconto; cartão em até ${C.parcelas_cartao}x pelo provedor de pagamento.</p>
<h2>6. Início e desistência</h2><p>Ao marcar o aceite, você pede expressamente que o trabalho comece logo após o pagamento, e o briefing pode ser agendado a partir do dia útil seguinte. Você pode desistir em até 7 dias corridos após a contratação (art. 49 do CDC). Como o projeto é um serviço intelectual feito sob medida, o valor devolvido desconta a parte já executada a seu pedido, nos percentuais da <a class="link" href="../cancelamento/">política de cancelamento</a>. Depois do 7º dia, valem as regras de cancelamento da mesma política.</p>
<h2>7. Indicação de profissionais</h2><p>As indicações são sugestões. A 7arch não responde pelos serviços, preços ou prazos dos profissionais indicados.</p>
<h2>8. Direitos autorais</h2><p>O projeto é obra intelectual da 7arch (Lei 9.610/98). Você pode usá-lo para executar o seu imóvel, sem reproduzi-lo em outros imóveis.</p>
<h2>9. Foro</h2><p>Fica eleito o foro do domicílio do consumidor.</p>`],
  "privacidade/": ["Política de privacidade", "Como a 7arch trata seus dados pessoais, conforme a LGPD.", `
<p>Esta política explica como ${fornecedor} trata seus dados pessoais, conforme a Lei 13.709/2018 (LGPD).</p>
<h2>Quais dados coletamos</h2><ul><li>Os que você envia em formulários e pelo WhatsApp: nome, e-mail, telefone, endereço do imóvel, plantas e fotos.</li><li>Dados de pagamento, tratados diretamente pelo provedor de pagamento. Não armazenamos dados de cartão.</li><li>Dados de navegação, apenas se você aceitar os cookies de medição (Google Analytics e Meta Pixel).</li></ul>
<h2>Para que usamos</h2><ul><li>Responder seu contato e enviar orçamentos.</li><li>Executar o contrato de projeto.</li><li>Cumprir obrigações legais e fiscais.</li><li>Medir o desempenho do site e de anúncios, com seu consentimento.</li></ul>
<h2>Com quem compartilhamos</h2><p>Provedor de formulários (Formspree), provedor de pagamento, ferramentas de medição (se aceitas) provedor de inteligência artificial do atendimento do site (OpenRouter) e, com sua autorização, os profissionais que você escolher receber como indicação.</p>
<h2>Seus direitos</h2><p>Você pode pedir acesso, correção, exclusão ou portabilidade dos seus dados e revogar o consentimento a qualquer momento pelo e-mail <a class="link" href="mailto:${SITE.contato.email}">${SITE.contato.email}</a>.</p>
<h2>Cookies</h2><p>Só carregamos cookies de medição depois do seu aceite no aviso do site. Para mudar a escolha, limpe os dados do site no seu navegador.</p>`],
  "cancelamento/": ["Cancelamento e reembolso", "Política de desistência em 7 dias e cancelamento dos pacotes da 7arch.", `
<h2>Desistência em 7 dias</h2><p>Pelo artigo 49 do Código de Defesa do Consumidor, você pode desistir da compra em até <strong>7 dias corridos</strong> a partir da contratação, sem precisar justificar. No aceite da compra, você pede que o trabalho comece logo após o pagamento. Por isso, se desistir nesse prazo, devolvemos o valor pago menos a parte do projeto já feita:</p><ul><li><strong>Antes do briefing:</strong> devolvemos 100% do valor pago.</li><li><strong>Depois do briefing:</strong> retemos 10% do valor total do projeto, referentes à conversa, à medição e à análise da planta.</li><li><strong>Depois do envio das opções de layout:</strong> retemos 30% do valor total do projeto.</li><li><strong>Diagnóstico da planta:</strong> retemos 50% depois da conversa por vídeo. Se a planta com os layouts já tiver sido entregue, o serviço está concluído e não há devolução.</li><li><strong>Serviço já entregue por completo a seu pedido:</strong> não há devolução.</li></ul><p>A devolução é feita pelo mesmo meio de pagamento, em até 10 dias úteis.</p>
<h2>Como pedir</h2><p>Mande uma mensagem para <a class="link" href="mailto:${SITE.contato.email}">${SITE.contato.email}</a> ou pelo WhatsApp ${SITE.contato.telefone} com seu nome e o pacote contratado. Confirmamos o recebimento em até 1 dia útil.</p>
<h2>Depois de 7 dias</h2><ul><li><strong>Antes do briefing:</strong> reembolso de 80% do valor pago.</li><li><strong>Depois do briefing e antes da aprovação do layout:</strong> retemos o sinal (30%) e cancelamos as parcelas futuras.</li><li><strong>Depois da aprovação do layout:</strong> você recebe os arquivos produzidos até ali e as parcelas vencidas não são devolvidas.</li></ul>
<h2>Cancelamento pela 7arch</h2><p>Se não pudermos cumprir o contrato, devolvemos o valor proporcional ao que não foi entregue.</p>`],
};
for (const [c, [t, d, html]] of Object.entries(legais)) {
  const root = r(c);
  gerar(c, { titulo: `${t} | 7arch`, desc: d, corpo: `<section class="page-hero"><div class="container"><h1>${t}</h1><p class="lead">Última atualização: ${new Date().toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}.</p></div></section><section class="section"><div class="container"><div class="prosa">${html.replace(/\.\.\/cancelamento\//g, root + "cancelamento/")}</div></div></section>`, crumbs: [[c, t]] });
}

/* ================= OBRIGADO ================= */
{
  const c = "obrigado/";
  const root = r(c);
  const corpo = `
<section class="page-hero"><div class="container"><h1>Pagamento recebido. Vamos começar!</h1><p class="lead">Você vai receber a confirmação por e-mail. Agora são só dois passos.</p></div></section>
<section class="section"><div class="container grid-2">
  <div class="bloco"><span class="sec-num"><span class="sec-num-n">01</span><span class="sec-num-t">Passo 1</span></span><h2>Agende o briefing</h2><p>Escolha o melhor horário para a conversa de 1h30 por vídeo. Os horários começam no dia útil seguinte ao pagamento.</p>${agendar(root, { cls: "btn btn--cta", txt: "Agendar meu briefing", local: "obrigado" })}</div>
  <div class="bloco"><span class="sec-num"><span class="sec-num-n">02</span><span class="sec-num-t">Passo 2</span></span><h2>Envie a planta e fotos</h2>
    <form class="form" action="${SITE.formspree}" method="POST" enctype="multipart/form-data" data-ajax data-ok="ob-ok">
      <input type="hidden" name="_subject" value="Arquivos do cliente · 7arch">
      <input class="hp" type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="form-2"><div class="campo"><label for="o-nome">Nome</label><input id="o-nome" name="nome" required autocomplete="name"></div><div class="campo"><label for="o-email">E-mail usado no pagamento</label><input id="o-email" name="email" type="email" required autocomplete="email"></div></div>
      <div class="campo"><label for="o-end">Empreendimento e unidade</label><input id="o-end" name="empreendimento" required></div>
      <div class="campo"><label for="o-arq">Planta da construtora e fotos</label><input id="o-arq" name="arquivos" type="file" multiple accept=".pdf,.dwg,image/*"><small>PDF, DWG ou imagens. Se os arquivos forem grandes, mande um link do Google Drive ou WeTransfer no campo abaixo.</small></div>
      <div class="campo"><label for="o-link">Link dos arquivos (opcional)</label><input id="o-link" name="link_arquivos" type="url" placeholder="https://"></div>
      <div class="campo"><label for="o-obs">Algo que já sabe que quer?</label><textarea id="o-obs" name="observacoes" rows="3"></textarea></div>
      <button class="btn" type="submit">Enviar arquivos</button>
    </form>
    <p class="form-ok" id="ob-ok" tabindex="-1" hidden>Arquivos recebidos. Até o briefing!</p>
  </div>
</div></section>`;
  gerar(c, { titulo: "Obrigado! Próximos passos | 7arch", desc: "Agende o briefing e envie a planta.", corpo, noindex: true, barra: false });
}

/* ================= 404 e redirecionamentos ================= */
{
  const base = new URL(SITE.url).pathname.replace(/\/?$/, "/");
  const html = layout({ caminho: "", titulo: "Página não encontrada | 7arch", desc: "Página não encontrada.", noindex: true, corpo: `<section class="page-hero"><div class="container"><h1>Esta página não existe mais</h1><p class="lead">O site mudou. Veja os pacotes ou fale com a gente.</p><div class="btn-row"><a class="btn btn--cta" href="${base}pacotes/">Ver pacotes</a><a class="btn btn--ghost" href="${base}">Início</a></div></div></section>` });
  fs.writeFileSync(path.join(ROOT, "404.html"), html.replaceAll('href="./', `href="${base}`).replaceAll('src="./', `src="${base}`).replace('data-root="./"', `data-root="${base}"`));
  fs.writeFileSync(path.join(ROOT, "projetos.html"), `<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Projetos | 7arch</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE.url}/projetos/"><meta http-equiv="refresh" content="0; url=./projetos/"></head><body><a href="./projetos/">Ver projetos</a></body></html>\n`);
}

/* ================= sitemap e robots ================= */
fs.writeFileSync(path.join(ROOT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemap.map((u) => `  <url><loc>${SITE.url}/${u}</loc></url>`).join("\n")}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, "robots.txt"), `User-agent: *\nDisallow: /checkout/\nDisallow: /obrigado/\nSitemap: ${SITE.url}/sitemap.xml\n`);
console.log(`ok: ${sitemap.length} páginas no sitemap`);
