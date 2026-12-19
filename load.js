/* Loads scripts as temporary blob URLs, then revokes them, so DevTools
   Sources shows "Content unavailable". This hides nothing from the Network tab. */
(function () {
  var me = document.currentScript;
  var list = (me && me.getAttribute("data-src") || "").split(",").filter(Boolean);
  (function next() {
    var src = list.shift();
    if (!src) return;
    fetch(src, { cache: "no-store" })
      .then(function (r) { return r.text(); })
      .then(function (code) {
        var url = URL.createObjectURL(new Blob([code], { type: "text/javascript" }));
        var s = document.createElement("script");
        s.onload = s.onerror = function () {
          URL.revokeObjectURL(url);
          s.remove();
          next();
        };
        s.src = url;
        document.head.appendChild(s);
      })
      .catch(function () {
        var s = document.createElement("script");
        s.src = src;
        s.onload = next;
        document.head.appendChild(s);
      });
  })();
})();
