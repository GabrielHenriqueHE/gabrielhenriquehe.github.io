import "./style.css";
import dados from "./data/portfolio.json";

/* ---------- utilitários ---------- */

const esc = (valor = "") =>
  String(valor)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const asset = (path) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\/+/, "")}`;
const lista = (itens, render) =>
  Array.isArray(itens) ? itens.map(render).join("") : "";

const externo = (href = "") => /^https?:\/\//.test(href);
const attrsLink = (href) =>
  `href="${esc(href)}"${externo(href) ? ' target="_blank" rel="noopener noreferrer"' : ""}`;

/** Texto do botão + ícone opcional, separados como no design ("Contato  ↗"). */
const rotuloBotao = ({ texto, icone }) =>
  `${esc(texto)}${icone ? `<span class="btn__icone" aria-hidden="true">${esc(icone)}</span>` : ""}`;

const doisDigitos = (n) => String(n).padStart(2, "0");

/* ---------- seções ---------- */

const marca = ({ simbolo, nome }) => `
  <a class="marca" href="#sobre" aria-label="${esc(nome)} — início">
    <span class="marca__simbolo">${esc(simbolo)}</span>
    <span class="marca__nome">${esc(nome)}</span>
  </a>`;

const navegacao = (nav, m) => `
  <header class="nav">
    <div class="container nav__barra">
      ${marca(m)}
      <nav class="nav__links" aria-label="Seções">
        ${lista(nav.links, (l) => `<a class="nav__link" ${attrsLink(l.href)}>${esc(l.texto)}</a>`)}
      </nav>
      ${nav.botao ? `<a class="btn btn--contorno-nav" ${attrsLink(nav.botao.href)}>${rotuloBotao(nav.botao)}</a>` : ""}
    </div>
  </header>`;

const figura = (f) => {
  if (!f) return "";
  const s = f.status;
  return `
    <div class="hero__visual" aria-hidden="true">
      <div class="rastro rastro--violeta"><span></span></div>
      <div class="rastro rastro--azul"><span></span></div>
      <div class="hero__objeto">
        <img src="${esc(asset(f.imagem))}" alt="" />
      </div>
      ${f.legenda ? `<p class="hero__legenda">${esc(f.legenda)}</p>` : ""}
      ${
        s
          ? `<div class="painel-status">
              <div class="painel-status__linha">
                <span>${esc(s.requisicao)}</span>
                <span class="painel-status__ok">${esc(s.resposta)}</span>
              </div>
              <div class="painel-status__divisor"></div>
              <p class="painel-status__msg">●&nbsp;&nbsp;${esc(s.mensagem)}</p>
            </div>`
          : ""
      }
    </div>`;
};

const apresentacao = (a) => `
  <section class="hero" id="sobre">
    <div class="container hero__container">
      ${figura(a.figura)}
      <div class="hero__texto">
        <p class="selo"><img src="${asset("/assets/indicador-violeta.svg")}" width="6" height="6" alt="" />${esc(a.especialidade)}</p>
        <h1 class="hero__titulo">
          <span>${esc(a.titulo)}</span>
          <span class="hero__titulo-destaque">${esc(a.tituloDestaque)}</span>
        </h1>
        <p class="hero__descricao">${esc(a.descricao)}</p>
        <div class="hero__acoes">
          ${lista(
            a.acoes,
            (b) =>
              `<a class="btn ${b.estilo === "primario" ? "btn--primario" : "btn--secundario"}" ${attrsLink(b.href)}>${rotuloBotao(b)}</a>`,
          )}
        </div>
      </div>
    </div>
  </section>`;

const cabecalhoSecao = ({ indice, titulo, complemento }) => `
  <div class="secao__cabecalho">
    <div class="secao__titulos">
      <p class="secao__indice">${esc(indice)}</p>
      <h2 class="secao__titulo">${esc(titulo)}</h2>
    </div>
    ${complemento ? `<p class="secao__complemento">${esc(complemento)}</p>` : ""}
  </div>`;

const cardStack = (c) => `
  <article class="card-stack">
    <div class="card-stack__categoria">
      <span class="card-stack__simbolo" aria-hidden="true">${esc(c.simbolo)}</span>
      <h3 class="card-stack__titulo">${esc(c.titulo)}</h3>
    </div>
    <ul class="chips">
      ${lista(c.tecnologias, (t) => `<li class="chip">${esc(t)}</li>`)}
    </ul>
  </article>`;

const stacks = (s) => `
  <section class="secao secao--stacks" id="stacks">
    <div class="container">
      <div class="divisor"></div>
      ${cabecalhoSecao(s)}
      <div class="grade-stacks">${lista(s.cards, cardStack)}</div>
    </div>
  </section>`;

/* Ilustrações dos cards de projeto — escolhidas pelo campo "tipo" no JSON. */
const ilustracoes = {
  rotas: (itens) => `
    <div class="ilus-rotas">
      ${lista(
        itens,
        (r) => `
        <div class="ilus-rotas__rota">
          <span class="ilus-rotas__metodo">${esc(r.metodo)}</span>
          <span class="ilus-rotas__caminho">${esc(r.caminho)}</span>
          <span class="ilus-rotas__status">${esc(r.status)}</span>
        </div>`,
      )}
    </div>`,

  fluxo: (itens = []) => `
    <div class="ilus-fluxo">
      ${itens
        .map(
          (nome, i) => `
          <div class="ilus-fluxo__no">
            <span class="ilus-fluxo__num">${doisDigitos(i + 1)}</span>
            <span class="ilus-fluxo__nome">${esc(nome)}</span>
          </div>`,
        )
        .join('<span class="ilus-fluxo__seta">→</span>')}
    </div>`,

  etapas: (itens) => `
    <div class="ilus-etapas">
      ${lista(itens, (e, i) => {
        const pct = Math.max(0, Math.min(100, Number(e.progresso) || 0));
        const cor = e.cor ? `background:${esc(e.cor)};` : "";
        return `
        <div class="ilus-etapas__etapa">
          <span class="ilus-etapas__nome">${esc(e.nome)}</span>
          <span class="ilus-etapas__faixa">
            <span class="ilus-etapas__barra ilus-etapas__barra--${(i % 3) + 1}" style="width:${pct}%;${cor}"></span>
          </span>
        </div>`;
      })}
    </div>`,
};

const cardProjeto = (p, i) => {
  const ilus = p.ilustracao || {};
  const renderIlus = ilustracoes[ilus.tipo];
  const tag = p.link ? "a" : "article";
  const attrs = p.link
    ? `${attrsLink(p.link)} aria-label="${esc(p.titulo)}"`
    : "";
  return `
  <${tag} class="card-projeto tema-${esc(p.tema || "violeta")}${p.link ? " card-projeto--link" : ""}" ${attrs}>
    <div class="card-projeto__ilustracao" aria-hidden="true">
      <div class="card-projeto__rotulos">
        <span>${esc(ilus.rotulo)}</span>
        <span class="card-projeto__num">/${doisDigitos(i + 1)}</span>
      </div>
      <div class="card-projeto__visual">${renderIlus ? renderIlus(ilus.itens) : ""}</div>
    </div>
    <div class="card-projeto__detalhes">
      <h3 class="card-projeto__titulo">${esc(p.titulo)}</h3>
      <p class="card-projeto__descricao">${esc(p.descricao)}</p>
      <ul class="chips chips--projeto">
        ${lista(p.tecnologias, (t) => `<li class="chip">${esc(t)}</li>`)}
      </ul>
    </div>
  </${tag}>`;
};

const projetos = (p) => `
  <section class="secao secao--projetos" id="projetos">
    <div class="container">
      <div class="divisor"></div>
      ${cabecalhoSecao(p)}
      <div class="grade-projetos">${lista(p.cards, cardProjeto)}</div>
    </div>
  </section>`;

const rodape = (c, r, m) => `
  <footer class="rodape" id="contato">
    <div class="container">
      <div class="convite">
        <div class="convite__mensagem">
          <p class="convite__indice">${esc(c.indice)}</p>
          <h2 class="convite__titulo">${esc(c.titulo)}</h2>
          <p class="convite__descricao">${esc(c.descricao)}</p>
        </div>
        ${c.botao ? `<a class="btn btn--primario btn--compacto" ${attrsLink(c.botao.href)}>${rotuloBotao(c.botao)}</a>` : ""}
      </div>
      <div class="assinatura">
        <span class="assinatura__marca">${esc(m.simbolo)}&nbsp;&nbsp;${esc(m.nome)}</span>
        <span class="assinatura__texto">${esc(r.assinatura)}</span>
      </div>
    </div>
  </footer>`;

/* ---------- montagem ---------- */

document.title = dados.meta?.titulo ?? document.title;
document
  .querySelector('meta[name="description"]')
  ?.setAttribute("content", dados.meta?.descricao ?? "");

document.querySelector("#app").innerHTML = `
  ${navegacao(dados.navegacao, dados.marca)}
  <main>
    ${apresentacao(dados.apresentacao)}
    ${stacks(dados.stacks)}
    ${projetos(dados.projetos)}
  </main>
  ${rodape(dados.contato, dados.rodape, dados.marca)}
`;

/* Destaca no menu a seção visível. */
const links = [...document.querySelectorAll(".nav__link")];
const alvos = links
  .map((l) => document.querySelector(l.getAttribute("href")))
  .filter(Boolean);

const marcarAtivo = (id) =>
  links.forEach((l) =>
    l.classList.toggle("is-ativo", l.getAttribute("href") === `#${id}`),
  );

if (alvos.length) {
  marcarAtivo(alvos[0].id);
  const observer = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((e) => e.isIntersecting && marcarAtivo(e.target.id));
    },
    { rootMargin: "-45% 0px -50% 0px" },
  );
  alvos.forEach((a) => observer.observe(a));
}
