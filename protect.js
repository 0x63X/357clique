document.addEventListener("contextmenu", (e) => e.preventDefault());

document.addEventListener(
  "keydown",
  (e) => {
    const k = e.code;
    const mod = e.ctrlKey || e.metaKey;
    if (
      k === "F12" ||
      (mod && (e.shiftKey || e.altKey) && ["KeyI", "KeyJ", "KeyC"].includes(k)) ||
      (mod && k === "KeyU")
    ) {
      e.preventDefault();
      e.stopImmediatePropagation();
    }
  },
  true
);
