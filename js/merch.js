/* Merch: galerie, počet kusů a předvyplněná objednávka */
(function () {
  var PRICE = 480, SHIPPING = 89, MAIL = "gasbynspoluprace@seznam.cz";
  var image = document.getElementById("gallery-image");
  var thumbs = Array.prototype.slice.call(document.querySelectorAll(".gallery-thumb"));
  var current = 0, qty = 1;

  function show(index) {
    current = (index + thumbs.length) % thumbs.length;
    image.src = thumbs[current].dataset.src;
    image.alt = thumbs[current].dataset.alt;
    thumbs.forEach(function (t, i) {
      t.classList.toggle("active", i === current);
      t.setAttribute("aria-pressed", String(i === current));
    });
  }

  thumbs.forEach(function (t, i) {
    t.addEventListener("click", function () { show(i); });
  });
  document.querySelector(".gallery-prev").addEventListener("click", function () { show(current - 1); });
  document.querySelector(".gallery-next").addEventListener("click", function () { show(current + 1); });

  var startX = null;
  image.addEventListener("touchstart", function (e) {
    startX = e.touches[0].clientX;
  }, { passive: true });
  image.addEventListener("touchend", function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    startX = null;
    if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
  });

  function message() {
    return "Dobrý den, chci objednat tričko Gasbyn 1.\n\n" +
      "Velikost: M (pevná velikost)\n" +
      "Počet kusů: " + qty + "\n" +
      "Celkem: " + (PRICE * qty + SHIPPING) + " Kč (včetně poštovného)\n\n" +
      "Jméno: \nTelefon: \nE-mail: \nAdresa Zásilkovny: \n";
  }

  function update() {
    document.getElementById("qty").textContent = qty;
    document.getElementById("total").textContent = (PRICE * qty + SHIPPING).toLocaleString("cs-CZ") + " Kč";
    document.getElementById("order-mail").href = "mailto:" + MAIL +
      "?subject=" + encodeURIComponent("Objednávka: tričko Gasbyn 1 (M, " + qty + " ks)") +
      "&body=" + encodeURIComponent(message().replace(/\n/g, "\r\n"));
  }

  document.getElementById("qty-minus").addEventListener("click", function () {
    qty = Math.max(1, qty - 1);
    update();
  });
  document.getElementById("qty-plus").addEventListener("click", function () {
    qty = Math.min(10, qty + 1);
    update();
  });

  var toast = document.getElementById("shopToast"), timer;
  function notify(text) {
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove("show"); }, 4000);
  }
  document.getElementById("order-copy").addEventListener("click", function () {
    var failed = function () { notify("Kopírování se nezdařilo. Napiš mi na @gasbyn."); };
    if (!navigator.clipboard) return failed();
    navigator.clipboard.writeText(message()).then(function () {
      notify("Zkopírováno. Vlož zprávu do DM @gasbyn a doplň údaje.");
    }, failed);
  });

  update();
})();
