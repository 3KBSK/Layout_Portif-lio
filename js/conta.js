/* Cadastro, login e portfólios salvos no Supabase */
const banco = configurado && window.supabase ? window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY) : null;
const slugVisitado = new URLSearchParams(location.search).get("u");
const modal = $("#conta");
let usuario = null;
let meuSlug = "";

const criarSlug = (t) => semAcento(t).replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 30).padEnd(3, "0");

function portfolioVazio(nome, email) {
  return {
    perfil: { nome, cargo: "Desenvolvedor", status: "Disponível para novos projetos", titulo: `Olá, sou ${nome}.`,
      bio: "Conte aqui um pouco sobre você.", email, github: "", linkedin: "" },
    habilidades: [], projetos: [], experiencia: []
  };
}

function exibir(novos) {
  dados = novos;
  mostrarTudo();
  document.body.classList.remove("carregando");
}

async function buscar(coluna, valor) {
  const { data, error } = await banco.from("portfolios").select("slug, dados").eq(coluna, valor).maybeSingle();
  if (error) throw error;
  return data;
}

// Carrega o portfólio do usuário logado; no primeiro acesso, cria
async function carregarMeu() {
  let linha = await buscar("user_id", usuario.id);
  if (!linha) {
    const { nome = "Seu Nome", slug = "dev" } = usuario.user_metadata;
    let local;
    try { local = JSON.parse(localStorage.getItem(CHAVE)); } catch {}
    linha = { slug, dados: local || portfolioVazio(nome, usuario.email) };
    let { error } = await banco.from("portfolios").insert({ user_id: usuario.id, ...linha });
    if (error?.code === "23505") {
      // endereço já usado por outra pessoa: acrescenta um sufixo
      linha.slug = `${slug}-${usuario.id.slice(0, 6)}`;
      ({ error } = await banco.from("portfolios").insert({ user_id: usuario.id, ...linha }));
    }
    if (error) throw error;
    try { localStorage.removeItem(CHAVE); } catch {}
  }
  meuSlug = linha.slug;
  exibir(linha.dados);
}

async function salvarNaNuvem(novos) {
  const { data, error } = await banco.from("portfolios")
    .update({ dados: novos, updated_at: new Date().toISOString() })
    .eq("user_id", usuario.id).select("user_id");
  return !error && data.length === 1;
}

function botoes() {
  const visitante = Boolean(slugVisitado);
  $("#botaoEditar").hidden = visitante || !usuario;
  $("#botaoLink").hidden = visitante || !usuario;
  $("#botaoSair").hidden = visitante || !usuario;
  $("#botaoEntrar").hidden = visitante || Boolean(usuario);
}

async function iniciar() {
  if (!configurado) {
    // Sem Supabase configurado, o site continua no modo local
    $("#botaoEntrar").hidden = false;
    return;
  }
  document.body.classList.add("carregando");
  try {
    if (!banco) throw new Error("biblioteca não carregou");
    if (slugVisitado) {
      const linha = await buscar("slug", slugVisitado);
      if (!linha) throw new Error("não encontrado");
      exibir(linha.dados);
    } else {
      dados = structuredClone(DADOS_PADRAO);
      usuario = (await banco.auth.getSession()).data.session?.user || null;
      if (usuario) await carregarMeu();
      else exibir(dados);
    }
    botoes();
  } catch {
    $("#conteudo").innerHTML = "<section><h2>Portfólio indisponível</h2><p>Confira o endereço e sua conexão e recarregue a página.</p></section>";
    document.body.classList.remove("carregando");
  }
}

$("#botaoEntrar").addEventListener("click", () => {
  if (!banco) return avisar("Configure o Supabase em js/config.js (veja o README)");
  modal.showModal();
});

$("#formConta").addEventListener("submit", async (e) => {
  e.preventDefault();
  const cadastro = e.submitter.value === "cadastrar";
  const { nome, email, senha } = Object.fromEntries(new FormData(e.target));
  const msg = $("#contaMsg");
  if (cadastro && !nome.trim()) return (msg.textContent = "Informe seu nome para criar a conta.");
  msg.textContent = "Aguarde…";
  const { data, error } = cadastro
    ? await banco.auth.signUp({ email, password: senha, options: {
        data: { nome: nome.trim(), slug: criarSlug(nome) },
        emailRedirectTo: location.origin + location.pathname } })
    : await banco.auth.signInWithPassword({ email, password: senha });
  if (error) return (msg.textContent = `Não foi possível continuar: ${error.message}`);
  if (!data.session) return (msg.textContent = "Se este e-mail for novo, enviamos um link de confirmação. Confirme e depois entre.");
  location.reload();
});
$("#fecharConta").addEventListener("click", () => modal.close());

$("#botaoSair").addEventListener("click", async () => {
  await banco.auth.signOut();
  location.reload();
});

$("#botaoLink").addEventListener("click", async () => {
  const endereco = `${location.origin}${location.pathname}?u=${meuSlug}`;
  try {
    await navigator.clipboard.writeText(endereco);
    avisar("Link de visualização copiado");
  } catch {
    prompt("Copie o link:", endereco);
  }
});

iniciar();
