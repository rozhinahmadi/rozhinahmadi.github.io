/* Portfolio page: area filters and the image viewer. */
(function () {
  var buttons = document.querySelectorAll(".filter");
  var groups = document.querySelectorAll(".gallery-group");

  function applyFilter(value) {
    buttons.forEach(function (b) {
      b.setAttribute("aria-pressed", b.getAttribute("data-filter") === value ? "true" : "false");
    });
    groups.forEach(function (g) {
      g.hidden = value !== "all" && g.getAttribute("data-cat") !== value;
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener("click", function () { applyFilter(b.getAttribute("data-filter")); });
  });

  // A link such as /portfolio.html#air-quality opens with that area selected.
  var fromHash = document.getElementById(location.hash.slice(1));
  if (fromHash && fromHash.classList.contains("gallery-group")) {
    applyFilter(fromHash.getAttribute("data-cat"));
  }

  var dialog = document.getElementById("lightbox");
  if (!dialog || typeof dialog.showModal !== "function") return;
  var img = document.getElementById("lightbox-img");
  var cap = document.getElementById("lightbox-caption");
  var current = 0;

  function visibleLinks() {
    return Array.prototype.filter.call(document.querySelectorAll(".gallery-link"), function (a) {
      return !a.closest(".gallery-group").hidden;
    });
  }

  function show(index) {
    var links = visibleLinks();
    if (!links.length) return;
    current = (index + links.length) % links.length;
    var a = links[current];
    img.src = a.getAttribute("href");
    img.alt = a.querySelector("img").alt;
    cap.textContent = a.getAttribute("data-caption") + "  (" + (current + 1) + " of " + links.length + ")";
  }

  document.addEventListener("click", function (event) {
    var a = event.target.closest(".gallery-link");
    if (a) {
      event.preventDefault();
      show(visibleLinks().indexOf(a));
      dialog.showModal();
      return;
    }
    var btn = event.target.closest("[data-lb]");
    if (btn) {
      var action = btn.getAttribute("data-lb");
      if (action === "close") dialog.close();
      else show(current + (action === "next" ? 1 : -1));
      return;
    }
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("keydown", function (event) {
    if (event.key === "ArrowRight") show(current + 1);
    if (event.key === "ArrowLeft") show(current - 1);
  });
})();
