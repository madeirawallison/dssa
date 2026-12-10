(function () {
  "use strict";
  var C = window.SITE_CONFIG;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var byId = function (list, id) { for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i]; return null; };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var brl = function (v) { return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); };
  var img = function (src, w) {
    if (!src) return "";
    if (src.indexOf("u:") === 0) return "https://images.unsplash.com/photo-" + src.slice(2) + "?auto=format&fit=crop&w=" + (w || 700) + "&q=75";
    if (/^https?:/.test(src)) return src;
    return "img/produtos/" + src;
  };
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem("dssa_" + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem("dssa_" + k, JSON.stringify(v)); } catch (e) {} }
  };
  var waLink = function (msg) { return "https://wa.me/" + (C.whatsapp || "") + "?text=" + encodeURIComponent(msg); };
  var track = function (ev, data) { if (window.fbq) window.fbq("track", ev, data || {}); };
  var setOn = function (b, on) { b.classList.toggle("is-on", !!on); b.setAttribute("aria-pressed", !!on); };

  // ---------- ícones das categorias ----------
  var ICONES = {
    sutia: '<path d="M3 9c3-1 5 1 5.5 4.5S12 15 12 11c0 4 3 6 3.5 2.5S18 8 21 9"/><path d="M8 9V4M16 9V4"/>',
    calcinha: '<path d="M3 7h18l-1.2 3.2C17 11.5 15 14.5 14 19h-4c-1-4.5-3-7.5-5.8-8.8z"/>',
    conjunto: '<path d="M4 5c2.5-.8 4 .8 4.4 3.3S11 9.5 12 7c1 2.5 3.2 4 3.6 1.3S17.5 4.2 20 5"/><path d="M5 13h14l-1 2.4c-2 .8-3.4 3-4 5.6h-4c-.6-2.6-2-4.8-4-5.6z"/>',
    body: '<path d="M8 3v5c-2 2.5-2 6 0 8l2.5 5h3L16 16c2-2 2-5.5 0-8V3"/><path d="M8 8c2 2 6 2 8 0"/>',
    camisola: '<path d="M9 3v5L5.5 21h13L15 8V3"/><path d="M9 8c1.5 1.5 4.5 1.5 6 0"/>',
    modelador: '<path d="M7 3h10l-1.2 9 1.2 9H7l1.2-9z"/><path d="M8.2 8h7.6M8.2 16h7.6"/>'
  };

  // ---------- estado ----------
  var precoMax = Math.ceil(Math.max.apply(null, C.produtos.map(function (p) { return p.preco; })) / 10) * 10;
  var F = { cat: null, estilos: [], tams: [], cores: [], preco: precoMax, busca: "", sort: "destaque" };
  var bag = store.get("bag", []);
  var favs = store.get("favs", []);
  bag = bag.filter(function (l) { return byId(C.produtos, l.id); });
  favs = favs.filter(function (id) { return byId(C.produtos, id); });

  // ---------- links fixos ----------
  $$(".js-wa").forEach(function (a) { a.href = waLink(C.mensagemPadrao); a.target = "_blank"; a.rel = "noopener"; });
  $$(".js-ig").forEach(function (a) { a.href = "https://instagram.com/" + C.instagram; a.target = "_blank"; a.rel = "noopener"; });
  $("#ano").textContent = new Date().getFullYear();
  $("#hero-a").src = img("u:1609522522191-287ae3d75c51", 900);
  $(".cta").style.backgroundImage = "url(" + img("u:1572109754335-3807540beef2", 1800) + ")";
  if (C.freteGratisAcima) $$("#tb-frete,.tb-frete").forEach(function (s) { s.textContent = "Frete grátis acima de " + brl(C.freteGratisAcima).replace(",00", ""); });
  else $$("#tb-frete,.tb-frete").forEach(function (s) { s.remove(); });

  // ---------- estilos (moods) ----------
  $("#moods").innerHTML = C.estilos.map(function (e, i) {
    return '<article class="mood" data-estilo="' + e.id + '"><img src="' + img(e.foto, 600) + '" alt="" loading="lazy" width="600" height="860">' +
      '<div class="mood__body"><span class="mood__n" aria-hidden="true">0' + (i + 1) + '</span>' +
      '<h3><button type="button" class="mood__link" data-estilo="' + e.id + '" aria-pressed="false"><span class="sr-only">Ver peças </span>' + esc(e.nome) + '</button></h3>' +
      '<p>' + esc(e.texto) + '</p><span class="mood__go" aria-hidden="true">Ver peças</span></div></article>';
  }).join("");
  $$(".mood__link").forEach(function (b) {
    b.addEventListener("click", function () {
      F.cat = null; F.tams = []; F.cores = []; F.preco = precoMax; F.busca = "";
      $("#f-preco").value = precoMax; $("#search-input").value = "";
      F.estilos = [b.dataset.estilo]; render(); goCatalog();
    });
  });

  // ---------- categorias ----------
  $("#cats").innerHTML = C.categorias.map(function (c) {
    return '<button type="button" class="cat" data-cat="' + c.id + '" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">' + (ICONES[c.icone] || "") + '</svg>' + esc(c.nome) + '</button>';
  }).join("");
  $$("[data-cat]").forEach(function (el) {
    el.addEventListener("click", function (ev) {
      ev.preventDefault();
      F.cat = F.cat === el.dataset.cat && el.classList.contains("cat") ? null : el.dataset.cat;
      setMenu(false);
      render(); goCatalog();
    });
  });
  function goCatalog() {
    var calmo = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    $("#colecao").scrollIntoView({ behavior: calmo ? "auto" : "smooth" });
  }

  // ---------- filtros ----------
  function buildFilters() {
    $("#f-cat").innerHTML = C.categorias.map(function (c) { return '<button type="button" class="chip" data-f="cat" data-v="' + c.id + '" aria-pressed="false">' + esc(c.nome) + '</button>'; }).join("");
    $("#f-estilo").innerHTML = C.estilos.map(function (e) { return '<button type="button" class="chip" data-f="estilos" data-v="' + e.id + '" aria-pressed="false">' + esc(e.nome) + '</button>'; }).join("");
    $("#f-tam").innerHTML = C.tamanhos.map(function (t) { return '<button type="button" class="size" data-f="tams" data-v="' + t + '" aria-pressed="false" aria-label="Tamanho ' + t + '">' + t + '</button>'; }).join("");
    $("#f-cor").innerHTML = C.cores.map(function (c) { return '<button type="button" class="sw" data-f="cores" data-v="' + c.id + '" style="background:' + c.hex + '" title="' + esc(c.nome) + '" aria-label="' + esc(c.nome) + '" aria-pressed="false"></button>'; }).join("");
    var r = $("#f-preco"); r.max = precoMax; r.value = precoMax;
    r.addEventListener("input", function () { F.preco = +r.value; render(); });
    $$("#filters [data-f]").forEach(function (b) {
      b.addEventListener("click", function () { toggle(b.dataset.f, b.dataset.v); });
    });
    $("#btn-clear").addEventListener("click", function () { clearFilters(); });
  }
  function toggle(f, v) {
    if (f === "cat") F.cat = F.cat === v ? null : v;
    else { var i = F[f].indexOf(v); if (i >= 0) F[f].splice(i, 1); else F[f].push(v); }
    render();
  }
  function clearFilters() {
    F.cat = null; F.estilos = []; F.tams = []; F.cores = []; F.preco = precoMax; F.busca = "";
    $("#f-preco").value = precoMax; $("#search-input").value = "";
    render();
  }
  $("#sort").addEventListener("change", function (e) { F.sort = e.target.value; render(); });

  var norm = function (s) { return s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase(); };
  function filtered() {
    var q = norm(F.busca.trim());
    var list = C.produtos.filter(function (p) {
      if (F.cat && p.categoria !== F.cat) return false;
      if (F.estilos.length && !F.estilos.some(function (e) { return p.estilos.indexOf(e) >= 0; })) return false;
      if (F.tams.length && !F.tams.some(function (t) { return p.tamanhos.indexOf(t) >= 0; })) return false;
      if (F.cores.length && !F.cores.some(function (c) { return p.cores.indexOf(c) >= 0; })) return false;
      if (p.preco > F.preco) return false;
      if (q) {
        var hay = norm([p.nome, p.descricao, (byId(C.categorias, p.categoria) || {}).nome, p.estilos.join(" "),
          p.cores.map(function (c) { return (byId(C.cores, c) || {}).nome; }).join(" "), (p.detalhes || []).join(" ")].join(" "));
        if (!q.split(/\s+/).every(function (w) { return hay.indexOf(w) >= 0; })) return false;
      }
      return true;
    });
    var s = { destaque: function (a, b) { return (a.destaque || 99) - (b.destaque || 99); }, menor: function (a, b) { return a.preco - b.preco; },
      maior: function (a, b) { return b.preco - a.preco; }, nome: function (a, b) { return a.nome.localeCompare(b.nome); } }[F.sort];
    return list.sort(s);
  }

  function priceHtml(p) {
    var parc = C.parcelas > 1 ? "<small>ou " + C.parcelas + "x de " + brl(p.preco / C.parcelas) + " sem juros</small>" : "";
    return '<strong>' + brl(p.preco) + '</strong>' + (p.precoDe ? '<s>' + brl(p.precoDe) + '</s>' : "") + parc;
  }

  function render() {
    // estado visual dos filtros
    $$("#filters [data-f]").forEach(function (b) {
      var f = b.dataset.f, v = b.dataset.v;
      setOn(b, f === "cat" ? F.cat === v : F[f].indexOf(v) >= 0);
    });
    $$(".cat").forEach(function (b) { setOn(b, F.cat === b.dataset.cat); });
    $$(".mood").forEach(function (m) {
      var on = F.estilos.length === 1 && F.estilos[0] === m.dataset.estilo;
      m.classList.toggle("is-on", on); $(".mood__link", m).setAttribute("aria-pressed", on);
    });
    $("#f-preco-out").textContent = brl(F.preco).replace(",00", "");

    // chips ativos
    var act = [];
    if (F.busca) act.push(["busca", "", "“" + F.busca + "”"]);
    if (F.cat) act.push(["cat", F.cat, byId(C.categorias, F.cat).nome]);
    F.estilos.forEach(function (v) { act.push(["estilos", v, byId(C.estilos, v).nome]); });
    F.tams.forEach(function (v) { act.push(["tams", v, "Tam. " + v]); });
    F.cores.forEach(function (v) { act.push(["cores", v, byId(C.cores, v).nome]); });
    if (F.preco < precoMax) act.push(["preco", "", "Até " + brl(F.preco).replace(",00", "")]);
    $("#active-filters").innerHTML = act.map(function (a) { return '<button type="button" class="chip" data-f="' + a[0] + '" data-v="' + esc(a[1]) + '" aria-label="Remover filtro ' + esc(a[2]) + '">' + esc(a[2]) + '</button>'; }).join("");
    $$("#active-filters .chip").forEach(function (b) {
      b.addEventListener("click", function () {
        var f = b.dataset.f;
        if (f === "busca") { F.busca = ""; $("#search-input").value = ""; render(); }
        else if (f === "preco") { F.preco = precoMax; $("#f-preco").value = precoMax; render(); }
        else toggle(f, b.dataset.v);
      });
    });
    var n = act.length;
    $("#filter-count").textContent = n ? "(" + n + ")" : "";

    var list = filtered();
    $("#filter-results").textContent = list.length;
    $("#empty").hidden = list.length > 0;
    $("#grid").innerHTML = list.map(function (p) {
      var cat = byId(C.categorias, p.categoria);
      var off = p.precoDe ? Math.round((1 - p.preco / p.precoDe) * 100) : 0;
      var imgs = p.fotos.slice(0, 2).map(function (f, i) { return '<img src="' + img(f, 640) + '" alt="' + (i ? "" : esc(p.nome)) + '" loading="lazy" width="640" height="800">'; }).join("");
      var t = p.tamanhos;
      var fav = favs.indexOf(p.id) >= 0;
      return '<article class="card" data-id="' + p.id + '">' +
        '<div class="card__media">' + imgs +
          (p.selo ? '<span class="card__tag">' + esc(p.selo) + '</span>' : "") +
          (off ? '<span class="card__tag card__tag--off">−' + off + '%</span>' : "") +
          '<span class="card__quick" aria-hidden="true">Escolher cor e tamanho</span></div>' +
        '<button type="button" class="icon-btn card__fav' + (fav ? " is-on" : "") + '" data-fav="' + p.id + '" aria-pressed="' + fav + '" aria-label="Favoritar ' + esc(p.nome) + '"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 20s-7-4.4-9.2-9A5 5 0 0 1 12 6.4 5 5 0 0 1 21.2 11C19 15.6 12 20 12 20z"/></svg></button>' +
        '<div class="card__body"><span class="card__cat">' + esc(cat ? cat.nome : "") + '</span>' +
          '<h3><button type="button" class="card__link" data-open="' + p.id + '">' + esc(p.nome) + '</button></h3><div class="price">' + priceHtml(p) + '</div>' +
          '<div class="card__meta"><span class="dots" role="img" aria-label="Cores: ' + esc(p.cores.map(function (c) { return (byId(C.cores, c) || {}).nome; }).filter(Boolean).join(", ")) + '">' + p.cores.map(function (c) { var o = byId(C.cores, c); return o ? '<i style="background:' + o.hex + '" title="' + esc(o.nome) + '"></i>' : ""; }).join("") + '</span>' +
          '<span class="card__sizes">' + t[0] + ' ao ' + t[t.length - 1] + '</span></div></div></article>';
    }).join("");
    $$("#grid [data-open]").forEach(function (el) { el.addEventListener("click", function () { openProduct(el.dataset.open); }); });
    $$("#grid [data-fav]").forEach(function (el) { el.addEventListener("click", function () { toggleFav(el.dataset.fav); }); });
  }

  // ---------- busca ----------
  $("#btn-search").addEventListener("click", function () {
    var s = $("#search"); s.hidden = !s.hidden; this.setAttribute("aria-expanded", !s.hidden);
    if (!s.hidden) $("#search-input").focus();
  });
  var tSearch;
  $("#search-input").addEventListener("input", function (e) {
    clearTimeout(tSearch);
    tSearch = setTimeout(function () { F.busca = e.target.value; render(); }, 180);
  });
  $("#search-input").addEventListener("keydown", function (e) { if (e.key === "Enter") { F.busca = e.target.value; render(); goCatalog(); } });

  // ---------- menu e camadas ----------
  function menuOpen() { return $("#nav").classList.contains("is-open"); }
  function setMenu(on, focus) {
    $("#nav").classList.toggle("is-open", on);
    $("#btn-menu").setAttribute("aria-expanded", on);
    $("#btn-menu").setAttribute("aria-label", on ? "Fechar menu" : "Abrir menu");
    if (on && focus) $("#nav a").focus();
  }
  $("#btn-menu").addEventListener("click", function () { setMenu(!menuOpen(), true); });
  $$("#nav a:not([data-cat])").forEach(function (a) { a.addEventListener("click", function () { setMenu(false); }); });

  // camadas (modal, sacola, favoritos e filtros no celular): foco para dentro,
  // Tab preso, Esc fecha, fundo inert e foco volta para quem abriu
  var layers = { modal: $("#modal"), bag: $("#bag"), favs: $("#favs"), filters: $("#filters") };
  var FOCAVEIS = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  var ativa = null, origem = null, inertes = [];
  function visiveis(el) { return $$(FOCAVEIS, el).filter(function (x) { return x.offsetWidth || x.offsetHeight || x.getClientRects().length; }); }
  function setInert(el) {
    // deixa inert tudo que não é o caminho até a camada (inclui o <main> quando a camada está fora dele)
    for (var n = el; n && n !== document.body; n = n.parentElement) {
      Array.prototype.forEach.call(n.parentElement.children, function (s) {
        if (s === n || s.id === "overlay" || s.id === "toast" || s.tagName === "SCRIPT" || s.inert) return;
        s.inert = true; inertes.push(s);
      });
    }
  }
  function clearInert() { inertes.forEach(function (s) { s.inert = false; }); inertes = []; }
  function open(name) {
    var ae = document.activeElement;
    if (!ativa) origem = ae && ae !== document.body ? ae : null;
    closeAll(false);
    setMenu(false);
    var el = layers[name];
    if (name === "filters") {
      el.classList.add("is-open");
      el.setAttribute("role", "dialog"); el.setAttribute("aria-modal", "true"); el.setAttribute("aria-labelledby", "filters-title");
      $("#btn-filters").setAttribute("aria-expanded", "true");
    } else el.hidden = false;
    $("#overlay").hidden = false; document.body.style.overflow = "hidden";
    ativa = el; setInert(el);
    var f = visiveis(el)[0]; if (f) f.focus();
  }
  function closeAll(restore) {
    var tinha = !!ativa;
    layers.modal.hidden = true; layers.bag.hidden = true; layers.favs.hidden = true;
    layers.filters.classList.remove("is-open");
    ["role", "aria-modal", "aria-labelledby"].forEach(function (a) { layers.filters.removeAttribute(a); });
    $("#btn-filters").setAttribute("aria-expanded", "false");
    $("#overlay").hidden = true; document.body.style.overflow = "";
    clearInert(); ativa = null;
    if (tinha && restore !== false) {
      if (origem && document.contains(origem)) origem.focus();
      origem = null;
    }
  }
  $("#overlay").addEventListener("click", function () { closeAll(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (ativa) { e.preventDefault(); closeAll(); }
      else if (menuOpen()) { setMenu(false); $("#btn-menu").focus(); }
      else if (!$("#search").hidden && document.activeElement === $("#search-input")) { $("#search").hidden = true; $("#btn-search").setAttribute("aria-expanded", "false"); $("#btn-search").focus(); }
      return;
    }
    if (e.key === "Tab" && ativa) {
      var f = visiveis(ativa); if (!f.length) { e.preventDefault(); return; }
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && (document.activeElement === first || !ativa.contains(document.activeElement))) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && (document.activeElement === last || !ativa.contains(document.activeElement))) { e.preventDefault(); first.focus(); }
    }
  });
  // links que levam a outra parte da página fecham sem devolver o foco (senão a página rolaria de volta)
  $$("[data-close]").forEach(function (b) { b.addEventListener("click", function () { closeAll(b.tagName !== "A"); }); });
  $("#btn-filters").addEventListener("click", function () { open("filters"); });
  $("#btn-bag").addEventListener("click", function () { renderBag(); open("bag"); });
  $("#btn-favs").addEventListener("click", function () { renderFavs(); open("favs"); });

  // ---------- produto ----------
  var cur = null;
  function openProduct(id) {
    var p = byId(C.produtos, id); if (!p) return;
    cur = { p: p, cor: p.cores[0], tam: F.tams.length === 1 && p.tamanhos.indexOf(F.tams[0]) >= 0 ? F.tams[0] : null, qtd: 1, foto: 0 };
    $("#pd-cat").textContent = (byId(C.categorias, p.categoria) || {}).nome || "";
    $("#pd-nome").textContent = p.nome;
    $("#pd-price").innerHTML = '<span class="price">' + priceHtml(p) + '</span>';
    $("#pd-desc").textContent = p.descricao;
    $("#pd-details").innerHTML = (p.detalhes || []).map(function (d) { return "<li>" + esc(d) + "</li>"; }).join("");
    $("#pd-thumbs").innerHTML = p.fotos.length > 1 ? p.fotos.map(function (f, i) { return '<button type="button" data-i="' + i + '" aria-label="Ver foto ' + (i + 1) + '" aria-pressed="false"><img src="' + img(f, 160) + '" alt="" width="56" height="70"></button>'; }).join("") : "";
    $$("#pd-thumbs button").forEach(function (b) { b.addEventListener("click", function () { cur.foto = +b.dataset.i; paintProduct(); }); });
    $("#pd-cores").innerHTML = p.cores.map(function (c) { var o = byId(C.cores, c); return '<button type="button" aria-pressed="false" class="sw" data-c="' + c + '" style="background:' + o.hex + '" title="' + esc(o.nome) + '" aria-label="' + esc(o.nome) + '"></button>'; }).join("");
    $$("#pd-cores .sw").forEach(function (b) { b.addEventListener("click", function () { cur.cor = b.dataset.c; paintProduct(); }); });
    $("#pd-tams").innerHTML = C.tamanhos.map(function (t) { return '<button type="button" aria-pressed="false" aria-label="Tamanho ' + t + (p.tamanhos.indexOf(t) < 0 ? ", indisponível" : "") + '" class="size" data-t="' + t + '"' + (p.tamanhos.indexOf(t) < 0 ? " disabled" : "") + '>' + t + '</button>'; }).join("");
    $$("#pd-tams .size").forEach(function (b) { b.addEventListener("click", function () { cur.tam = b.dataset.t; $("#pd-msg").textContent = ""; paintProduct(); }); });
    $("#pd-wa").href = waLink("Oi, D'SSA! Tenho uma dúvida sobre a peça: " + p.nome + ".");
    $("#pd-wa").target = "_blank"; $("#pd-wa").rel = "noopener";
    $("#pd-msg").textContent = "";
    paintProduct();
    open("modal");
    layers.modal.scrollTop = 0;
    track("ViewContent", { content_name: p.nome, value: p.preco, currency: "BRL" });
  }
  function paintProduct() {
    var p = cur.p;
    $("#pd-img").src = img(p.fotos[cur.foto], 1000); $("#pd-img").alt = p.nome;
    $$("#pd-thumbs button").forEach(function (b) { setOn(b, +b.dataset.i === cur.foto); });
    $$("#pd-cores .sw").forEach(function (b) { setOn(b, b.dataset.c === cur.cor); });
    $$("#pd-tams .size").forEach(function (b) { setOn(b, b.dataset.t === cur.tam); });
    $("#pd-cor-nome").textContent = byId(C.cores, cur.cor).nome;
    $("#pd-tam-nome").textContent = cur.tam || "escolha";
    $("#pd-qtd").textContent = cur.qtd;
    setOn($("#pd-fav"), favs.indexOf(p.id) >= 0);
  }
  $("#pd-menos").addEventListener("click", function () { if (cur.qtd > 1) { cur.qtd--; paintProduct(); } });
  $("#pd-mais").addEventListener("click", function () { if (cur.qtd < 10) { cur.qtd++; paintProduct(); } });
  $("#pd-fav").addEventListener("click", function () { toggleFav(cur.p.id); paintProduct(); });
  $("#pd-add").addEventListener("click", function () {
    if (!cur.tam) { $("#pd-msg").textContent = "Escolha o seu tamanho para continuar."; return; }
    var key = cur.p.id + "|" + cur.cor + "|" + cur.tam;
    var ex = bag.filter(function (l) { return l.key === key; })[0];
    if (ex) ex.qtd = Math.min(10, ex.qtd + cur.qtd); else bag.push({ key: key, id: cur.p.id, cor: cur.cor, tam: cur.tam, qtd: cur.qtd });
    saveBag();
    track("AddToCart", { content_name: cur.p.nome, value: cur.p.preco * cur.qtd, currency: "BRL" });
    renderBag(); open("bag");
  });

  // ---------- favoritos ----------
  function toggleFav(id) {
    var i = favs.indexOf(id);
    if (i >= 0) favs.splice(i, 1); else { favs.push(id); toast("Guardado nos seus favoritos ♥"); }
    store.set("favs", favs); counters();
    $$('[data-fav="' + id + '"]').forEach(function (b) { setOn(b, favs.indexOf(id) >= 0); });
    if (!layers.favs.hidden) { renderFavs(); refocus(layers.favs, "[data-unfav]"); }
  }
  // depois de redesenhar a lista dentro de uma camada, o foco não pode cair no <body>
  function refocus(layer, sel) {
    if (layer.contains(document.activeElement)) return;
    var alvo = sel && $(sel, layer) || visiveis(layer)[0];
    if (alvo) alvo.focus();
  }
  function renderFavs() {
    $("#fav-items").innerHTML = favs.length ? favs.map(function (id) {
      var p = byId(C.produtos, id);
      return '<div class="line"><img src="' + img(p.fotos[0], 160) + '" alt="" width="72" height="90"><div><h3>' + esc(p.nome) + '</h3><small>' + brl(p.preco) + '</small>' +
        '<button type="button" class="link-sm" data-open="' + id + '">Escolher tamanho</button></div><button type="button" class="line__rm" data-unfav="' + id + '" aria-label="Remover ' + esc(p.nome) + ' dos favoritos">remover</button></div>';
    }).join("") : '<div class="drawer__empty"><p>Nada por aqui ainda.</p><p>Toque no coração das peças que você amou.</p></div>';
    $$("#fav-items [data-open]").forEach(function (b) { b.addEventListener("click", function () { openProduct(b.dataset.open); }); });
    $$("#fav-items [data-unfav]").forEach(function (b) { b.addEventListener("click", function () { toggleFav(b.dataset.unfav); }); });
  }

  // ---------- sacola ----------
  function saveBag() { store.set("bag", bag); counters(); }
  function total() { return bag.reduce(function (s, l) { return s + byId(C.produtos, l.id).preco * l.qtd; }, 0); }
  function counters() {
    var n = bag.reduce(function (s, l) { return s + l.qtd; }, 0);
    $("#bag-count").textContent = n; $("#bag-count").hidden = !n;
    $("#fav-count").textContent = favs.length; $("#fav-count").hidden = !favs.length;
    $("#btn-bag").setAttribute("aria-label", n ? "Sacola, " + n + (n === 1 ? " item" : " itens") : "Sacola");
    $("#btn-favs").setAttribute("aria-label", favs.length ? "Favoritos, " + favs.length + (favs.length === 1 ? " peça" : " peças") : "Favoritos");
  }
  function renderBag() {
    var t = total();
    $("#bag-foot").hidden = !bag.length;
    if (C.freteGratisAcima && bag.length) {
      var falta = C.freteGratisAcima - t;
      $("#bag-ship").hidden = false;
      $("#bag-ship").innerHTML = (falta > 0 ? "Faltam <strong>" + brl(falta) + "</strong> para o frete grátis" : "<strong>Você ganhou frete grátis!</strong>") +
        '<i><b style="width:' + Math.min(100, t / C.freteGratisAcima * 100) + '%"></b></i>';
    } else $("#bag-ship").hidden = true;
    $("#bag-items").innerHTML = bag.length ? bag.map(function (l, i) {
      var p = byId(C.produtos, l.id);
      return '<div class="line"><img src="' + img(p.fotos[0], 160) + '" alt="" width="72" height="90"><div><h3>' + esc(p.nome) + '</h3>' +
        '<small>' + esc(byId(C.cores, l.cor).nome) + ' · Tam. ' + l.tam + '</small>' +
        '<div class="qty"><button type="button" data-q="' + i + '" data-d="-1" aria-label="Diminuir quantidade de ' + esc(p.nome) + '">−</button><span>' + l.qtd + '</span><button type="button" data-q="' + i + '" data-d="1" aria-label="Aumentar quantidade de ' + esc(p.nome) + '">+</button></div></div>' +
        '<div style="text-align:right"><div class="line__price">' + brl(p.preco * l.qtd) + '</div><button type="button" class="line__rm" data-rm="' + i + '" aria-label="Remover ' + esc(p.nome) + ' da sacola">remover</button></div></div>';
    }).join("") : '<div class="drawer__empty"><p>Sua sacola está vazia.</p><p>Que tal começar pela peça que vai te fazer sorrir no espelho?</p><button type="button" class="btn btn--wine" data-go>Ver coleção</button></div>';
    $("#bag-total").textContent = brl(t);
    $("#bag-inst").textContent = C.parcelas > 1 ? "ou " + C.parcelas + "x de " + brl(t / C.parcelas) + " sem juros · frete calculado no atendimento" : "frete calculado no atendimento";
    $$("#bag-items [data-q]").forEach(function (b) {
      b.addEventListener("click", function () {
        var l = bag[+b.dataset.q]; l.qtd += +b.dataset.d;
        if (l.qtd < 1) bag.splice(+b.dataset.q, 1); else if (l.qtd > 10) l.qtd = 10;
        saveBag(); renderBag();
        refocus(layers.bag, '[data-q="' + b.dataset.q + '"][data-d="' + b.dataset.d + '"]');
      });
    });
    $$("#bag-items [data-rm]").forEach(function (b) { b.addEventListener("click", function () { bag.splice(+b.dataset.rm, 1); saveBag(); renderBag(); refocus(layers.bag, "[data-rm]"); }); });
    $$("#bag-items [data-go]").forEach(function (b) { b.addEventListener("click", function () { closeAll(); goCatalog(); }); });
  }
  var nomeSalvo = store.get("nome", "");
  if (nomeSalvo) $("#ck-nome").value = nomeSalvo;
  $("#checkout").addEventListener("submit", function (e) {
    e.preventDefault();
    if (!bag.length) return;
    var nome = $("#ck-nome").value.trim(), cid = $("#ck-cidade").value.trim(), pag = $("#ck-pag").value;
    store.set("nome", nome);
    var linhas = bag.map(function (l) {
      var p = byId(C.produtos, l.id);
      return "• " + l.qtd + "x " + p.nome + " | Cor: " + byId(C.cores, l.cor).nome + " | Tam. " + l.tam + " | " + brl(p.preco * l.qtd);
    });
    var msg = "Oi, D'SSA! Quero fazer este pedido pelo site:\n\n" + linhas.join("\n") +
      "\n\nSubtotal: " + brl(total()) + "\nNome: " + nome + (cid ? "\nCidade/CEP: " + cid : "") + "\nPagamento: " + pag +
      "\n\nPode confirmar o estoque e o frete?";
    track("InitiateCheckout", { value: total(), currency: "BRL", num_items: bag.length });
    window.open(waLink(msg), "_blank", "noopener");
  });

  // ---------- provador ----------
  var TAB = C.tamanhos.map(function (t, i) { return { t: t, busto: 90 + i * 4, cintura: 74 + i * 4, quadril: 100 + i * 4 }; });
  $("#fit-tbody").innerHTML = TAB.map(function (r) {
    return '<tr data-t="' + r.t + '"><td><strong>' + r.t + '</strong></td><td>' + (r.busto - 2) + "–" + (r.busto + 1) + '</td><td>' + (r.cintura - 2) + "–" + (r.cintura + 1) + '</td><td>' + (r.quadril - 2) + "–" + (r.quadril + 1) + '</td></tr>';
  }).join("");
  function sizeFor(med, campo) {
    for (var i = 0; i < TAB.length; i++) if (med <= TAB[i][campo] + 1) return TAB[i].t;
    return null;
  }
  $("#fit-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var b = +$("#fit-busto").value, q = +$("#fit-quadril").value, out = $("#fit-result");
    if (!b && !q) return;
    var sb = b ? sizeFor(b, "busto") : null, sq = q ? sizeFor(q, "quadril") : null;
    var big = function (v) { return v || "60+"; };
    var html;
    if (b && q && sb !== sq) html = '<p>Sutiã e tops</p><big>' + big(sb) + '</big><p style="margin-top:10px">Calcinhas</p><big>' + big(sq) + '</big><p style="margin-top:10px">Nos conjuntos, a gente separa os tamanhos de cima e de baixo pra você.</p>';
    else html = '<p>O seu tamanho D’SSA é</p><big>' + big(sb || sq) + '</big>';
    if ((b && !sb) || (q && !sq)) html += '<p style="margin-top:10px">Algumas peças são feitas sob medida acima do 60. Chama a gente!</p>';
    var t = sb || sq;
    html += t ? '<button type="button" class="btn btn--light" id="fit-go">Ver peças no ' + t + '</button>' : '<a class="btn btn--light" target="_blank" rel="noopener" href="' + waLink("Oi, D'SSA! Minhas medidas: busto " + b + " cm, quadril " + q + " cm. Pode me ajudar com o tamanho?") + '">Falar com a consultora</a>';
    out.innerHTML = html; out.hidden = false;
    $$("#fit-tbody tr").forEach(function (tr) { tr.classList.toggle("is-on", tr.dataset.t === sb || tr.dataset.t === sq); });
    var go = $("#fit-go");
    if (go) go.addEventListener("click", function () { F.tams = [t]; render(); goCatalog(); });
  });

  // ---------- instagram ----------
  var IG = ["manifesto.jpg", "corselet-branco.jpg", "conjunto-esmeralda.jpg", "conjunto-amarelo.jpg", "bralette-terracota.jpg", "conjunto-lilas.jpg"];
  $("#insta").innerHTML = IG.map(function (f) { return '<a href="https://instagram.com/' + C.instagram + '" target="_blank" rel="noopener" aria-label="Ver no Instagram"><img src="' + img(f) + '" alt="" loading="lazy" width="400" height="400"></a>'; }).join("");

  // ---------- toast ----------
  var tt;
  function toast(m) { var t = $("#toast"); t.textContent = m; t.hidden = false; clearTimeout(tt); tt = setTimeout(function () { t.hidden = true; }, 2200); }

  // ---------- Meta Pixel ----------
  if (C.metaPixelId) {
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", C.metaPixelId); window.fbq("track", "PageView");
  }

  buildFilters();
  counters();
  render();
})();
