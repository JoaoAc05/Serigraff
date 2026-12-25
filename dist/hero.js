function drag(el, move) {
  let last;
  el.onpointerdown = (e) => {
    el.setPointerCapture(e.pointerId);
    last = e.clientX;
  };
  el.onpointermove = (e) => {
    if (last != null) {
      move((e.clientX - last) * 0.014);
      last = e.clientX;
    }
  };
  el.onlostpointercapture = () => (last = null);
}
(async () => {
  const el = $("hero3"),
    art = el.parentNode,
    zone = art.closest(".stage");
  let active = true,
    offset = 0;
  function fallback() {
    active = false;
    zone.classList.remove("live");
    art.classList.remove("ready");
    el.hidden = true;
  }
  el.addEventListener("webglcontextlost", fallback);
  try {
    await document.fonts.ready;
    const model = await jersey(el);
    if (!active) return;
    zone.classList.add("live");
    function progress(box) {
      if (motion.desktop.matches) {
        const run = zone.offsetHeight - art.closest(".hero").offsetHeight;
        return Math.max(0, window.scrollY) / Math.max(1, run + zone.offsetTop);
      }
      return Math.min(scrollY, Math.min(innerHeight * 0.35, 300) - box.top) / (box.height * 0.72);
    }
    const schedule = motion.watch(art, progress, (t) => {
      if (!active) return;
      try {
        model.draw(-0.29 + offset + t * 3.65, 0.15 - 0.26 * t);
        art.classList.add("ready");
      } catch {
        fallback();
      }
    });
    drag(el, (d) => {
      offset += d;
      schedule();
    });
  } catch {
    fallback();
  }
})();
