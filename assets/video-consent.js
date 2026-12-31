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

  /* Section repliable : replier retire le lecteur (arrêt de la lecture, consentement à redonner). */
  Array.prototype.forEach.call(document.querySelectorAll("details.video-disclosure"), function (panel) {
    var players = Array.prototype.map.call(panel.querySelectorAll(".video-box"), function (box) {
      var frame = box.querySelector(".video-frame");
      var notice = box.querySelector(".video-notice");
      return { box: box, frame: frame, notice: notice,
        frameNodes: Array.prototype.slice.call(frame.childNodes),
        noticeNodes: notice ? Array.prototype.slice.call(notice.childNodes) : [] };
    });
    panel.addEventListener("toggle", function () {
      if (panel.open) { return; }
      players.forEach(function (p) {
        if (!p.frame.querySelector("iframe")) { return; }
        p.frame.textContent = "";
        p.frameNodes.forEach(function (n) { p.frame.appendChild(n); });
        if (p.notice) {
          p.notice.textContent = "";
          p.noticeNodes.forEach(function (n) { p.notice.appendChild(n); });
        }
      });
    });
    /* Un lien vers #video ouvre la section. */
    function openFromHash() {
      var section = panel.closest("section");
      if (section && section.id && window.location.hash === "#" + section.id) {
        panel.open = true;
        section.scrollIntoView();
      }
    }
    window.addEventListener("hashchange", openFromHash);
    openFromHash();
  });
})();
