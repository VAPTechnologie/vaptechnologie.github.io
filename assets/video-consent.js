/* VAP Technologie — lecteur YouTube chargé uniquement après un clic explicite.
   Aucun cookie ni stockage local : le consentement vaut pour la seule vidéo cliquée. */
(function () {
  "use strict";
  var boxes = document.querySelectorAll(".video-box[data-video-id]");
  Array.prototype.forEach.call(boxes, function (box) {
    var btn = box.querySelector(".video-load");
    var frame = box.querySelector(".video-frame");
    if (!btn || !frame) { return; }
    btn.hidden = false;
    btn.addEventListener("click", function () {
      var id = box.getAttribute("data-video-id");
      var lang = box.getAttribute("data-lang") === "en" ? "en" : "fr";
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) +
        "?rel=0&playsinline=1&hl=" + lang;
      iframe.title = box.getAttribute("data-title") || "YouTube";
      iframe.allow = "encrypted-media; picture-in-picture; fullscreen";
      iframe.setAttribute("allowfullscreen", "");
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.tabIndex = 0;
      iframe.addEventListener("load", function () { iframe.focus(); });
      frame.innerHTML = "";
      frame.appendChild(iframe);
      var notice = box.querySelector(".video-notice");
      if (notice) { notice.setAttribute("aria-live", "polite"); notice.textContent = box.getAttribute("data-loaded") || ""; }
    });
  });
})();
