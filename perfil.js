garantirDadosIniciais();

const parametros = new URLSearchParams(location.search);
let autorId = Number(parametros.get("id"));

function dataPerfil(valor) {
  if (!valor) return "Membro do Little Diary";
  const data = new Date(valor);
  if (isNaN(data.getTime())) return "Membro do Little Diary";
  return "Desde " + data.toLocaleDateString("pt-BR", { month: "short", year: "numeric" });
}

function renderizarPaginaPerfil() {
  const autores = lerLista("autores");
  const autorPerfil = autores.find(function (a) {
    return Number(a.id) === autorId;
  });
  const areaVazia = document.getElementById("perfilNaoEncontrado");
  const areaPerfil = document.getElementById("perfilConteudo");

  if (!autorPerfil) {
    areaVazia.hidden = false;
    areaPerfil.hidden = true;
    return;
  }

  areaVazia.hidden = true;
  areaPerfil.hidden = false;
  document.title = autorPerfil.nome + " - Little Diary";

  document.getElementById("profileName").textContent = autorPerfil.nome;
  document.getElementById("profileNameShort").textContent = autorPerfil.nome;
  document.getElementById("profileMood").innerHTML = kawaiiIcon("star", 14) + " " + escaparHtml(autorPerfil.mood || "Good morning");
  document.getElementById("profileBio").textContent = autorPerfil.bio || "Ainda não escreveu uma biografia.";
  document.getElementById("profileJoined").textContent = dataPerfil(autorPerfil.data_cadastro);
  document.getElementById("profileAvatar").src = avatarSrc(autorPerfil);

  const capa = document.getElementById("profileCover");
  if (autorPerfil.banner) {
    capa.style.backgroundImage = 'url("' + autorPerfil.banner + '")';
    capa.classList.add("has-cover");
  } else {
    capa.style.backgroundImage = "";
    capa.classList.remove("has-cover");
  }

  document.getElementById("profileMusicArea").innerHTML = renderizarPlayerMusicaHtml(autorPerfil);

  const posts = lerLista("posts")
    .filter(function (p) { return Number(p.autor_id) === autorId; })
    .sort(function (a, b) { return Number(b.id) - Number(a.id); });

  const comentarios = lerLista("comentarios");
  let totalComentarios = 0;
  posts.forEach(function (post) {
    const qtd = comentarios.filter(function (c) {
      return Number(c.post_id) === Number(post.id);
    }).length;
    totalComentarios += qtd;
  });

  document.getElementById("profilePostsCount").textContent = posts.length === 1 ? "1 post" : posts.length + " posts";
  document.getElementById("profileCommentsCount").textContent = totalComentarios === 1 ? "1 comentário" : totalComentarios + " comentários";

  const mural = document.getElementById("profilePosts");
  if (posts.length === 0) {
    mural.innerHTML =
      '<div class="empty-state">' +
        kawaiiIcon("flower", 34) +
        '<h3>Este perfil ainda não publicou nada.</h3>' +
        '<p>Quando houver novidades, elas aparecerão aqui!</p>' +
      '</div>';
  } else {
    const adesivos = ["flower", "butterfly", "strawberry", "star"];
    let htmlPosts = "";

    posts.forEach(function (post, indice) {
      const comments = comentarios.filter(function (c) {
        return Number(c.post_id) === Number(post.id);
      });

      let commentsHtml = "";
      comments.forEach(function (c) {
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
        commentsHtml += '<div class="comment-item">' + autorLabel + ': ' + escaparHtml(c.texto) + '</div>';
      });

      const adesivo = adesivos[indice % 4];
      htmlPosts +=
        '<article class="public-post">' +
          '<div class="public-post-header">' +
            '<div>' +
              '<div class="post-byline">por <strong>' + escaparHtml(autorPerfil.nome) + '</strong></div>' +
              '<h3>' + escaparHtml(post.titulo || "Sem título") + '</h3>' +
            '</div>' +
            kawaiiIcon(adesivo, 20) +
          '</div>' +
          '<div class="post-body">' + escaparHtml(post.conteudo || post.texto || "") + '</div>' +
          '<div class="post-meta">' + kawaiiIcon("sparkle", 14) + ' ' + escaparHtml(dataFormatada(post.data_criacao)) + '</div>' +
          '<div class="post-comments">' +
            '<h4>' + kawaiiIcon("letter", 15) + ' Comentários (' + comments.length + ')</h4>' +
            commentsHtml +
            '<form class="comment-form" onsubmit="enviarComentarioPerfil(event, ' + Number(post.id) + ')">' +
              '<input class="form-control" type="text" id="coment-perfil-' + Number(post.id) + '" maxlength="500" placeholder="Deixe um recadinho..." required>' +
              '<button class="soft-button soft-button-sm" type="submit">enviar</button>' +
            '</form>' +
          '</div>' +
        '</article>';
    });

    mural.innerHTML = htmlPosts;
  }

  const outros = autores.filter(function (a) {
    return Number(a.id) !== autorId;
  });
  const outrosLista = document.getElementById("outrosPerfisLista");
  if (outros.length === 0) {
    outrosLista.innerHTML = '<p class="small-muted mb-0">Ainda não há outros perfis cadastrados.</p>';
  } else {
    let htmlOutros = "";
    outros.forEach(function (outro) {
      htmlOutros +=
        '<a class="other-profile-item" href="perfil.html?id=' + Number(outro.id) + '">' +
          '<div class="kawaii-ring-avatar" style="width: 44px; height: 44px; padding: 4px; flex-shrink: 0;">' +
            '<img src="' + escaparHtml(avatarSrc(outro)) + '" alt="Foto de ' + escaparHtml(outro.nome) + '">' +
          '</div>' +
          '<div style="min-width: 0;">' +
            '<strong>' + escaparHtml(outro.nome) + '</strong>' +
            '<span>' + escaparHtml(outro.mood || "membro") + '</span>' +
          '</div>' +
        '</a>';
    });
    outrosLista.innerHTML = htmlOutros;
  }
}

function enviarComentarioPerfil(evento, postId) {
  evento.preventDefault();
  const campo = document.getElementById("coment-perfil-" + postId);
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
  renderizarPaginaPerfil();
}

iniciarModalPerfil(function (salvo) {
  if (Number(salvo.id) !== autorId) {
    location.href = "perfil.html?id=" + Number(salvo.id);
    return;
  }
  renderizarPaginaPerfil();
});

["btnNavEditarPerfil", "btnEditarPerfilPagina", "btnSidebarEditarPerfil"].forEach(function (id) {
  const el = document.getElementById(id);
  if (el) {
    el.addEventListener("click", function () {
      abrirModalPerfil(autorId);
    });
  }
});

const btnUsarPerfil = document.getElementById("btnSidebarUsarPerfil");
if (btnUsarPerfil) {
  btnUsarPerfil.addEventListener("click", function () {
    definirUsuarioAtual(autorId);
    location.href = "index.html#publicar";
  });
}

renderizarPaginaPerfil();
