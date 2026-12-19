(function () {
  var OUT = "https://www.google.com";
  function bye() {
    location.replace(OUT);
  }
  addEventListener("contextmenu", function (e) { e.preventDefault(); }, true);
  addEventListener(
    "keydown",
    function (e) {
      var c = e.code,
        mod = e.ctrlKey || e.metaKey;
      if (
        c === "F12" ||
        (mod && (e.shiftKey || e.altKey) && ["KeyI", "KeyJ", "KeyC"].indexOf(c) > -1) ||
        (mod && (c === "KeyU" || c === "KeyS"))
      ) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
    },
    true
  );
  if (matchMedia("(hover:none)").matches) return;
  var probe = new Image();
  Object.defineProperty(probe, "id", { get: function () { bye(); } });
  function check() {
    // 1) docked devtools shrink the viewport
    if (outerWidth - innerWidth > 160 || outerHeight - innerHeight > 220) return bye();
    // 2) debugger statement stalls only while devtools is open
    var t = performance.now();
    (function () {}.constructor("debugger")());
    if (performance.now() - t > 100) return bye();
    // 3) console getter trick
    console.log(probe);
    console.clear();
  }
  setInterval(check, 700);
  check();
})();