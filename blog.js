garantirDadosIniciais();

function renderizarMeuPerfilSidebar() {
  const atual = obterUsuarioAtual();

  const bannerEl = document.getElementById("meuPerfilBanner");
  const avatarEl = document.getElementById("meuPerfilAvatar");
  const moodEl = document.getElementById("meuPerfilMood");
  const nomeEl = document.getElementById("meuPerfilNome");
  const bioEl = document.getElementById("meuPerfilBio");
  const linkVer = document.getElementById("linkVerMeuPerfil");
  const inputNomeComposer = document.getElementById("nomeVisitante");

  if (atual) {
    if (atual.banner) {
      bannerEl.style.backgroundImage = 'url("' + atual.banner + '")';
    } else {
      bannerEl.style.backgroundImage = "";
    }
    avatarEl.src = avatarSrc(atual);
    moodEl.innerHTML = kawaiiIcon("star", 14) + " " + escaparHtml(atual.mood || "Good morning");
    nomeEl.textContent = atual.nome;
    bioEl.textContent = atual.bio || "Ainda não escreveu uma biografia.";
    linkVer.href = "perfil.html?id=" + Number(atual.id);
    linkVer.hidden = false;

    if (inputNomeComposer && !inputNomeComposer.value.trim()) {
      inputNomeComposer.value = atual.nome;
    }
  } else {
    bannerEl.style.backgroundImage = "";
    avatarEl.src = AVATAR_PADRAO;
    moodEl.innerHTML = kawaiiIcon("star", 14) + " Good morning";
    nomeEl.textContent = "Visitante fofo(a)";
    bioEl.textContent = "Crie seu perfil com foto circular, banner e música igual às redes sociais!";
    linkVer.hidden = true;
  }
}

function renderizarPerfisComunidade() {
  const autores = lerLista("autores");
  const posts = lerLista("posts");
  const container = document.getElementById("listaPerfisComunidade");
  const contador = document.getElementById("contadorPerfis");

  if (autores.length === 1) {
    contador.textContent = "1 perfil";
  } else {
    contador.textContent = autores.length + " perfis";
  }

  if (autores.length === 0) {
    container.innerHTML =
      '<div class="empty-state cute-card" style="grid-column: 1 / -1;">' +
        kawaiiIcon("flower", 34) +
        '<h3>Nenhum perfil por aqui ainda</h3>' +
        '<p>Clique em "+ meu perfil" para criar o primeiro cantinho da comunidade!</p>' +
      '</div>';
    return;
  }

  const autoresOrdenados = autores.slice().sort(function (a, b) {
    return Number(b.id) - Number(a.id);
  });

  let html = "";
  autoresOrdenados.forEach(function (autor) {
    const qtdPosts = posts.filter(function (p) {
      return Number(p.autor_id) === Number(autor.id);
    }).length;
    const textoPosts = qtdPosts === 1 ? "1 post" : qtdPosts + " posts";

    let estiloBanner = "";
    if (autor.banner) {
      estiloBanner = 'style="background-image: url(\'' + escaparHtml(autor.banner) + '\')"';
    }

    let seloMusica = "";
    if (autor.musicaUrl) {
      seloMusica = '<span class="social-card-music-pill" title="Este perfil tem música">' + kawaiiIcon("music", 14) + '</span>';
    }

    html +=
      '<a class="social-profile-card" href="perfil.html?id=' + Number(autor.id) + '">' +
        '<div class="social-card-banner" ' + estiloBanner + '></div>' +
        '<div class="social-card-body">' +
          '<div class="social-card-top">' +
            '<div class="kawaii-ring-avatar kawaii-ring-md">' +
              '<img src="' + escaparHtml(avatarSrc(autor)) + '" alt="Foto de ' + escaparHtml(autor.nome) + '">' +
            '</div>' +
            '<div class="social-card-badges">' +
              seloMusica +
              '<span class="social-card-badge">' + textoPosts + '</span>' +
            '</div>' +
          '</div>' +
          '<h3 class="social-card-name">' + escaparHtml(autor.nome) + '</h3>' +
          '<span class="social-card-mood">' + kawaiiIcon("heart", 13) + ' ' + escaparHtml(autor.mood || "Good morning") + '</span>' +
          '<p class="social-card-bio">' + escaparHtml(autor.bio || "Membro do Little Diary") + '</p>' +
          '<div class="social-card-footer">' +
            '<span>ver perfil social</span>' +
            '<span>visitar &rarr;</span>' +
          '</div>' +
        '</div>' +
      '</a>';
  });

  container.innerHTML = html;
}

function renderizarPosts() {
  const posts = lerLista("posts").slice().sort(function (a, b) {
    return Number(b.id) - Number(a.id);
  });
  const autores = lerLista("autores");
  const comentarios = lerLista("comentarios");
  const lista = document.getElementById("listaPublicaPosts");

  if (posts.length === 1) {
    document.getElementById("contadorPosts").textContent = "1 post";
  } else {
    document.getElementById("contadorPosts").textContent = posts.length + " posts";
  }

  if (posts.length === 0) {
    lista.innerHTML =
      '<div class="empty-state cute-card">' +
        kawaiiIcon("flower", 36) +
        '<h3>O mural está esperando por você!</h3>' +
        '<p>Seja a primeira pessoa a compartilhar uma história.</p>' +
      '</div>';
    return;
  }

  const adesivos = ["flower", "butterfly", "strawberry", "star"];
  let html = "";

  posts.forEach(function (post, indice) {
    const titulo = post.titulo || "Publicação sem título";
    const conteudo = post.conteudo || post.texto || "Esta publicação ainda não tem um texto.";
    const autor = autorDoPost(post, autores);
    const nomeAutor = escaparHtml(nomeDoAutor(post, autores));

    let identidadeAutor = "";
    if (autor) {
      identidadeAutor =
        '<a class="post-author-link" href="perfil.html?id=' + Number(autor.id) + '">' +
          '<img class="post-avatar" src="' + escaparHtml(avatarSrc(autor)) + '" alt="Foto de ' + nomeAutor + '">' +
          '<strong>' + nomeAutor + '</strong>' +
        '</a>';
    } else {
      identidadeAutor =
        '<span class="post-author-link">' +
          '<img class="post-avatar" src="' + AVATAR_PADRAO + '" alt="Visitante">' +
          '<strong>' + nomeAutor + '</strong>' +
        '</span>';
    }

    const comentariosDoPost = comentarios.filter(function (c) {
      return Number(c.post_id) === Number(post.id);
    });

    let comentariosHtml = "";
    comentariosDoPost.forEach(function (c) {
      let autorComent = null;
      if (c.autor_id) {
        autorComent = autores.find(function (a) {
          return Number(a.id) === Number(c.autor_id);
        });
      }
      const nomeComent = escaparHtml(c.autor_nome || (autorComent ? autorComent.nome : "Visitante"));
      let autorLabel = "<strong>" + nomeComent + "</strong>";
      if (autorComent) {
        autorLabel = '<a class="comment-author-link" href="perfil.html?id=' + Number(autorComent.id) + '">' + nomeComent + '</a>';
      }
      comentariosHtml += '<div class="comment-item">' + autorLabel + ': ' + escaparHtml(c.texto) + '</div>';
    });

    const adesivo = adesivos[indice % 4];

    html +=
      '<article class="public-post" id="post-' + Number(post.id) + '">' +
        '<div class="public-post-header">' +
          '<div>' +
            '<div class="post-byline">por ' + identidadeAutor + '</div>' +
            '<h3>' + escaparHtml(titulo) + '</h3>' +
          '</div>' +
          kawaiiIcon(adesivo, 22) +
        '</div>' +
        '<div class="post-body">' + escaparHtml(conteudo) + '</div>' +
        '<div class="post-meta">' + kawaiiIcon("sparkle", 14) + ' ' + escaparHtml(dataFormatada(post.data_criacao)) + '</div>' +
        '<div class="post-comments">' +
          '<h4>' + kawaiiIcon("letter", 15) + ' Comentários (' + comentariosDoPost.length + ')</h4>' +
          comentariosHtml +
          '<form class="comment-form" onsubmit="enviarComentario(event, ' + Number(post.id) + ')">' +
            '<input class="form-control" type="text" id="coment-' + Number(post.id) + '" maxlength="500" placeholder="Deixe um comentário..." required>' +
            '<button class="soft-button soft-button-sm" type="submit">enviar</button>' +
          '</form>' +
        '</div>' +
      '</article>';
  });

  lista.innerHTML = html;
}

function enviarComentario(evento, postId) {
  evento.preventDefault();
  const campo = document.getElementById("coment-" + postId);
  if (!campo) return;
  const texto = campo.value.trim();
  if (!texto) return;

  const usuarioAtual = obterUsuarioAtual();
  const comentarios = lerLista("comentarios");
  comentarios.push({
    id: proximoId(comentarios),
    texto: texto,
    post_id: Number(postId),
    autor_id: usuarioAtual ? usuarioAtual.id : null,
    autor_nome: usuarioAtual ? usuarioAtual.nome : "Visitante"
  });
  persistir("comentarios", comentarios);
  renderizarPosts();
}

function atualizarTudo() {
  renderizarMeuPerfilSidebar();
  renderizarPerfisComunidade();
  renderizarPosts();
}

iniciarModalPerfil(function (salvo) {
  const inputNome = document.getElementById("nomeVisitante");
  if (inputNome) inputNome.value = salvo.nome;
  atualizarTudo();
});

// Botões que abrem o modal do perfil atual
["btnNavMeuPerfil", "btnEditarMeuPerfil", "btnAbrirPerfilComposer"].forEach(function (id) {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("click", function () {
      abrirModalPerfil();
    });
  }
});

// Botões que criam ou editam o perfil
["btnSidebarCriarPerfil", "btnCriarPerfilComunidade"].forEach(function (id) {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("click", function () {
      const atual = obterUsuarioAtual();
      abrirModalPerfil(atual || "novo");
    });
  }
});

document.getElementById("formPublicacao").addEventListener("submit", function (evento) {
  evento.preventDefault();
  const nome = document.getElementById("nomeVisitante").value.trim();
  const titulo = document.getElementById("tituloPublicacao").value.trim();
  const conteudo = document.getElementById("conteudoPublicacao").value.trim();
  const feedback = document.getElementById("feedbackPublicacao");

  if (!nome || !titulo || !conteudo) {
    feedback.textContent = "Preencha todos os campos para publicar.";
    return;
  }

  const autor = garantirPerfilPorNome(nome);
  if (autor) definirUsuarioAtual(autor.id);

  const posts = lerLista("posts");
  posts.push({
    id: proximoId(posts),
    titulo: titulo,
    conteudo: conteudo,
    autor_nome: autor ? autor.nome : nome,
    autor_id: autor ? autor.id : null,
    data_criacao: new Date().toISOString()
  });
  persistir("posts", posts);

  document.getElementById("tituloPublicacao").value = "";
  document.getElementById("conteudoPublicacao").value = "";
  feedback.textContent = "Sua publicação foi adicionada ao mural!";
  atualizarTudo();
  document.getElementById("feed").scrollIntoView({ behavior: "smooth" });
});

atualizarTudo();
