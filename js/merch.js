/* Merch: galerie, množství a objednávkový formulář */
(function () {
  "use strict";

  var PRICE = 480;
  var SHIPPING = 89;
  var MAIL = "gasbynspoluprace@seznam.cz";
  var STOCK = 8;
  var image = document.getElementById("gallery-image");
  var thumbs = Array.prototype.slice.call(document.querySelectorAll(".gallery-thumb"));
  var current = 0;
  var qty = 1;
  var orderForm = document.getElementById("merch-order-form");
  var orderStatus = document.getElementById("order-status");
  var orderSubmit = document.getElementById("order-submit");
  var isSubmitting = false;
  var toast = document.getElementById("shopToast");
  var toastTimer;

  function formatPrice(value) {
    return value.toLocaleString("cs-CZ") + " Kč";
  }

  function show(index) {
    if (!thumbs.length || !image) return;
    current = (index + thumbs.length) % thumbs.length;
    image.src = thumbs[current].dataset.src;
    image.alt = thumbs[current].dataset.alt;
    thumbs.forEach(function (thumb, i) {
      thumb.classList.toggle("active", i === current);
      thumb.setAttribute("aria-pressed", String(i === current));
    });
  }

  thumbs.forEach(function (thumb, i) {
    thumb.addEventListener("click", function () { show(i); });
  });

  var prev = document.querySelector(".gallery-prev");
  var next = document.querySelector(".gallery-next");
  if (prev) prev.addEventListener("click", function () { show(current - 1); });
  if (next) next.addEventListener("click", function () { show(current + 1); });

  var startX = null;
  if (image) {
    image.addEventListener("touchstart", function (event) {
      startX = event.touches[0].clientX;
    }, { passive: true });

    image.addEventListener("touchend", function (event) {
      if (startX === null) return;
      var dx = event.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) show(current + (dx < 0 ? 1 : -1));
    });
  }

  function fieldValue(id) {
    var field = document.getElementById(id);
    return field ? field.value.trim() : "";
  }

  function fullPhone() {
    var country = document.getElementById("order-phone-country");
    var local = document.getElementById("order-phone-local");
    var phone = document.getElementById("order-phone");
    var number = local ? local.value.replace(/[\s().-]/g, "") : "";
    var complete = (country ? country.value : "+420") + number;
    if (phone) phone.value = complete;
    return complete;
  }

  function message() {
    return [
      "Dobrý den, chci objednat tričko Gasbyn 1.",
      "",
      "Velikost: M (pevná velikost)",
      "Počet kusů: " + qty,
      "Bonus: 3 samolepky zdarma ke každému tričku",
      "Počet samolepek zdarma: " + (qty * 3),
      "Cena za kus: " + formatPrice(PRICE),
      "Poštovné: " + formatPrice(SHIPPING),
      "Celkem (orientační, potvrdí prodávající): " + formatPrice(PRICE * qty + SHIPPING),
      "",
      "Jméno a příjmení: " + fieldValue("order-name"),
      "Telefon: " + fullPhone(),
      "E-mail: " + fieldValue("order-email"),
      "Výdejní místo Zásilkovny: " + fieldValue("order-pickup")
    ].join("\n");
  }

  function update() {
    var total = PRICE * qty + SHIPPING;
    var qtyOutput = document.getElementById("qty");
    var totalOutput = document.getElementById("total");
    var minus = document.getElementById("qty-minus");
    var plus = document.getElementById("qty-plus");
    var stock = document.getElementById("stock-count");
    var orderQty = document.getElementById("order-quantity");
    var stickerQty = document.getElementById("order-sticker-quantity");
    var orderTotal = document.getElementById("order-total");
    var orderSubject = document.getElementById("order-subject");

    if (qtyOutput) qtyOutput.textContent = qty;
    if (totalOutput) totalOutput.textContent = formatPrice(total);
    if (minus) minus.disabled = qty <= 1;
    if (plus) plus.disabled = qty >= STOCK;
    if (stock) stock.textContent = STOCK;
    if (orderQty) orderQty.value = String(qty);
    if (stickerQty) stickerQty.value = String(qty * 3);
    if (orderTotal) orderTotal.value = formatPrice(total);
    if (orderSubject) orderSubject.value = "NOVÁ OBJEDNÁVKA MERCHE – GASBYN 59 (M, " + qty + " ks)";
  }

  var minusButton = document.getElementById("qty-minus");
  var plusButton = document.getElementById("qty-plus");
  if (minusButton) {
    minusButton.addEventListener("click", function () {
      qty = Math.max(1, qty - 1);
      update();
    });
  }
  if (plusButton) {
    plusButton.addEventListener("click", function () {
      qty = Math.min(STOCK, qty + 1);
      update();
    });
  }

  function notify(text) {
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 4500);
  }

  function showOrderStatus(type, text) {
    if (!orderStatus) return;
    orderStatus.className = "merch-order-status " + type;
    orderStatus.textContent = text;
    orderStatus.hidden = false;
  }

  if (orderForm) {
    orderForm.addEventListener("submit", async function (event) {
      event.preventDefault();
      if (isSubmitting || !orderForm.reportValidity()) return;

      isSubmitting = true;
      orderSubmit.disabled = true;
      orderSubmit.textContent = "Odesílám objednávku…";
      orderStatus.hidden = true;

      // Prepare the full international phone number before serializing the form.
      fullPhone();

      var replyToField = document.getElementById("order-replyto");
      if (replyToField) replyToField.value = fieldValue("order-email");

      var payload = {};
      new FormData(orderForm).forEach(function (value, key) {
        payload[key] = value;
      });

      try {
        var response = await fetch("https://formsubmit.co/ajax/" + MAIL, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(payload)
        });

        var responseText = await response.text();
        var result;
        try {
          result = JSON.parse(responseText);
        } catch (parseError) {
          result = null;
        }

        var accepted = response.ok && result &&
          (result.success === true || result.success === "true");

        if (!accepted) {
          var serviceMessage = result && result.message ? " (" + result.message + ")" : "";
          throw new Error("Odesílací služba nepotvrdila přijetí objednávky" + serviceMessage);
        }

        showOrderStatus(
          "is-success",
          "Objednávka byla předána e-mailové službě. Nejde ještě o potvrzení dostupnosti ani platby – vyčkej na odpověď od Gasbyna."
        );
        orderSubmit.textContent = "Objednávka odeslána";
        orderSubmit.disabled = true;
      } catch (error) {
        console.error("Merch order submit failed:", error);
        showOrderStatus(
          "is-error",
          "Odeslání se nepodařilo potvrdit. Objednávka mohla, ale nemusela dorazit. Otevři níže „Nefunguje odeslání? Objednej ručně“ a pošli údaje e-mailem, přes Instagram nebo Discord."
        );
        orderSubmit.textContent = "Zkusit znovu";
        orderSubmit.disabled = false;
        isSubmitting = false;
      }
    });
  }

  var copyButton = document.getElementById("order-copy");
  if (copyButton) {
    copyButton.addEventListener("click", function () {
      fullPhone();
      var failed = function () {
        notify("Kopírování se nezdařilo. Napiš mi na Discord nebo Instagram.");
      };
      if (!navigator.clipboard || !navigator.clipboard.writeText) return failed();
      navigator.clipboard.writeText(message()).then(function () {
        notify("Údaje zkopírovány. Vlož je do DM na Discordu nebo Instagramu.");
      }).catch(failed);
    });
  }

  update();
})();
