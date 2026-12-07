(function () {
  // Data de hoje (dd/mm/aaaa)
  var d = new Date();
  var hoje = ("0" + d.getDate()).slice(-2) + "/" + ("0" + (d.getMonth() + 1)).slice(-2) + "/" + d.getFullYear();
  document.querySelectorAll(".js-hoje").forEach(function (el) { el.textContent = hoje; });

  // Checkout por kit (links de produto da CartPanda). Kit sem link fica escondido.
  var CHECKOUT = {
    "1": "/checkout/215054811:1",
    "2": "/checkout/215054812:1",
    "3": "/checkout/215054813:1"
  };
  var btn = document.getElementById("btn-comprar");
  document.querySelectorAll(".kit").forEach(function (k) {
    if (!CHECKOUT[k.getAttribute("data-kit")]) {
      k.hidden = true;
      var i = k.querySelector("input"); if (i) i.checked = false;
    }
  });
  if (!document.querySelector('input[name="kit"]:checked')) {
    var first = document.querySelector('.kit:not([hidden]) input');
    if (first) first.checked = true;
  }
  function kitAtual() {
    var r = document.querySelector('input[name="kit"]:checked');
    return r ? r.value : "1";
  }
  function urlCheckout(kit) {
    var u = new URL(btn.href);
    u.pathname = CHECKOUT[kit] || CHECKOUT["1"];
    var q = new URLSearchParams(window.location.search);
    q.forEach(function (v, k) { if (!u.searchParams.has(k)) u.searchParams.append(k, v); });
    return u.toString();
  }
  var kitImg = document.getElementById("kit-img");
  var kitAlt = {
    "1": "2 óculos Aurus com 2 estojos",
    "2": "Kit com 2 óculos Aurus, cordões e kit de limpeza",
    "3": "Kit Família com 4 óculos Aurus, cordões e kits de limpeza"
  };
  ["1", "2", "3"].forEach(function (n) { if (CHECKOUT[n]) { var im = new Image(); im.src = "media/kit" + n + ".jpg"; } });
  function atualiza() {
    var kit = kitAtual();
    if (btn) btn.href = urlCheckout(kit);
    if (kitImg && kitAlt[kit]) { kitImg.src = "media/kit" + kit + ".jpg"; kitImg.alt = kitAlt[kit]; }
    document.querySelectorAll(".kit").forEach(function (k) {
      var i = k.querySelector("input");
      k.classList.toggle("is-on", !!(i && i.checked));
    });
  }
  document.querySelectorAll('input[name="kit"]').forEach(function (r) { r.addEventListener("change", atualiza); });
  if (btn) btn.addEventListener("click", function () { btn.href = urlCheckout(kitAtual()); });
  atualiza();

  // Vídeos em loop: só tocam quando estão na tela (economiza dados no celular)
  var vids = document.querySelectorAll("video.loop");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var v = en.target;
        if (en.isIntersecting) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
        else { v.pause(); }
      });
    }, { rootMargin: "200px 0px" });
    vids.forEach(function (v) { io.observe(v); });
  }
})();
