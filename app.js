// =====================================================
//  JORNAL MERAKI — LÓGICA PRINCIPAL
//  Não é necessário editar este arquivo.
//  Para editar notícias, use o arquivo noticias.js
// =====================================================

(function () {
  // Funções de persistência com localStorage
  function salvarNoticias() {
    localStorage.setItem("jornal-meraki-noticias", JSON.stringify(NOTICIAS));
  }

  function carregarNoticias() {
    const noticias = localStorage.getItem("jornal-meraki-noticias");
    if (noticias) {
      try {
        const dados = JSON.parse(noticias);
        if (Array.isArray(dados) && dados.length > 0) {
          NOTICIAS.length = 0;
          NOTICIAS.push(...dados);
        }
      } catch (e) {
        console.error("Erro ao carregar notícias:", e);
      }
    }
  }

  // Aplica configurações do jornal
  function aplicarConfiguracoes() {
    document.title = `${CONFIGURACAO.nomeJornal} — ${CONFIGURACAO.sloganJornal}`;
    document.getElementById("nome-jornal").textContent = CONFIGURACAO.nomeJornal;
    document.getElementById("slogan-jornal").textContent = CONFIGURACAO.sloganJornal;
    document.getElementById("escola-jornal").textContent = CONFIGURACAO.escola;
    document.getElementById("edicao-texto").textContent = CONFIGURACAO.edicao;
    document.getElementById("rodape-nome").textContent = CONFIGURACAO.nomeJornal;

    // Data de hoje formatada
    const hoje = new Date();
    const opcoes = { weekday: "long", year: "numeric", month: "long", day: "numeric" };
    document.getElementById("data-hoje").textContent = hoje.toLocaleDateString("pt-BR", opcoes);

    // Cor primária dinâmica
    document.documentElement.style.setProperty("--preto", CONFIGURACAO.corPrimaria);
    document.documentElement.style.setProperty("--vermelho", CONFIGURACAO.corDestaque);
  }

  // Cria badge de categoria
  function criaBadge(categoria) {
    const span = document.createElement("span");
    span.className = "badge-categoria";
    span.textContent = categoria;
    return span;
  }

  // Cria placeholder de imagem
  function criaPlaceholder(descricao) {
    const div = document.createElement("div");
    div.className = "placeholder-imagem";
    div.innerHTML = `
      <span class="icone">📰</span>
      <span>${descricao || "SEM IMAGEM"}</span>
    `;
    return div;
  }

  // Abre modal com notícia
  let noticiaAberta = null;

  function abrirModal(noticia) {
    noticiaAberta = noticia;
    document.getElementById("modal-categoria").textContent = noticia.categoria;
    document.getElementById("modal-titulo").textContent = noticia.titulo;
    document.getElementById("modal-subtitulo").textContent = noticia.subtitulo;
    document.getElementById("modal-autor").textContent = `✍ ${noticia.autor}`;
    document.getElementById("modal-data").textContent = noticia.data;
    document.getElementById("modal-texto").textContent = noticia.texto;

    const overlay = document.getElementById("modal-overlay");
    overlay.classList.add("aberto");
    document.body.style.overflow = "hidden";
  }

  function fecharModal() {
    document.getElementById("modal-overlay").classList.remove("aberto");
    document.body.style.overflow = "";
    noticiaAberta = null;
  }

  // Renderiza notícia destaque
  function renderizaDestaque(noticia) {
    const article = document.createElement("article");
    article.className = "noticia-destaque";
    article.setAttribute("tabindex", "0");
    article.setAttribute("aria-label", `Notícia: ${noticia.titulo}`);

    const divImagem = document.createElement("div");
    divImagem.className = "noticia-destaque-imagem";

    if (noticia.imagem) {
      const img = document.createElement("img");
      img.src = noticia.imagem;
      img.alt = noticia.imagemDescricao || noticia.titulo;
      img.onerror = function () {
        divImagem.innerHTML = "";
        divImagem.appendChild(criaPlaceholder(noticia.imagemDescricao));
      };
      divImagem.appendChild(img);
    } else {
      divImagem.appendChild(criaPlaceholder(noticia.imagemDescricao));
    }

    const divConteudo = document.createElement("div");
    divConteudo.className = "noticia-destaque-conteudo";
    divConteudo.appendChild(criaBadge(noticia.categoria));

    const titulo = document.createElement("h2");
    titulo.className = "titulo-noticia";
    titulo.textContent = noticia.titulo;

    const subtitulo = document.createElement("p");
    subtitulo.className = "subtitulo-noticia";
    subtitulo.textContent = noticia.subtitulo;

    const meta = document.createElement("div");
    meta.className = "meta-noticia";
    meta.innerHTML = `✍ ${noticia.autor} <span class="separador">·</span> ${noticia.data}`;

    const lerMais = document.createElement("span");
    lerMais.className = "ler-mais";
    lerMais.textContent = "Ler matéria completa →";

    divConteudo.append(titulo, subtitulo, lerMais, meta);
    article.append(divImagem, divConteudo);

    article.addEventListener("click", () => abrirModal(noticia));
    article.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") abrirModal(noticia);
    });

    return article;
  }

  // Renderiza card de notícia
  function renderizaCard(noticia, indice) {
    const article = document.createElement("article");
    article.className = "card-noticia";
    article.style.animationDelay = `${indice * 0.07}s`;
    article.setAttribute("tabindex", "0");
    article.setAttribute("aria-label", `Notícia: ${noticia.titulo}`);

    const numero = document.createElement("span");
    numero.className = "numero-noticia";
    numero.textContent = String(indice + 1).padStart(2, "0");

    const titulo = document.createElement("h3");
    titulo.className = "titulo-noticia";
    titulo.textContent = noticia.titulo;

    const subtitulo = document.createElement("p");
    subtitulo.className = "subtitulo-noticia";
    subtitulo.textContent = noticia.subtitulo;

    const meta = document.createElement("div");
    meta.className = "meta-noticia";
    meta.innerHTML = `✍ ${noticia.autor} <span class="separador">·</span> ${noticia.data}`;

    article.appendChild(numero);
    article.appendChild(criaBadge(noticia.categoria));
    article.append(titulo, subtitulo, meta);

    article.addEventListener("click", () => abrirModal(noticia));
    article.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") abrirModal(noticia);
    });

    return article;
  }

  // Renderiza todas as notícias
  function renderizarNoticias(filtro) {
    const main = document.getElementById("jornal-main");
    main.innerHTML = "";

    const todas = NOTICIAS;
    const filtradas = filtro && filtro !== "TUDO"
      ? todas.filter((n) => n.categoria === filtro)
      : todas;

    if (filtradas.length === 0) {
      const msg = document.createElement("div");
      msg.className = "grade-noticias";
      msg.innerHTML = `<div class="sem-noticias">Nenhuma notícia nesta categoria ainda.</div>`;
      main.appendChild(msg);
      return;
    }

    const destaque = filtradas.find((n) => n.destaque);
    const secundarias = filtradas.filter((n) => !n.destaque);

    if (destaque && (!filtro || filtro === "TUDO")) {
      main.appendChild(renderizaDestaque(destaque));
    } else if (filtradas.length > 0 && !destaque) {
      // sem destaque, renderiza tudo em grade
    } else if (destaque && filtro !== "TUDO") {
      // mostrar destaque como card quando filtrado por categoria
      secundarias.unshift(destaque);
    }

    if (secundarias.length > 0 || (filtro !== "TUDO" && destaque)) {
      const tituloSecao = document.createElement("h2");
      tituloSecao.className = "grade-titulo";
      tituloSecao.textContent = filtro === "TUDO" ? "Outras matérias" : filtro;
      main.appendChild(tituloSecao);

      const grade = document.createElement("div");
      grade.className = "grade-noticias";

      const lista = filtro !== "TUDO" && destaque
        ? filtradas
        : secundarias;

      lista.forEach((noticia, i) => {
        grade.appendChild(renderizaCard(noticia, i));
      });

      main.appendChild(grade);
    }
  }

  // Filtros de categoria
  function iniciarFiltros() {
    const botoes = document.querySelectorAll(".cat-btn");
    botoes.forEach((btn) => {
      btn.addEventListener("click", () => {
        botoes.forEach((b) => b.classList.remove("ativo"));
        btn.classList.add("ativo");
        renderizarNoticias(btn.dataset.cat);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });
  }

  function iniciarLocalizacaoEscola() {
    const endereco = "R. Cort. Manoel Rodrigues Procópio do Vale, s/n - Jardim Samambaia, Praia Grande - SP, 11712-450";
    const escola = document.getElementById("escola-jornal");

    escola.addEventListener("click", () => {
      const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(endereco)}`;
      window.open(url, "_blank", "noopener,noreferrer");
    });
  }

  // Modal fechar
  function iniciarModal() {
    const overlay = document.getElementById("modal-overlay");
    const btnFechar = document.getElementById("modal-fechar");
    const btnExcluir = document.getElementById("modal-excluir");

    btnFechar.addEventListener("click", fecharModal);
    btnExcluir.addEventListener("click", deletarNoticia);

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) fecharModal();
    });
  }

  function deletarNoticia() {
    if (!noticiaAberta) return;
    const confirmacao = confirm(`Deseja excluir a notícia "${noticiaAberta.titulo}"?`);
    if (!confirmacao) return;

    const indice = NOTICIAS.findIndex((item) => item.id === noticiaAberta.id);
    if (indice === -1) return;

    NOTICIAS.splice(indice, 1);
    salvarNoticias();
    fecharModal();

    const categoriaAtiva = document.querySelector(".cat-btn.ativo")?.dataset.cat || "TUDO";
    renderizarNoticias(categoriaAtiva);
  }

  function abrirFormulario() {
    document.getElementById("modal-form-overlay").classList.add("aberto");
    document.body.style.overflow = "hidden";
    document.getElementById("input-titulo").focus();
  }

  function fecharFormulario() {
    const overlay = document.getElementById("modal-form-overlay");
    if (overlay.classList.contains("aberto")) {
      overlay.classList.remove("aberto");
      document.body.style.overflow = "";
      document.getElementById("form-nova-noticia").reset();
    }
  }

  function iniciarNovaPublicacao() {
    const botao = document.getElementById("botao-nova-publicacao");
    const overlay = document.getElementById("modal-form-overlay");
    const btnFechar = document.getElementById("modal-form-fechar");
    const form = document.getElementById("form-nova-noticia");

    botao.addEventListener("click", abrirFormulario);
    btnFechar.addEventListener("click", fecharFormulario);

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) fecharFormulario();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const categoria = document.getElementById("input-categoria").value;
      const titulo = document.getElementById("input-titulo").value.trim();
      const subtitulo = document.getElementById("input-subtitulo").value.trim();
      const autor = document.getElementById("input-autor").value.trim();
      const texto = document.getElementById("input-texto").value.trim();
      const destaque = document.getElementById("input-destaque").checked;

      if (!titulo || !subtitulo || !autor || !texto) {
        alert("Por favor, preencha todos os campos antes de publicar.");
        return;
      }

      const novoId = Math.max(0, ...NOTICIAS.map((item) => item.id)) + 1;
      const novaNoticia = {
        id: novoId,
        destaque,
        categoria,
        titulo,
        subtitulo,
        texto,
        autor,
        data: new Date().toLocaleDateString("pt-BR", {
          day: "2-digit",
          month: "long",
          year: "numeric",
        }),
        imagem: "",
        imagemDescricao: ""
      };

      NOTICIAS.unshift(novaNoticia);
      salvarNoticias();
      fecharFormulario();

      const categoriaAtiva = document.querySelector(".cat-btn.ativo")?.dataset.cat || "TUDO";
      renderizarNoticias(categoriaAtiva);
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  function fecharTodosModais() {
    fecharModal();
    fecharFormulario();
  }

  // INICIALIZAÇÃO
  carregarNoticias();
  aplicarConfiguracoes();
  renderizarNoticias("TUDO");
  iniciarFiltros();
  iniciarModal();
  iniciarNovaPublicacao();
  iniciarLocalizacaoEscola();

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") fecharTodosModais();
  });
})();
