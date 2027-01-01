/* Galerie merche: bez objednávkových formulářů a externího odesílání dat. */
(function () {
  "use strict";

  var image = document.getElementById("gallery-image");
  var thumbs = Array.prototype.slice.call(document.querySelectorAll(".gallery-thumb"));
  var current = 0;

  function show(index) {
    if (!image || !thumbs.length) return;
    current = (index + thumbs.length) % thumbs.length;
    var active = thumbs[current];
    image.src = active.dataset.src;
    image.alt = active.dataset.alt || "Fotografie produktu Gasbyn";
    thumbs.forEach(function (thumb, i) {
      var selected = i === current;
      thumb.classList.toggle("active", selected);
      thumb.setAttribute("aria-pressed", String(selected));
    });
  }

  thumbs.forEach(function (thumb, index) {
    thumb.addEventListener("click", function () { show(index); });
  });

  var prev = document.querySelector(".gallery-prev");
  var next = document.querySelector(".gallery-next");
  if (prev) prev.addEventListener("click", function () { show(current - 1); });
  if (next) next.addEventListener("click", function () { show(current + 1); });

  var startX = null;
  if (image) {
    image.addEventListener("touchstart", function (event) {
      if (event.touches && event.touches.length === 1) {
        startX = event.touches[0].clientX;
      }
    }, { passive: true });

    image.addEventListener("touchend", function (event) {
      if (startX === null || !event.changedTouches || !event.changedTouches.length) return;
      var distance = event.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(distance) > 40) show(current + (distance < 0 ? 1 : -1));
    }, { passive: true });
  }

  if (thumbs.length) show(current);
})();
