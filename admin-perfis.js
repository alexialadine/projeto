const LIMITE_ADMIN_KB = 1000 * 1024;
let avatarAdminTemp = "";
let bannerAdminTemp = "";

function lerImagemAdmin(inputId, previewId, aoCarregar) {
  const input = document.getElementById(inputId);
  const preview = document.getElementById(previewId);
  if (!input || !preview) return;

  input.addEventListener("change", function () {
    const arquivo = input.files[0];
    if (!arquivo) {
      preview.innerHTML = "";
      aoCarregar("");
      return;
    }

    const tipos = ["image/png", "image/jpeg", "image/gif", "image/webp"];
    if (!tipos.includes(arquivo.type)) {
      alert("Escolha uma imagem PNG, JPG, GIF ou WEBP.");
      input.value = "";
      preview.innerHTML = "";
      aoCarregar("");
      return;
    }
    if (arquivo.size > LIMITE_ADMIN_KB) {
      alert("A imagem ultrapassa o limite de 1000 KB.");
      input.value = "";
      preview.innerHTML = "";
      aoCarregar("");
      return;
    }

    const leitor = new FileReader();
    leitor.onload = function () {
      preview.innerHTML = '<img src="' + leitor.result + '" alt="Prévia da imagem selecionada">';
      aoCarregar(leitor.result);
    };
    leitor.readAsDataURL(arquivo);
  });
}

lerImagemAdmin("avatarAutor", "previewAvatarAutor", function (url) { avatarAdminTemp = url; });
lerImagemAdmin("bannerAutor", "previewBannerAutor", function (url) { bannerAdminTemp = url; });

function limparCamposVisuaisAutor() {
  avatarAdminTemp = "";
  bannerAdminTemp = "";
  ["bioAutor", "avatarAutor", "bannerAutor", "musicaTituloAutor", "musicaUrlAutor"].forEach(function (id) {
    const campo = document.getElementById(id);
    if (campo) campo.value = "";
  });
  ["previewAvatarAutor", "previewBannerAutor"].forEach(function (id) {
    const campo = document.getElementById(id);
    if (campo) campo.innerHTML = "";
  });
  ["removerAvatarAutor", "removerBannerAutor"].forEach(function (id) {
    const campo = document.getElementById(id);
    if (campo) campo.checked = false;
  });
}

const gravarAutorOriginal = gravarAutor;
gravarAutor = function () {
  const id = document.getElementById("idAutor").value;
  const emailAntesReset = document.getElementById("emailAutor").value;
  const musicaUrl = document.getElementById("musicaUrlAutor").value.trim();
  const musicaTitulo = document.getElementById("musicaTituloAutor").value.trim();

  if (musicaUrl && !musicaUrl.startsWith("http://") && !musicaUrl.startsWith("https://")) {
    alert("Use um link http:// ou https:// para a música.");
    return;
  }

  let autorExistente = null;
  if (id) {
    autorExistente = autores.find(function (a) { return Number(a.id) === Number(id); });
  }

  const removerAvatar = document.getElementById("removerAvatarAutor").checked;
  const removerBanner = document.getElementById("removerBannerAutor").checked;

  const dadosVisuais = {
    bio: document.getElementById("bioAutor").value.trim(),
    mood: (autorExistente && autorExistente.mood) || "Good morning",
    data_cadastro: (autorExistente && autorExistente.data_cadastro) || new Date().toISOString(),
    musicaUrl: musicaUrl,
    musicaTitulo: musicaUrl ? musicaTitulo : "",
    avatar: removerAvatar ? "" : (avatarAdminTemp || (autorExistente && autorExistente.avatar) || ""),
    banner: removerBanner ? "" : (bannerAdminTemp || (autorExistente && autorExistente.banner) || "")
  };

  gravarAutorOriginal();

  const alvo = id
    ? autores.find(function (a) { return Number(a.id) === Number(id); })
    : autores.find(function (a) { return a.email === emailAntesReset; }) || autores[autores.length - 1];

  if (alvo) {
    Object.assign(alvo, dadosVisuais);
  }

  try {
    persistir("autores", autores);
  } catch (erro) {
    alert("A imagem é muito grande para o armazenamento do navegador. Tente uma imagem menor.");
  }

  limparCamposVisuaisAutor();
  listarAutores();
};

const buscarAutorOriginal = buscarAutorProForm;
buscarAutorProForm = function (id) {
  buscarAutorOriginal(id);
  const autor = autores.find(function (a) { return Number(a.id) === Number(id); });
  if (!autor) return;

  avatarAdminTemp = "";
  bannerAdminTemp = "";
  document.getElementById("bioAutor").value = autor.bio || "";
  document.getElementById("musicaTituloAutor").value = autor.musicaTitulo || "";
  document.getElementById("musicaUrlAutor").value = autor.musicaUrl || "";
  document.getElementById("previewAvatarAutor").innerHTML = autor.avatar ? '<img src="' + autor.avatar + '" alt="Foto atual">' : "";
  document.getElementById("previewBannerAutor").innerHTML = autor.banner ? '<img src="' + autor.banner + '" alt="Banner atual">' : "";
  document.getElementById("removerAvatarAutor").checked = false;
  document.getElementById("removerBannerAutor").checked = false;
};

const limparAutorOriginal = limparAutor;
limparAutor = function () {
  limparAutorOriginal();
  limparCamposVisuaisAutor();
};
