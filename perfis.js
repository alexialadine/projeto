// Funções compartilhadas do Little Diary usando localStorage e JSON (padrão da disciplina).

const LIMITE_IMAGEM_BYTES = 1000 * 1024; // 1000 KB

const AVATAR_PADRAO =
  "data:image/svg+xml;utf8," +
  "<svg xmlns='http://www.w3.org/2000/svg' width='180' height='180' viewBox='0 0 180 180'>" +
  "<rect width='180' height='180' rx='90' fill='%23ffe7f1'/>" +
  "<circle cx='56' cy='54' r='18' fill='%23fffafd' stroke='%23b98a9c' stroke-width='4'/>" +
  "<circle cx='124' cy='54' r='18' fill='%23fffafd' stroke='%23b98a9c' stroke-width='4'/>" +
  "<ellipse cx='90' cy='96' rx='46' ry='38' fill='%23fffafd' stroke='%23b98a9c' stroke-width='4'/>" +
  "<circle cx='72' cy='92' r='4.5' fill='%237a5665'/>" +
  "<circle cx='108' cy='92' r='4.5' fill='%237a5665'/>" +
  "<ellipse cx='64' cy='102' rx='7' ry='4' fill='%23ffc4d6'/>" +
  "<ellipse cx='116' cy='102' rx='7' ry='4' fill='%23ffc4d6'/>" +
  "<path d='M84 102 Q90 108 96 102' fill='none' stroke='%237a5665' stroke-width='3.5' stroke-linecap='round'/>" +
  "</svg>";

// ─── Funções de LocalStorage (igual ao caderno didático) ──────────────────────
function persistir(chave, valor) {
  localStorage.setItem(chave, JSON.stringify(valor));
}

function recuperarRegistros(chave) {
  const dados = localStorage.getItem(chave);
  if (dados) {
    return JSON.parse(dados);
  } else {
    return null;
  }
}

function lerLista(chave) {
  const dados = recuperarRegistros(chave);
  if (dados) {
    return dados;
  }
  return [];
}

function proximoId(lista) {
  let maior = 0;
  for (let i = 0; i < lista.length; i++) {
    const idAtual = Number(lista[i].id) || 0;
    if (idAtual > maior) {
      maior = idAtual;
    }
  }
  return maior + 1;
}

function escaparHtml(texto) {
  if (texto === null || texto === undefined) return "";
  return String(texto)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

//icones
//se eu deletar essa função, meu codigo explode
function kawaiiIcon(nome, tamanho) {
  const s = tamanho || 16;
  if (nome === "heart") {
    return '<svg class="kawaii-ico" width="' + s + '" height="' + s + '" viewBox="0 0 24 24"><path d="M12 20.4s-7.5-4.7-9.2-9C1.5 8 3.6 4.5 7 4.5c2 0 3.7 1.1 5 2.7 1.3-1.6 3-2.7 5-2.7 3.4 0 5.5 3.5 4.2 6.9-1.7 4.3-9.2 9-9.2 9z" fill="#f7b7cd" stroke="#b36c87" stroke-width="1.8"/></svg>';
  }
  if (nome === "star") {
    return '<svg class="kawaii-ico" width="' + s + '" height="' + s + '" viewBox="0 0 24 24"><path d="M12 2.5l2.5 5.8 6.2.6-4.7 4.1 1.4 6.1L12 15.9 6.6 19.1 8 13 3.3 8.9l6.2-.6z" fill="#ffeb99" stroke="#be9452" stroke-width="1.7"/></svg>';
  }
  if (nome === "music") {
    return '<svg class="kawaii-ico" width="' + s + '" height="' + s + '" viewBox="0 0 24 24"><path d="M9 17V6l10-2v11" fill="none" stroke="#8468ad" stroke-width="2.1" stroke-linecap="round"/><circle cx="6.8" cy="17.5" r="3.2" fill="#e5d6ff" stroke="#8468ad" stroke-width="1.8"/><circle cx="16.8" cy="15.5" r="3.2" fill="#cbe9ff" stroke="#8468ad" stroke-width="1.8"/></svg>';
  }
  if (nome === "butterfly") {
    return '<svg class="kawaii-ico" width="' + s + '" height="' + s + '" viewBox="0 0 24 24"><path d="M11.5 11.5C9 6.5 3.5 5 3.5 9.5c0 2.5 3 3.5 6 3.5-2.5.8-4.5 2.5-3.5 4.8 1 2.2 4.5 1 5.5-2.8" fill="#d9f0ff" stroke="#7ca2bf" stroke-width="1.6"/><path d="M12.5 11.5C15 6.5 20.5 5 20.5 9.5c0 2.5-3 3.5-6 3.5 2.5.8 4.5 2.5 3.5 4.8-1 2.2-4.5 1-5.5-2.8" fill="#eadcff" stroke="#9681ba" stroke-width="1.6"/></svg>';
  }
  if (nome === "strawberry") {
    return '<svg class="kawaii-ico" width="' + s + '" height="' + s + '" viewBox="0 0 24 24"><path d="M12 20.5c-4.5-2-7-6.2-6.5-10.2.4-2.8 3-4.3 6.5-4.3s6.1 1.5 6.5 4.3c.5 4-2 8.2-6.5 10.2z" fill="#ffb8c9" stroke="#b3657b" stroke-width="1.7"/><path d="M8 6.5c1.5-2 6.5-2 8 0-1.6 1.5-6.4 1.5-8 0z" fill="#bfe7b4" stroke="#6d9362" stroke-width="1.5"/></svg>';
  }
  if (nome === "letter") {
    return '<svg class="kawaii-ico" width="' + s + '" height="' + s + '" viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="3" fill="#fff6dc" stroke="#be9465" stroke-width="1.7"/><path d="M4 7.5l8 5.5 8-5.5" fill="none" stroke="#be9465" stroke-width="1.7"/></svg>';
  }
  if (nome === "sparkle") {
    return '<svg class="kawaii-ico" width="' + s + '" height="' + s + '" viewBox="0 0 24 24"><path d="M12 2l2 6.8L21 11l-7 2.2L12 20l-2-6.8L3 11l7-2.2z" fill="#fff1b3" stroke="#cca258" stroke-width="1.5"/></svg>';
  }
  return '<svg class="kawaii-ico" width="' + s + '" height="' + s + '" viewBox="0 0 24 24"><circle cx="12" cy="5.5" r="3.4" fill="#ffd9e8" stroke="#bd7d97" stroke-width="1.5"/><circle cx="18" cy="9.8" r="3.4" fill="#ffeec2" stroke="#bd7d97" stroke-width="1.5"/><circle cx="15.8" cy="16.8" r="3.4" fill="#d9f2d0" stroke="#bd7d97" stroke-width="1.5"/><circle cx="8.2" cy="16.8" r="3.4" fill="#d9efff" stroke="#bd7d97" stroke-width="1.5"/><circle cx="6" cy="9.8" r="3.4" fill="#eadcff" stroke="#bd7d97" stroke-width="1.5"/><circle cx="12" cy="12" r="3.6" fill="#fff1a8" stroke="#bd7d97" stroke-width="1.5"/></svg>';
}

// Dados iniciais 
function garantirDadosIniciais() {
  if (localStorage.getItem("autores") === null) {
    persistir("autores", [{
      id: 1,
      nome: "Alexia Ladine",
      email: "alexialadineferreirasilveira@email.com",
      bio: "Criadora do Little Diary! Amo estética pastel, chazinho da tarde, músicas calmas e diários ilustrados.",
      mood: "Good morning",
      musicaTitulo: "Lo-fi Pastel Afternoon",
      musicaUrl: "",
      avatar: "",
      banner: "",
      data_cadastro: new Date().toISOString()
    }]);
  }
  if (localStorage.getItem("posts") === null) {
    persistir("posts", [{
      id: 1,
      titulo: "Bem-vindos ao Little Diary!",
      conteudo: "Esse é o nosso cantinho social em cores pastel! Crie seu perfil com foto redondinha, banner, música favorita e compartilhe suas histórias no mural.",
      autor_id: 1,
      autor_nome: "Alexia Ladine",
      data_criacao: new Date().toISOString()
    }]);
  }
  if (localStorage.getItem("comentarios") === null) {
    persistir("comentarios", [{
      id: 1,
      texto: "Que cantinho mais lindo e aconchegante!",
      post_id: 1,
      autor_id: 1,
      autor_nome: "Alexia Ladine"
    }]);
  }
}

// ─── Usuário atual ────────────────────────────────────────────────────────────
function obterUsuarioAtual() {
  const autores = lerLista("autores");
  const idSalvo = Number(localStorage.getItem("littleDiaryUsuarioAtualId"));
  if (!idSalvo) return null;
  return autores.find(a => Number(a.id) === idSalvo) || null;
}

function definirUsuarioAtual(id) {
  if (id) {
    localStorage.setItem("littleDiaryUsuarioAtualId", String(id));
  } else {
    localStorage.removeItem("littleDiaryUsuarioAtualId");
  }
}

// ─── Helpers de autor e post ──────────────────────────────────────────────────
function autorDoPost(post, autores) {
  const porId = autores.find(a => Number(a.id) === Number(post.autor_id));
  if (porId) return porId;

  if (post.autor_nome) {
    const nomeBusca = post.autor_nome.trim().toLowerCase();
    return autores.find(a => String(a.nome).trim().toLowerCase() === nomeBusca) || null;
  }
  return null;
}

function nomeDoAutor(post, autores) {
  const autor = autorDoPost(post, autores);
  if (post.autor_nome) return post.autor_nome;
  if (autor) return autor.nome;
  return "Visitante";
}

function avatarSrc(autor) {
  if (autor && autor.avatar) {
    return autor.avatar;
  }
  return AVATAR_PADRAO;
}

function dataFormatada(valor) {
  if (!valor) return "publicado recentemente";
  const data = new Date(valor);
  if (isNaN(data.getTime())) return "publicado recentemente";
  return data.toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" });
}

function garantirPerfilPorNome(nome) {
  const nomeLimpo = String(nome || "").trim();
  if (!nomeLimpo) return null;

  const autores = lerLista("autores");
  const existente = autores.find(
    a => String(a.nome).trim().toLowerCase() === nomeLimpo.toLowerCase()
  );
  if (existente) return existente;

  const novoAutor = {
    id: proximoId(autores),
    nome: nomeLimpo,
    email: "",
    bio: "Novo(a) por aqui no Little Diary!",
    mood: "Good morning",
    musicaTitulo: "",
    musicaUrl: "",
    avatar: "",
    banner: "",
    data_cadastro: new Date().toISOString()
  };
  autores.push(novoAutor);
  persistir("autores", autores);
  return novoAutor;
}

// Leitura de imagem com FileReader
function lerArquivoImagem(arquivo, aoCarregar, aoErro) {
  if (!arquivo) return;
  const tiposPermitidos = ["image/png", "image/jpeg", "image/gif", "image/webp"];
  if (!tiposPermitidos.includes(arquivo.type)) {
    aoErro("Escolha uma imagem PNG, JPG ou WEBP.");
    return;
  }
  if (arquivo.size > LIMITE_IMAGEM_BYTES) {
    aoErro("A imagem ultrapassa o limite de 1000 KB.");
    return;
  }
  const leitor = new FileReader();
  leitor.onload = function () {
    aoCarregar(leitor.result);
  };
  leitor.onerror = function () {
    aoErro("Não foi possível ler esse arquivo.");
  };
  leitor.readAsDataURL(arquivo);
}

// player de música do perfil 
function renderizarPlayerMusicaHtml(autor) {
  if (!autor || !autor.musicaUrl) return "";

  const url = String(autor.musicaUrl).trim();
  if (!url.startsWith("http://") && !url.startsWith("https://")) return "";

  const titulo = escaparHtml(autor.musicaTitulo || "Minha música favorita");
  let corpo = "";
  let provedor = "Link musical";

  if (url.includes("open.spotify.com/")) {
    provedor = "Spotify";
    const partes = url.split("open.spotify.com/")[1].split("?")[0].split("/");
    // ignora prefixo intl-pt se existir
    const idx = partes[0].startsWith("intl-") ? 1 : 0;
    const tipo = partes[idx];
    const idMusica = partes[idx + 1];
    if (tipo && idMusica) {
      const embedUrl = "https://open.spotify.com/embed/" + tipo + "/" + idMusica;
      corpo = '<iframe class="music-embed-frame" src="' + escaparHtml(embedUrl) + '" height="152" title="' + titulo + '" loading="lazy"></iframe>';
    }
  } else if (url.includes("youtube.com/watch?v=") || url.includes("youtu.be/")) {
    provedor = "YouTube";
    let videoId = "";
    if (url.includes("youtu.be/")) {
      videoId = url.split("youtu.be/")[1].split("?")[0].split("/")[0];
    } else {
      videoId = url.split("v=")[1].split("&")[0];
    }
    if (videoId) {
      const embedUrl = "https://www.youtube.com/embed/" + videoId;
      corpo = '<iframe class="music-embed-frame" src="' + escaparHtml(embedUrl) + '" height="185" title="' + titulo + '" allowfullscreen loading="lazy"></iframe>';
    }
  } else if (url.includes("soundcloud.com/")) {
    provedor = "SoundCloud";
    const embedUrl = "https://w.soundcloud.com/player/?url=" + encodeURIComponent(url) + "&color=%23d884a7&auto_play=false";
    corpo = '<iframe class="music-embed-frame" src="' + escaparHtml(embedUrl) + '" height="136" title="' + titulo + '" loading="lazy"></iframe>';
  } else if (url.endsWith(".mp3") || url.endsWith(".ogg") || url.endsWith(".wav")) {
    provedor = "Áudio direto";
    corpo = '<audio class="music-audio-player" controls src="' + escaparHtml(url) + '"></audio>';
  }

  if (!corpo) {
    corpo = '<a class="soft-button soft-button-sm soft-button-mint w-100" href="' + escaparHtml(url) + '" target="_blank">' + kawaiiIcon("music", 15) + ' ouvir música</a>';
  }

  return (
    '<section class="cute-card music-widget-card">' +
      '<div class="music-widget-head">' +
        '<div class="music-disc-badge">' + kawaiiIcon("music", 18) + '</div>' +
        '<div style="min-width:0;">' +
          '<p class="music-widget-title">' + titulo + '</p>' +
          '<span class="music-widget-sub">' + provedor + '</span>' +
        '</div>' +
      '</div>' +
      corpo +
    '</section>'
  );
}

// ─── Modal de Perfil (usando Modal padrão do Bootstrap 5 no HTML) ──────────────
let avatarTempModal = null;
let bannerTempModal = null;
let avatarAtualModal = "";
let bannerAtualModal = "";
let callbackAoSalvarPerfil = null;

function atualizarPreviaModal() {
  const inputNome = document.getElementById("modalNome");
  const inputMood = document.getElementById("modalMood");
  const checkRemAvatar = document.getElementById("modalRemoverAvatar");
  const checkRemBanner = document.getElementById("modalRemoverBanner");
  const previewNome = document.getElementById("modalNomePreview");
  const previewMood = document.getElementById("modalMoodPreview");
  const previewAvatar = document.getElementById("modalAvatarPreview");
  const previewBanner = document.getElementById("modalBannerPreview");

  if (!inputNome || !previewAvatar || !previewBanner) return;

  previewNome.textContent = inputNome.value.trim() || "Seu nome";
  previewMood.textContent = inputMood.value.trim() || "Good morning";

  if (checkRemAvatar.checked) {
    previewAvatar.src = AVATAR_PADRAO;
  } else {
    previewAvatar.src = avatarTempModal || avatarAtualModal || AVATAR_PADRAO;
  }

  const bannerEfetivo = checkRemBanner.checked ? "" : (bannerTempModal || bannerAtualModal || "");
  if (bannerEfetivo) {
    previewBanner.style.backgroundImage = 'url("' + bannerEfetivo + '")';
    previewBanner.classList.add("has-cover");
  } else {
    previewBanner.style.backgroundImage = "";
    previewBanner.classList.remove("has-cover");
  }
}

function preencherModalPerfil(autor) {
  avatarTempModal = null;
  bannerTempModal = null;
  avatarAtualModal = autor && autor.avatar ? autor.avatar : "";
  bannerAtualModal = autor && autor.banner ? autor.banner : "";

  document.getElementById("modalAvatar").value = "";
  document.getElementById("modalBanner").value = "";
  document.getElementById("modalRemoverAvatar").checked = false;
  document.getElementById("modalRemoverBanner").checked = false;
  document.getElementById("perfilModalFeedback").textContent = "";

  if (autor) {
    document.getElementById("modalPerfilId").value = autor.id;
    document.getElementById("modalNome").value = autor.nome || "";
    document.getElementById("modalMood").value = autor.mood || "Good morning";
    document.getElementById("modalBio").value = autor.bio || "";
    document.getElementById("modalMusicaTitulo").value = autor.musicaTitulo || "";
    document.getElementById("modalMusicaUrl").value = autor.musicaUrl || "";
  } else {
    document.getElementById("modalPerfilId").value = "";
    document.getElementById("modalNome").value = "";
    document.getElementById("modalMood").value = "Good morning";
    document.getElementById("modalBio").value = "";
    document.getElementById("modalMusicaTitulo").value = "";
    document.getElementById("modalMusicaUrl").value = "";
  }

  atualizarPreviaModal();
}

function abrirModalPerfil(autorAlvo) {
  const autores = lerLista("autores");
  let selecionado = null;

  if (typeof autorAlvo === "number") {
    selecionado = autores.find(a => Number(a.id) === autorAlvo) || null;
  } else if (autorAlvo === "novo") {
    selecionado = null;
  } else if (autorAlvo) {
    selecionado = autorAlvo;
  } else {
    selecionado = obterUsuarioAtual();
  }

  preencherModalPerfil(selecionado);
  const modalEl = document.getElementById("modalPerfil");
  const modalBootstrap = bootstrap.Modal.getOrCreateInstance(modalEl);
  modalBootstrap.show();
}

function iniciarModalPerfil(aoSalvar) {
  callbackAoSalvarPerfil = aoSalvar;
  const form = document.getElementById("formPerfilModal");
  if (!form) return;

  document.getElementById("modalNome").addEventListener("input", atualizarPreviaModal);
  document.getElementById("modalMood").addEventListener("input", atualizarPreviaModal);
  document.getElementById("modalRemoverAvatar").addEventListener("change", atualizarPreviaModal);
  document.getElementById("modalRemoverBanner").addEventListener("change", atualizarPreviaModal);

  document.getElementById("modalAvatar").addEventListener("change", function () {
    const arq = this.files[0];
    if (!arq) { avatarTempModal = null; atualizarPreviaModal(); return; }
    lerArquivoImagem(arq,
      function (dataUrl) {
        avatarTempModal = dataUrl;
        document.getElementById("modalRemoverAvatar").checked = false;
        document.getElementById("perfilModalFeedback").textContent = "";
        atualizarPreviaModal();
      },
      function (msgErro) {
        document.getElementById("modalAvatar").value = "";
        avatarTempModal = null;
        document.getElementById("perfilModalFeedback").textContent = msgErro;
      }
    );
  });

  document.getElementById("modalBanner").addEventListener("change", function () {
    const arq = this.files[0];
    if (!arq) { bannerTempModal = null; atualizarPreviaModal(); return; }
    lerArquivoImagem(arq,
      function (dataUrl) {
        bannerTempModal = dataUrl;
        document.getElementById("modalRemoverBanner").checked = false;
        document.getElementById("perfilModalFeedback").textContent = "";
        atualizarPreviaModal();
      },
      function (msgErro) {
        document.getElementById("modalBanner").value = "";
        bannerTempModal = null;
        document.getElementById("perfilModalFeedback").textContent = msgErro;
      }
    );
  });

  const btnLimpo = document.getElementById("btnNovoPerfilLimpo");
  if (btnLimpo) {
    btnLimpo.addEventListener("click", function () {
      preencherModalPerfil(null);
      document.getElementById("modalNome").focus();
    });
  }

  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const feedback = document.getElementById("perfilModalFeedback");
    const nome = document.getElementById("modalNome").value.trim();
    const mood = document.getElementById("modalMood").value.trim() || "Good morning";
    const bio = document.getElementById("modalBio").value.trim();
    const musicaTitulo = document.getElementById("modalMusicaTitulo").value.trim();
    const musicaUrl = document.getElementById("modalMusicaUrl").value.trim();
    const removerAvatar = document.getElementById("modalRemoverAvatar").checked;
    const removerBanner = document.getElementById("modalRemoverBanner").checked;
    const idTexto = document.getElementById("modalPerfilId").value;

    if (!nome) {
      feedback.textContent = "Digite um nome para o perfil.";
      return;
    }

    if (musicaUrl && !musicaUrl.startsWith("http://") && !musicaUrl.startsWith("https://")) {
      feedback.textContent = "O link da música deve começar com http:// ou https://.";
      return;
    }

    const autores = lerLista("autores");
    let autor = null;

    if (idTexto) {
      autor = autores.find(a => Number(a.id) === Number(idTexto)) || null;
    }

    if (!autor) {
      autor = {
        id: proximoId(autores),
        nome: nome,
        email: "",
        bio: bio || "Novo(a) por aqui no Little Diary!",
        mood: mood,
        musicaTitulo: musicaUrl ? musicaTitulo : "",
        musicaUrl: musicaUrl,
        avatar: removerAvatar ? "" : (avatarTempModal || ""),
        banner: removerBanner ? "" : (bannerTempModal || ""),
        data_cadastro: new Date().toISOString()
      };
      autores.push(autor);
    } else {
      autor.nome = nome;
      autor.mood = mood;
      autor.bio = bio;
      autor.musicaUrl = musicaUrl;
      autor.musicaTitulo = musicaUrl ? musicaTitulo : "";
      if (removerAvatar) autor.avatar = "";
      else if (avatarTempModal) autor.avatar = avatarTempModal;
      if (removerBanner) autor.banner = "";
      else if (bannerTempModal) autor.banner = bannerTempModal;
    }

    try {
      persistir("autores", autores);
    } catch (erro) {
      feedback.textContent = "A imagem é muito grande para o armazenamento do navegador. Tente uma imagem menor.";
      return;
    }

    definirUsuarioAtual(autor.id);

    const modalEl = document.getElementById("modalPerfil");
    const modalBootstrap = bootstrap.Modal.getOrCreateInstance(modalEl);
    modalBootstrap.hide();

    if (typeof callbackAoSalvarPerfil === "function") {
      callbackAoSalvarPerfil(autor);
    }
  });
}
