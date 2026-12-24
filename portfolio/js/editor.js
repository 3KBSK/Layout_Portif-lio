/* Editor do portfólio: perfil, competências, projetos e experiência */
const editor = $("#editor");
let rascunho;

const PERFIL = { nome: "Seu nome", cargo: "Cargo", status: "Disponibilidade", titulo: "Frase principal", bio: "Sobre você", email: "E-mail", github: "GitHub (link)", linkedin: "LinkedIn (link)" };
const LISTAS = {
  habilidades: { nome: "Competências", item: "competência", campos: { area: "Área", itens: "Competências (separe por vírgula)" } },
  projetos: { nome: "Projetos", item: "projeto", campos: { titulo: "Título", area: "Área (vira um filtro)", ano: "Ano", resumo: "Resumo", desafio: "Desafio", solucao: "Solução", resultado: "Resultado", tags: "Tecnologias (separe por vírgula)", demo: "Link da demo", codigo: "Link do código" } },
  experiencia: { nome: "Experiência", item: "experiência", campos: { cargo: "Cargo", local: "Empresa e período", descricao: "Descrição" } }
};
const LONGOS = ["bio", "resumo", "desafio", "solucao", "resultado", "itens", "descricao"];
const CAPAS = { saas: "Dashboard", ecommerce: "Loja", api: "API", mobile: "App" };

// O botão Editar só aparece no seu computador ou com #editar no endereço
function liberarEdicao() {
  if (configurado) return; // com contas, quem decide é o conta.js
  $("#botaoEditar").hidden = !(location.protocol === "file:" || ["localhost", "127.0.0.1"].includes(location.hostname) || location.hash === "#editar");
}
addEventListener("hashchange", liberarEdicao);
liberarEdicao();

function campo(chave, rotulo, valor, lista = "perfil", i = 0) {
  const attrs = `data-lista="${lista}" data-i="${i}" data-campo="${chave}"`;
  const texto = esc(Array.isArray(valor) ? valor.join(", ") : valor);
  return `<label>${rotulo}${LONGOS.includes(chave)
    ? `<textarea rows="3" ${attrs}>${texto}</textarea>`
    : `<input value="${texto}" ${attrs}>`}</label>`;
}

function capa(p, i) {
  const opcoes = Object.entries(CAPAS).map(([id, nome]) => {
    const src = `assets/img/${id}.jpg`;
    return `<option value="${src}" ${p.imagem === src ? "selected" : ""}>${nome}</option>`;
  }).join("");
  const propria = p.imagem.startsWith("data:") ? "<option selected disabled>Sua imagem</option>" : "";
  return `<label>Capa pronta<select data-lista="projetos" data-i="${i}" data-campo="imagem">${propria}${opcoes}</select></label>
    <label>Ou envie uma imagem<input type="file" accept="image/*" data-foto="${i}"></label>`;
}

function desenhar(aberto = "") {
  const rolagem = editor.scrollTop;
  editor.innerHTML = `
    <h2>Editar portfólio</h2>
    <h3>Perfil</h3>
    ${Object.entries(PERFIL).map(([k, r]) => campo(k, r, rascunho.perfil[k])).join("")}
    ${Object.entries(LISTAS).map(([lista, cfg]) => `
      <h3>${cfg.nome}</h3>
      ${rascunho[lista].map((item, i) => `
        <details ${aberto === lista + i ? "open" : ""}>
          <summary>${esc(Object.values(item)[0] || "Sem título")}</summary>
          ${Object.entries(cfg.campos).map(([k, r]) => campo(k, r, item[k], lista, i)).join("")}
          ${lista === "projetos" ? capa(item, i) : ""}
          <button class="botao" data-excluir="${lista}" data-i="${i}">Excluir ${cfg.item}</button>
        </details>`).join("")}
      <button class="botao" data-adicionar="${lista}">Adicionar ${cfg.item}</button>`).join("")}
    <p id="editorMsg" role="status"></p>
    <div class="acoes barra">
      <button class="botao primario" data-acao="salvar">Salvar</button>
      <button class="botao" data-acao="cancelar">Cancelar</button>
      <button class="botao" data-acao="baixar">Baixar dados.js</button>
      <button class="botao" data-acao="restaurar">Restaurar original</button>
    </div>`;
  if (configurado) editor.querySelectorAll('[data-acao="baixar"], [data-acao="restaurar"]').forEach((b) => b.remove());
  editor.scrollTop = rolagem;
}

$("#botaoEditar").addEventListener("click", () => {
  rascunho = structuredClone(dados);
  desenhar();
  editor.showModal();
});

editor.addEventListener("input", (e) => {
  const { lista, i, campo: chave } = e.target.dataset;
  if (!lista) return;
  const alvo = lista === "perfil" ? rascunho.perfil : rascunho[lista][i];
  alvo[chave] = chave === "tags" ? e.target.value.split(",").map((t) => t.trim()).filter(Boolean) : e.target.value;
  // "a, b," fica como o usuário digitou; a lista só é limpa no valor salvo
});

// Reduz a imagem enviada para caber no armazenamento do navegador
editor.addEventListener("change", async (e) => {
  const i = e.target.dataset.foto;
  if (i === undefined || !e.target.files[0]) return;
  try {
    const foto = await createImageBitmap(e.target.files[0]);
    const tela = document.createElement("canvas");
    tela.width = Math.min(1000, foto.width);
    tela.height = foto.height * (tela.width / foto.width);
    tela.getContext("2d").drawImage(foto, 0, 0, tela.width, tela.height);
    rascunho.projetos[i].imagem = tela.toDataURL("image/jpeg", 0.8);
    desenhar("projetos" + i);
  } catch {
    $("#editorMsg").textContent = "Não foi possível ler a imagem. Use JPG ou PNG.";
  }
});

async function salvar(novos) {
  if (configurado) {
    $("#editorMsg").textContent = "Salvando…";
    if (!(await salvarNaNuvem(novos))) {
      $("#editorMsg").textContent = "Não foi possível salvar. Confira a conexão, entre de novo ou use imagens menores.";
      return;
    }
  } else try {
    localStorage.setItem(CHAVE, JSON.stringify(novos));
  } catch {
    $("#editorMsg").textContent = "Não foi possível salvar. Use imagens menores ou baixe o dados.js.";
    return;
  }
  dados = structuredClone(novos);
  mostrarTudo();
  editor.close();
  avisar("Portfólio salvo");
}

editor.addEventListener("click", (e) => {
  const botao = e.target.closest("button");
  if (!botao) return;
  const { adicionar, excluir, acao, i } = botao.dataset;

  // Excluir e restaurar pedem um segundo clique
  if ((excluir || acao === "restaurar") && !botao.dataset.confirma) {
    botao.dataset.confirma = "sim";
    botao.textContent = "Clique de novo para confirmar";
    return;
  }
  if (adicionar) {
    const novo = Object.fromEntries(Object.keys(LISTAS[adicionar].campos).map((k) => [k, k === "tags" ? [] : ""]));
    if (adicionar === "projetos") novo.imagem = "assets/img/saas.jpg";
    rascunho[adicionar].push(novo);
    desenhar(adicionar + (rascunho[adicionar].length - 1));
  }
  if (excluir) {
    rascunho[excluir].splice(i, 1);
    desenhar();
  }
  if (acao === "salvar") salvar(rascunho);
  if (acao === "cancelar") editor.close();
  if (acao === "restaurar") {
    try { localStorage.removeItem(CHAVE); } catch {}
    dados = structuredClone(DADOS_PADRAO);
    mostrarTudo();
    editor.close();
  }
  if (acao === "baixar") {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([`const DADOS_PADRAO = ${JSON.stringify(rascunho, null, 2)};\n`], { type: "text/javascript" }));
    a.download = "dados.js";
    a.click();
    URL.revokeObjectURL(a.href);
  }
});
