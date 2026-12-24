const $ = (seletor) => document.querySelector(seletor);
const raiz = document.documentElement;
let areaAtiva = "Todos";
const CHAVE = "portfolio-dados";
let dados = structuredClone(DADOS_PADRAO);
try { dados = JSON.parse(localStorage.getItem(CHAVE)) || dados; } catch {}

// Tudo que o usuário digita passa por aqui antes de virar HTML
const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const link = (u) => (/^https?:\/\//i.test(u) ? esc(u) : "#");

/* Tema: usa a escolha salva ou a preferência do sistema */
function aplicarTema(tema) {
  raiz.dataset.tema = tema;
  $("#botaoTema").textContent = tema === "claro" ? "Tema escuro" : "Tema claro";
}
let temaSalvo;
try { temaSalvo = localStorage.getItem("tema"); } catch {}
aplicarTema(temaSalvo || (matchMedia("(prefers-color-scheme: light)").matches ? "claro" : "escuro"));
$("#botaoTema").addEventListener("click", () => {
  const novo = raiz.dataset.tema === "claro" ? "escuro" : "claro";
  aplicarTema(novo);
  try { localStorage.setItem("tema", novo); } catch {}
});

/* Menu no celular */
function alternarMenu(abrir) {
  $("#menu").classList.toggle("aberto", abrir);
  $("#botaoMenu").setAttribute("aria-expanded", abrir);
}
$("#botaoMenu").addEventListener("click", () => alternarMenu(!$("#menu").classList.contains("aberto")));
$("#menu").addEventListener("click", () => alternarMenu(false));

/* Projetos: filtros, busca e detalhes */
const semAcento = (texto) => texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const listaTags = (tags) => `<ul class="tags">${tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;

// Máximo de caracteres da descrição no card (mude o número se quiser)
const LIMITE_RESUMO = 120;
function encurtar(texto) {
  if (texto.length <= LIMITE_RESUMO) return texto;
  const corte = texto.slice(0, LIMITE_RESUMO);
  const espaco = corte.lastIndexOf(" ");
  // corta no último espaço para não partir uma palavra ao meio
  return (espaco > LIMITE_RESUMO / 2 ? corte.slice(0, espaco) : corte).trimEnd() + "…";
}

function mostrarProjetos() {
  const busca = semAcento($("#busca").value.trim());
  const visiveis = dados.projetos.filter((p) =>
    (areaAtiva === "Todos" || p.area === areaAtiva) &&
    semAcento([p.titulo, p.resumo, p.area, ...p.tags].join(" ")).includes(busca));

  $("#contagem").textContent = visiveis.length
    ? `${visiveis.length} ${visiveis.length === 1 ? "projeto" : "projetos"}`
    : "Nenhum projeto encontrado. Tente outra tecnologia ou escolha Todos.";

  $("#listaProjetos").innerHTML = visiveis.map((p) => `
    <article class="projeto">
      <img src="${esc(p.imagem)}" alt="Capa do projeto ${esc(p.titulo)}" loading="lazy">
      <h3>${esc(p.titulo)}</h3>
      <p>${esc(encurtar(p.resumo))}</p>
      ${listaTags(p.tags)}
      <button class="botao" data-projeto="${dados.projetos.indexOf(p)}">Ver detalhes</button>
    </article>`).join("");
}

function mostrarFiltros() {
  const areas = ["Todos", ...new Set(dados.projetos.map((p) => p.area).filter(Boolean))];
  if (!areas.includes(areaAtiva)) areaAtiva = "Todos";
  $("#filtros").innerHTML = areas.map((a) =>
    `<button class="botao" data-area="${esc(a)}" aria-pressed="${a === areaAtiva}">${esc(a)}</button>`).join("");
}
$("#filtros").addEventListener("click", (e) => {
  if (!e.target.dataset.area) return;
  areaAtiva = e.target.dataset.area;
  mostrarFiltros();
  mostrarProjetos();
});
$("#busca").addEventListener("input", mostrarProjetos);

$("#listaProjetos").addEventListener("click", (evento) => {
  const botao = evento.target.closest("[data-projeto]");
  if (!botao) return;
  const p = dados.projetos[botao.dataset.projeto];
  $("#modal").innerHTML = `
    <form method="dialog"><button class="botao">Fechar</button></form>
    <img src="${esc(p.imagem)}" alt="">
    <h2 id="modalTitulo">${esc(p.titulo)}</h2>
    <p class="suave">${esc(p.area)}, ${esc(p.ano)}</p>
    <p class="completo">${esc(p.resumo)}</p>
    <h4>Desafio</h4><p>${esc(p.desafio)}</p>
    <h4>Solução</h4><p>${esc(p.solucao)}</p>
    <h4>Resultado</h4><p>${esc(p.resultado)}</p>
    <h4>Tecnologias</h4>${listaTags(p.tags)}
    <div class="acoes">
      <a class="botao primario" href="${link(p.demo)}" target="_blank" rel="noopener">Ver demo</a>
      <a class="botao" href="${link(p.codigo)}" target="_blank" rel="noopener">Ver código</a>
    </div>`;
  $("#modal").showModal();
});
$("#modal").addEventListener("click", (e) => { if (e.target === e.currentTarget) e.currentTarget.close(); });

/* Desenha a página inteira com os dados atuais */
function mostrarTudo() {
  const perfil = dados.perfil;
  document.title = `${perfil.nome} | ${perfil.cargo}`;
  document.querySelectorAll("[data-perfil]").forEach((el) => (el.textContent = perfil[el.dataset.perfil]));
  document.querySelectorAll("[data-link]").forEach((el) => (el.href = /^https?:/i.test(perfil[el.dataset.link]) ? perfil[el.dataset.link] : "#"));
  $("#listaSkills").innerHTML = dados.habilidades
    .map((h) => `<div><dt>${esc(h.area)}</dt><dd>${esc(h.itens)}</dd></div>`).join("");
  $("#listaExperiencia").innerHTML = dados.experiencia
    .map((e) => `<div><h3>${esc(e.cargo)}</h3><div><p>${esc(e.local)}</p><p>${esc(e.descricao)}</p></div></div>`).join("");
  mostrarFiltros();
  mostrarProjetos();
}

/* Contato */
let tempoAviso;
function avisar(mensagem) {
  $("#aviso").textContent = mensagem;
  $("#aviso").classList.add("visivel");
  clearTimeout(tempoAviso);
  tempoAviso = setTimeout(() => $("#aviso").classList.remove("visivel"), 2500);
}
document.querySelectorAll("[data-copiar]").forEach((botao) =>
  botao.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(dados.perfil.email);
      avisar("E-mail copiado");
    } catch {
      avisar(`Copie manualmente: ${dados.perfil.email}`);
    }
  }));

$("#formContato").addEventListener("submit", (evento) => {
  evento.preventDefault();
  const campos = new FormData(evento.target);
  const assunto = encodeURIComponent(`Contato de ${campos.get("nome")}`);
  const corpo = encodeURIComponent(`${campos.get("mensagem")}\n\n${campos.get("nome")} (${campos.get("email")})`);
  location.href = `mailto:${encodeURIComponent(dados.perfil.email).replace("%40", "@")}?subject=${assunto}&body=${corpo}`;
});

$("#ano").textContent = new Date().getFullYear();
mostrarTudo();
