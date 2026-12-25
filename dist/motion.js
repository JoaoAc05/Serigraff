const motion = (() => {
  const desktop = matchMedia("(min-width:901px)");
  // Interpole os saltos da roda sem interceptar a rolagem nativa.
  function watch(element, progress, render) {
    let frame = 0,
      value = null,
      previous = 0;
    function draw(now) {
      frame = 0;
      const box = element.getBoundingClientRect();
      if (!box.width || box.bottom < 0 || box.top > innerHeight) {
        value = null;
        return;
      }
      const goal = Math.max(0, Math.min(1, progress(box)));
      const dt = previous ? Math.min(40, now - previous) : 16;
      if (value === null || !desktop.matches) value = goal;
      else value += (goal - value) * (1 - Math.exp(-dt / 72));
      previous = now;
      if (Math.abs(goal - value) < 0.002) value = goal;
      render(value, box);
      if (value !== goal) schedule();
      else previous = 0;
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(draw);
    }
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    window.addEventListener("pageshow", schedule);
    if ("IntersectionObserver" in window) new IntersectionObserver(schedule).observe(element);
    schedule();
    return schedule;
  }
  return { watch, desktop };
})();
