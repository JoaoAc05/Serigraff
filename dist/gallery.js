(() => {
  const modal = $("viewer"),
    photo = $("detailImg"),
    caption = $("detailTitle");
  let list = [],
    index = 0;
  function display(n) {
    index = (n + list.length) % list.length;
    const item = list[index],
      source = item.querySelector(".source").href;
    photo.src = item.querySelector("img").src;
    photo.alt = item.querySelector("img").alt;
    caption.textContent = item.querySelector("h3").textContent;
    $("detailInfo").textContent = item.querySelector("p").textContent;
    $("original").href = source;
    $("similar").href = wa(
      "Olá, Serigraff! Gostaria de um orçamento para um modelo semelhante a " +
        caption.textContent +
        ". Referência: " +
        source,
    );
    $("count").textContent = index + 1 + " de " + list.length;
    $("prev").disabled = $("next").disabled = list.length === 1;
  }
  for (const grid of document.querySelectorAll(".work")) {
    const cards = [...grid.querySelectorAll("article")];
    for (const item of cards) {
      const link = item.querySelector("a");
      link.setAttribute("aria-label", "Ampliar " + item.querySelector("h3").textContent);
      link.onclick = (e) => {
        e.preventDefault();
        list = cards.filter((i) => !i.hidden);
        display(list.indexOf(item));
        modal.showModal();
      };
    }
    const panel = grid.previousElementSibling;
    if (panel.matches(".filters"))
      for (const b of panel.querySelectorAll("button"))
        b.onclick = () => {
          for (const other of panel.querySelectorAll("button"))
            other.setAttribute("aria-pressed", b === other);
          for (const item of cards)
            item.hidden = b.dataset.filter !== "all" && item.dataset.kind !== b.dataset.filter;
        };
  }
  $("prev").onclick = () => display(index - 1);
  $("next").onclick = () => display(index + 1);
  $("dismiss").onclick = () => modal.close();
  modal.onclick = (e) => {
    if (e.target === modal) modal.close();
  };
  modal.onkeydown = (e) => {
    if (e.key === "ArrowLeft") display(index - 1);
    if (e.key === "ArrowRight") display(index + 1);
  };
  let x;
  photo.ontouchstart = (e) => (x = e.touches[0].clientX);
  photo.ontouchend = (e) => {
    const dx = e.changedTouches[0].clientX - x;
    if (Math.abs(dx) > 55) display(index - Math.sign(dx));
  };
  addEventListener("hashchange", () => modal.close());
})();
