// Componentes e layout compartilhados pelo gerador estático.
import fs from "node:fs";
import path from "node:path";

export const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1")), "..");
const lerJSON = (f) => JSON.parse(fs.readFileSync(path.join(ROOT, f), "utf8"));
export const PAC = lerJSON("data/pacotes.json");
export const SITE = lerJSON("data/site.json");
export const IMGS = lerJSON("data/imagens.json");
export const C = PAC.config;

export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const fmt = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });
export const brl = (v) => fmt.format(v).replace(/\u00a0/g, " ");
export const pac = (slug) => PAC.pacotes.find((p) => p.slug === slug);
export const pendente = (s) => /\[.*\]/.test(String(s));
export const marcar = (s) => esc(s).replace(/\[([^\]]+)\]/g, '<span class="pendente">[$1]</span>');

/* ---------- Preço ---------- */
export function precoPara(p, m2 = C.m2_padrao, qtd = 1) {
  const pr = p.preco;
  if (pr.tipo === "fixo") return pr.valor;
  if (pr.tipo === "por_unidade") return pr.valor * qtd;
  const f = pr.faixas.find((f) => m2 <= f.ate);
  return f ? f.valor : null;
}
export const aPartirDe = (p) => (p.preco.tipo === "faixa_m2" ? p.preco.faixas[0].valor : p.preco.valor);
export const precoMax = (p) => (p.preco.tipo === "faixa_m2" ? p.preco.faixas.at(-1).valor : p.preco.tipo === "por_unidade" ? p.preco.valor * (p.preco.max || 1) : p.preco.valor);
export const pagamentoTxt = (p) => (p.pagamento === "sinal" ? "sinal de 30%" : "100% na contratação");
export const categoriaTxt = { entrada: "Para começar", completo: "Projeto completo", addon: "Complemento" };
export function notaPreco(p) {
  if (p.preco.tipo === "por_unidade") return `por ${p.preco.unidade}, ${p.preco.nota}`;
  if (p.preco.tipo === "faixa_m2") return `para até ${p.preco.faixas[0].ate} m² · sobe por faixa até ${p.preco.faixas.at(-1).ate} m²`;
  return p.m2_max ? `preço fechado para até ${p.m2_max} m²` : "preço fechado";
}

/* ---------- Imagens ---------- */
export function img(nome, alt, { root, sizes = "100vw", eager = false, cls = "" } = {}) {
  const vs = IMGS[nome];
  if (!vs) throw new Error("imagem ausente no manifesto: " + nome);
  const maior = vs.at(-1);
  const padrao = vs.find((v) => v.w >= 960) || maior;
  const srcset = vs.map((v) => `${root}assets/img/${v.file} ${v.w}w`).join(", ");
  return `<img src="${root}assets/img/${padrao.file}" srcset="${srcset}" sizes="${sizes}" width="${maior.w}" height="${maior.h}" alt="${esc(alt)}"${cls ? ` class="${cls}"` : ""}${eager === "cedo" ? ' decoding="async"' : eager ? ' fetchpriority="high"' : ' loading="lazy" decoding="async"'}>`;
}

/* ---------- Grafismos ---------- */
export const planta = (cls = "planta") => `<svg class="${cls}" viewBox="0 0 400 320" fill="none" stroke="currentColor" stroke-width="1" aria-hidden="true" focusable="false">
<path pathLength="1" d="M10 10h380v300H10z"/><path pathLength="1" d="M10 130h150M160 10v70M160 105v95M160 225v85M240 200h150M240 200v35M240 260v50M10 220h90M125 220h35"/>
<path pathLength="1" d="M160 80a25 25 0 0 1 25 25M240 235a25 25 0 0 1-25 25M100 220a25 25 0 0 1 25-25"/>
<path d="M30 30h100v80H30zM260 30h110v60H260zM270 230h40v60h-40z" stroke-dasharray="3 4"/>
<circle cx="320" cy="140" r="28" stroke-dasharray="2 3"/><path d="M190 30v150M190 30h40M190 180h40" stroke-dasharray="1 3"/>
</svg>`;
export const chave = `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true" focusable="false"><circle cx="10" cy="16" r="6"/><circle cx="10" cy="16" r="2"/><path d="M16 16h13M24 16v4M28 16v3"/></svg>`;
export const wppIcon = `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.07c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.22 1.36.19 1.87.12.57-.09 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.13-.28-.2-.57-.35M12.05 21.79h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41"/></svg>`;

/* ---------- Links ---------- */
export const wa = (msg) => `https://wa.me/${SITE.contato.whatsapp}${msg ? "?text=" + encodeURIComponent(msg) : ""}`;
export function agendar(root, { cls = "btn btn--ghost", txt = "Agendar uma conversa", local = "" } = {}) {
  const url = SITE.agendamento_url || wa("Olá! Quero agendar uma conversa de 20 minutos sobre o projeto do meu apartamento.");
  const ext = /^https?:/.test(url) ? ' target="_blank" rel="noopener"' : "";
  return `<a class="${cls}" href="${esc(url)}"${ext} data-track="agendar_click" data-local="${esc(local)}">${esc(txt)}</a>`;
}
/* Pedido de orçamento: abre o atendimento do site (sem JS, vai para a página /orcamento/) */
export const orc = (root, { cls = "btn btn--cta", txt = "Solicitar orçamento", local = "" } = {}) => `<a class="${cls}" href="${root}orcamento/" data-orcamento data-local="${esc(local)}">${esc(txt)}</a>`;
export const checkoutHref = (root, p, m2 = C.m2_padrao) => `${root}checkout/?p=${p.slug}${p.preco.tipo === "faixa_m2" ? "&m2=" + m2 : ""}`;

/* ---------- Componentes ---------- */
export function secHead(n, rotulo, titulo, lead = "", { center = false, id = "" } = {}) {
  return `<header class="sec-head${center ? " sec-head--center" : ""}">
  <h2${id ? ` id="${id}"` : ""}>${titulo}</h2>
  ${lead ? `<p class="lead">${lead}</p>` : ""}
</header>`;
}

export function card(p, root, { m2Dinamico = false, itens = 4, local = "card" } = {}) {
  const faixa = p.preco.tipo === "faixa_m2";
  const de = faixa ? (m2Dinamico ? `para <span data-m2-texto>${C.m2_padrao} m²</span>` : "a partir de") : p.preco.tipo === "por_unidade" ? "a partir de" : "preço fechado";
  const valor = faixa && m2Dinamico ? precoPara(p) : aPartirDe(p);
  return `<article class="card${p.mais_escolhido ? " card--destaque" : ""}">
  ${p.mais_escolhido ? '<span class="badge">Mais escolhido</span>' : ""}
  <span class="card-tipo">${categoriaTxt[p.categoria]}</span>
  <h3><a href="${root}pacotes/${p.slug}/">${esc(p.nome).replace(" · ", "&nbsp;· ")}</a></h3>
  <p>${esc(p.resumo)}</p>
  <div class="preco">
    <span class="preco-de">${de}</span>
    <span class="preco-valor"${faixa ? ` data-preco="${p.slug}"` : ""}>${brl(valor)}</span>
    <span class="preco-nota">${p.preco.tipo === "por_unidade" ? `por ${p.preco.unidade} · ` : ""}${p.m2_max ? `até ${p.m2_max} m² · ` : ""}${pagamentoTxt(p)} · Pix com 5% off</span>
  </div>
  <dl class="fatos"><div><dt>Prazo</dt><dd>${p.prazo_dias} dias úteis</dd></div><div><dt>Revisões</dt><dd>${p.revisoes || "—"}${p.revisoes ? ` <span class="muted">(${esc(p.revisoes_texto)})</span>` : ""}</dd></div></dl>
  <ul class="checks">${p.entregaveis.slice(0, itens).map((e) => `<li>${esc(e)}</li>`).join("")}</ul>
  <div class="card-acoes">
    <a class="btn btn--cta" href="${checkoutHref(root, p)}" data-checkout data-pacote="${p.slug}" data-local="${local}">Contratar · ${p.pagamento === "sinal" ? "pagar sinal" : "pagar agora"}</a>
    <div class="card-links"><a class="link" href="${root}pacotes/${p.slug}/">Ver tudo que inclui</a><a class="link" href="${root}calcular/?p=${p.slug}">Simular</a></div>
  </div>
</article>`;
}

export function slider(antes, depois, legenda, root, href = "") {
  const v = IMGS[antes].at(-1);
  return `<figure>
  <div class="ad" style="aspect-ratio:${v.w}/${v.h}">
    ${img(antes, "Antes: apartamento como a construtora entregou", { root, sizes: "(min-width: 900px) 640px, 100vw" })}
    ${img(depois, "Depois: o mesmo ambiente com o projeto executado", { root, sizes: "(min-width: 900px) 640px, 100vw", cls: "ad-depois" })}
    <span class="ad-rotulo ad-rotulo--antes" aria-hidden="true">Antes</span><span class="ad-rotulo ad-rotulo--depois" aria-hidden="true">Depois</span>
    <input type="range" min="0" max="100" value="50" aria-label="Comparar antes e depois: arraste para os lados">
    <span class="ad-handle" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6"/></svg></span>
  </div>
  <figcaption class="ad-legenda">${href ? `<a href="${root}${href}">${esc(legenda)}</a>` : esc(legenda)}</figcaption>
</figure>`;
}

export function faq(lista) {
  return `<div class="faq">${lista.map((f) => `<details><summary>${esc(f.p)}</summary><div><p>${esc(f.r)}</p></div></details>`).join("")}</div>`;
}

export function faixaAgenda(root, { pacote = false, titulo = pacote ? "Ainda em dúvida sobre qual pacote?" : "Vamos conversar sobre o seu projeto?", texto = pacote ? "Uma conversa de 20 minutos, sem custo, por vídeo. Você mostra a planta e a gente diz qual pacote faz sentido, ou se nenhum faz." : "Conte o que você imagina. A gente organiza as informações e a Christal retorna com os próximos passos.", local = "faixa" } = {}) {
  return `<section class="section"><div class="container"><div class="faixa">${planta()}
  <div><h2>${esc(titulo)}</h2><p class="mt-1">${esc(texto)}</p></div>
  <div class="btn-row">${agendar(root, { cls: "btn btn--claro", local })}${pacote ? `<a class="btn btn--cta" href="${root}calcular/" data-local="${local}">Calcular meu projeto</a>` : orc(root, { local })}</div>
</div></div></section>`;
}

export function projCard(pr, root) {
  const p = pac(pr.pacote);
  return `<article class="proj">
  <div class="proj-img">${img(pr.capa, `${pr.nome}, ${pr.bairro}`, { root, sizes: "(min-width: 1080px) 380px, (min-width: 700px) 50vw, 100vw" })}</div>
  <h3><a href="${root}projetos/${pr.slug}/">${esc(pr.nome)} · ${esc(pr.bairro)}</a></h3>
  <p class="proj-meta"><span>${pr.m2} m²</span><span>${esc(p.nome)}</span><span class="preco-mini">projeto hoje: ${brl(precoPara(p, pr.m2))}</span></p>
</article>`;
}

/* ---------- Schema ---------- */
export function orgSchema() {
  const e = SITE.empresa;
  const o = {
    "@type": "ProfessionalService",
    "@id": SITE.url + "/#empresa",
    name: SITE.nome,
    url: SITE.url + "/",
    image: SITE.url + "/images/hero.png",
    logo: SITE.url + "/images/logo.jpg",
    telephone: "+" + SITE.contato.whatsapp,
    email: SITE.contato.email,
    foundingDate: String(e.fundacao),
    priceRange: `${brl(Math.min(...PAC.pacotes.map(aPartirDe)))} a ${brl(Math.max(...PAC.pacotes.map(precoMax)))}`,
    areaServed: [{ "@type": "City", name: "São Paulo" }, { "@type": "Country", name: "Brasil" }],
    sameAs: [SITE.contato.instagram],
    knowsAbout: ["projeto de interiores", "projeto de arquitetura", "apartamento novo", "NBR 16280"],
  };
  if (!pendente(e.endereco)) o.address = { "@type": "PostalAddress", streetAddress: e.endereco, addressLocality: "São Paulo", addressRegion: "SP", addressCountry: "BR" };
  if (!pendente(e.razao_social)) o.legalName = e.razao_social;
  if (!pendente(e.cnpj)) o.taxID = e.cnpj;
  return o;
}
export function offerSchema(p) {
  const base = { priceCurrency: "BRL", availability: "https://schema.org/InStock", url: `${SITE.url}/pacotes/${p.slug}/`, seller: { "@id": SITE.url + "/#empresa" } };
  return p.preco.tipo === "fixo"
    ? { "@type": "Offer", price: p.preco.valor, ...base }
    : { "@type": "AggregateOffer", lowPrice: aPartirDe(p), highPrice: precoMax(p), offerCount: p.preco.tipo === "faixa_m2" ? p.preco.faixas.length : p.preco.max, ...base };
}
export function serviceSchema(p) {
  return { "@type": "Service", "@id": `${SITE.url}/pacotes/${p.slug}/#servico`, name: p.nome, description: p.resumo, serviceType: "Projeto de arquitetura e interiores", provider: { "@id": SITE.url + "/#empresa" }, areaServed: "BR", offers: offerSchema(p) };
}
export const faqSchema = (lista) => ({ "@type": "FAQPage", mainEntity: lista.map((f) => ({ "@type": "Question", name: f.p, acceptedAnswer: { "@type": "Answer", text: f.r } })) });

/* ---------- Layout ---------- */
const NAV = [
  ["projetos/", "Projetos"],
  ["como-funciona/", "Como trabalhamos"],
  ["sobre/", "Sobre"],
  ["de-fora/", "Mora fora?"],
];

/* Fonte dos títulos e da marca. Troque aqui para testar outra família do Google Fonts. */
export const FONTE_TITULO = { familia: "Archivo", google: "Archivo:wght@500;600;700" };
const fontesGoogle = `https://fonts.googleapis.com/css2?family=${FONTE_TITULO.google}&family=Lato:wght@400;700&display=swap`;
const marca = (root, cls = "logo") => `<a class="${cls}" href="${root}" aria-label="Seven Arch, página inicial"><img src="${root}assets/img/logo-96.webp" alt="" width="36" height="36"><span class="logo-txt">Seven Arch</span></a>`;

export function layout({ caminho, titulo, desc, corpo, crumbs = [], schema = [], noindex = false, scripts = [], dadosPacotes = false, barra = false, ogImg = "images/hero.png", headerSobre = false }) {
  const nivel = caminho.split("/").filter(Boolean).length;
  const root = nivel ? "../".repeat(nivel) : "./";
  const url = `${SITE.url}/${caminho}`;
  const fontes = fs.existsSync(path.join(ROOT, "assets/fonts/Kollektif-Bold.woff2"));
  const fontFace = fontes ? `<link rel="preload" href="${root}assets/fonts/Kollektif-Bold.woff2" as="font" type="font/woff2" crossorigin>
<style>@font-face{font-family:"Kollektif";src:url("${root}assets/fonts/Kollektif-Bold.woff2") format("woff2");font-weight:700;font-display:swap}${fs.existsSync(path.join(ROOT, "assets/fonts/Kollektif.woff2")) ? `@font-face{font-family:"Kollektif";src:url("${root}assets/fonts/Kollektif.woff2") format("woff2");font-weight:400;font-display:swap}` : ""}</style>` : "";

  const bc = crumbs.length
    ? [{ "@type": "BreadcrumbList", itemListElement: [["", "Início"], ...crumbs].map(([c, n], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: `${SITE.url}/${c}` })) }]
    : [];
  const graph = [...schema, ...bc];
  const ldjson = graph.length ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c")}</script>` : "";
  const cfg = { wa: SITE.contato.whatsapp, ga4: SITE.medicao.ga4, pixel: SITE.medicao.meta_pixel };
  const minimo = Math.min(...PAC.pacotes.filter((p) => p.categoria !== "addon").map(aPartirDe));

  const navHtml = NAV.map(([c, n]) => `<a href="${root}${c}"${caminho.startsWith(c) ? ' aria-current="page"' : ""}>${n}</a>`).join("");
  const crumbsHtml = crumbs.length
    ? `<nav class="crumbs container" aria-label="Você está em"><ol><li><a href="${root}">Início</a></li>${crumbs.map(([c, n], i) => (i === crumbs.length - 1 ? `<li aria-current="page">${esc(n)}</li>` : `<li><a href="${root}${c}">${esc(n)}</a></li>`)).join("")}</ol></nav>`
    : "";
  const e = SITE.empresa;

  return `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex, follow">' : `<link rel="canonical" href="${url}">`}
<meta name="theme-color" content="#4A5240">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="7arch Arquitetura e Interiores">
<meta property="og:title" content="${esc(titulo)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE.url}/${ogImg}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${root}images/logo.jpg">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="${fontesGoogle}" media="print" onload="this.media='all'">
<noscript><link rel="stylesheet" href="${fontesGoogle}"></noscript>
<style>:root{--fonte-titulo:"${FONTE_TITULO.familia}"}</style>
${fontFace}
<link rel="stylesheet" href="${root}assets/css/site.css">
${ldjson}
</head>
<body data-root="${root}"${barra ? "" : ' class="sem-barra"'}>
<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="site-header${headerSobre ? " site-header--sobre" : ""}" id="topo">
  <div class="container">
    ${marca(root)}
    <nav class="nav" aria-label="Principal">${navHtml}</nav>
    <div class="header-acoes">
      <a class="header-cta" href="${root}orcamento/" data-orcamento data-local="header"><span class="header-cta-longo">Solicitar</span>orçamento</a>
      <button class="menu-btn" id="menu-btn" aria-expanded="false" aria-controls="mobile-nav" aria-label="Abrir menu"><span></span></button>
    </div>
  </div>
</header>
<nav class="mobile-nav" id="mobile-nav" aria-label="Menu" hidden>${navHtml}${orc(root, { local: "menu" })}</nav>
${crumbsHtml}
<main id="conteudo">
${corpo}
</main>
<footer class="site-footer">
  <div class="container">
    <div class="foot-grid">
      <div>
        ${marca(root)}
        <p class="mt-1">Arquitetura e interiores para apartamentos novos em São Paulo. Projetos completos, prontos para executar.</p>
      </div>
      <div><h2>Pacotes</h2><ul>${PAC.pacotes.map((p) => `<li><a href="${root}pacotes/${p.slug}/">${esc(p.nome)}</a></li>`).join("")}</ul></div>
      <div><h2>Bairros</h2><ul>${SITE.bairros.map((b) => `<li><a href="${root}bairros/${b.slug}/">Interiores em ${esc(b.nome)}</a></li>`).join("")}<li><a href="${root}empreendimentos/">Empreendimentos</a></li><li><a href="${root}de-fora/">Comprou em SP morando fora</a></li></ul></div>
      <div><h2>7arch</h2><ul><li><a href="${root}sobre/">Sobre nós</a></li><li><a href="${root}como-funciona/">Como funciona</a></li><li><a href="${root}faq/">Dúvidas frequentes</a></li><li><a href="${root}termos/">Termos de uso</a></li><li><a href="${root}privacidade/">Privacidade</a></li><li><a href="${root}cancelamento/">Cancelamento e reembolso</a></li><li><a href="${SITE.contato.instagram}" rel="noopener" target="_blank">${SITE.contato.instagram_handle}</a></li><li><a href="mailto:${SITE.contato.email}">${SITE.contato.email}</a></li></ul></div>
    </div>
    <div class="foot-legal">
      <p>${marcar(e.razao_social)} · CNPJ ${marcar(e.cnpj)} · ${marcar(e.endereco)}</p>
      <p>Arquiteta responsável: ${marcar(e.arquiteta)}, CAU ${marcar(e.cau_arquiteta)} · Registro PJ no CAU ${marcar(e.cau_pj)}</p>
      <p>© ${new Date().getFullYear()} 7arch Arquitetura e Interiores</p>
    </div>
  </div>
</footer>

${barra ? `<div class="barra-cta"><p class="barra-preco">Projetos a partir de<strong>${brl(minimo)}</strong></p><a class="btn btn--ghost" href="${root}pacotes/" data-local="barra">Pacotes</a><a class="btn btn--cta" href="${root}calcular/" data-local="barra">Calcular</a></div>` : ""}
<div class="consent" id="consent" role="region" aria-label="Cookies de medição" hidden><p>Usamos cookies de medição (Google Analytics e Meta) para entender o que funciona no site. <a class="link" href="${root}privacidade/">Saiba mais</a>.</p><div class="btn-row"><button class="btn" data-consent="sim">Aceitar</button><button class="btn btn--ghost" data-consent="nao">Recusar</button></div></div>
<script type="application/json" id="cfg">${JSON.stringify(cfg)}</script>
${dadosPacotes ? `<script type="application/json" id="dados-pacotes">${JSON.stringify({ config: C, pacotes: PAC.pacotes }).replace(/</g, "\\u003c")}</script>` : ""}
<script src="${root}assets/js/site.js" defer></script>
<script src="${root}assets/js/orcamento.js" defer></script>
${scripts.map((s) => `<script src="${root}assets/js/${s}" defer></script>`).join("\n")}
</body>
</html>
`;
}
