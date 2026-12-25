const type = $("type"),
  cut = $("cut"),
  nameInput = $("nameText"),
  num = $("num"),
  fabric = $("fabric"),
  preview = $("mock"),
  source = $("source");
const colors = {
  Preto: "#17191d",
  Branco: "#eeeeee",
  Marinho: "#1b355d",
  Azul: "#2360cb",
  Verde: "#157653",
  Vermelho: "#c82c3a",
  Cinza: "#888f96",
  Rosa: "#ea96ae",
};
const inks = {
  Branco: "#ffffff",
  Preto: "#14161b",
  Azul: "#5cb7ff",
  "Verde-limão": "#aeff21",
  Lilás: "#c5a4ff",
  Vermelho: "#ff464d",
  Laranja: "#ff9135",
};
let base = "Preto",
  ink = "Branco",
  back = false,
  logo = null,
  file = null,
  message = "",
  logoDrag = null,
  stamp = 0;
const temp = document.createElement("canvas"),
  tc = temp.getContext("2d", { willReadFrequently: true });
temp.width = temp.height = 512;
let last = "";
function swatches(id, options, set) {
  for (const [label, hex] of Object.entries(options)) {
    const b = document.createElement("button");
    b.style.background = hex;
    b.title = label;
    b.setAttribute("aria-label", label);
    b.onclick = () => {
      set(label);
      show();
    };
    $(id).append(b);
  }
}
swatches("bases", colors, (v) => (base = v));
swatches("inks", inks, (v) => (ink = v));
function shirt(rear) {
  const key = cut.value + base + rear;
  if (key === last) return;
  tc.drawImage(source, +cut.value * 512, rear ? 512 : 0, 512, 512, 0, 0, 512, 512);
  const frame = tc.getImageData(0, 0, 512, 512),
    d = frame.data,
    rgb = colors[base]
      .slice(1)
      .match(/../g)
      .map((x) => parseInt(x, 16));
  // Preserve folds and seams while separating the white studio backdrop.
  for (let i = 0; i < d.length; i += 4) {
    const l = d[i + 1];
    if (l > 219) continue;
    const alpha = Math.min(1, (230 - l) / 105);
    for (let j = 0; j < 3; j++) {
      const tone = rgb[j],
        v = tone * Math.pow(Math.min(l, 28) / 28, 0.56) + Math.max(0, l - 28) * (1 - tone / 260);
      d[i + j] = alpha * v + (1 - alpha) * 255;
    }
  }
  tc.putImageData(frame, 0, 0);
  last = key;
}
function bounds() {
  const mid = [53, 50, 47][+cut.value],
    w = +$("size").value / 100,
    h = logo ? (w * logo.height) / logo.width : w;
  const scale = Math.min(1, 0.33 / h),
    width = w * scale,
    height = h * scale;
  const left = mid / 100 - 0.18,
    right = mid / 100 + 0.18 - width,
    top = 0.19,
    bottom = 0.83 - height;
  return {
    left,
    right,
    top,
    bottom,
    width,
    height,
    x: left + ((right - left) * $("x").value) / 100,
    y: top + ((bottom - top) * $("y").value) / 100,
  };
}
function draw(ctx, rear) {
  shirt(rear);
  ctx.drawImage(temp, 0, 0, 1024, 1024);
  const mid = [0.53, 0.5, 0.47][+cut.value],
    small = !rear && (type.selectedIndex === 0 || +cut.value === 2);
  const here = logo && $("side").selectedIndex === +rear;
  ctx.save();
  ctx.scale(1024, 1024);
  ctx.fillStyle = inks[ink];
  ctx.textAlign = "center";
  const font = $("fontStyle").selectedIndex;
  ctx.font =
    (font === 1 ? "italic " : "") +
    "bold " +
    (small ? 0.024 : 0.047) +
    "px " +
    (font === 2 ? "Georgia,serif" : "Arial");
  ctx.fillText(
    nameInput.value.toUpperCase(),
    mid + (small ? 0.11 : 0),
    small ? (here ? 0.405 : 0.28) : 0.32,
    small ? 0.17 : 0.36,
  );
  if (rear && num.value) {
    ctx.font = (font === 1 ? "italic " : "") + "bold .115px " + (font === 2 ? "Georgia,serif" : "Arial");
    ctx.fillText(num.value, mid, 0.45, 0.34);
  }
  if (here) {
    const b = bounds();
    ctx.drawImage(logo, b.x, b.y, b.width, b.height);
  }
  ctx.restore();
}
function show() {
  const polo = +cut.value === 1;
  const sport = type.selectedIndex === 1;
  fabric.disabled = polo || sport;
  fabric.options[0].disabled = sport;
  fabric.options[1].disabled = polo;
  if (fabric.disabled) fabric.selectedIndex = sport ? 1 : 0;
  $("fabricNote").textContent = sport
    ? "Uniformes esportivos são confeccionados em dry fit."
    : polo
      ? "A camisa polo está disponível apenas em algodão."
      : fabric.selectedIndex
        ? "Dry fit · Leve e de secagem rápida."
        : "Algodão · Toque macio para o dia a dia.";
  num.value = num.value.replace(/\D/g, "");
  $("front").setAttribute("aria-pressed", !back);
  $("back").setAttribute("aria-pressed", back);
  $("baseName").textContent = base;
  $("colorName").textContent = ink;
  for (const b of document.querySelectorAll(".swatches button"))
    b.setAttribute("aria-pressed", b.title === (b.parentElement.id === "bases" ? base : ink));
  $("contrast").textContent =
    base === ink
      ? "A estampa e a camiseta têm a mesma cor. Escolha outra cor para aumentar o contraste."
      : "";
  $("tools").hidden = !logo;
  const here = logo && $("side").selectedIndex === +back;
  $("tip").textContent = here
    ? "Arraste a logo ou use os controles de posição."
    : logo
      ? "Logo aplicada em " + $("side").value.toLowerCase() + "."
      : "Prévia ilustrativa · " + base;
  preview.style.cursor = here ? "move" : "default";
  preview.style.touchAction = here ? "none" : "pan-y";
  const b = bounds();
  const qty = $("qty");
  qty.value = qty.value.replace(/\D/g, "").replace(/^0+/, "");
  message = [
    "Olá, Serigraff! Gostaria de um orçamento.",
    type.value + " • " + cut.selectedOptions[0].text,
    "Cor da peça: " + base,
    "Malha: " + fabric.value,
    "Estampa: " + ink,
    "Letra: " + $("fontStyle").value,
    qty.value && "Quantidade: " + qty.value,
    nameInput.value.trim(),
    num.value && $("labelText").textContent + " " + num.value,
    file &&
      "Logo: " +
        file.name +
        " • " +
        $("side").value +
        " • largura aproximada " +
        Math.round(b.width * 100) +
        "% da prévia • posição " +
        $("x").value +
        "%, " +
        $("y").value +
        "%",
  ]
    .filter(Boolean)
    .join("\n");
  $("order").href = wa(message);
  if (source.naturalWidth) draw(preview.getContext("2d"), back);
}
function choose(k) {
  type.selectedIndex = k;
  cut.replaceChildren(
    ...[[1, 0], [0], [0], [2, 0, 1]][k].map(
      (i) => new Option(["Camiseta tradicional", "Camisa polo", "Manga longa"][i], i),
    ),
  );
  $("cutRow").hidden = cut.options.length === 1;
  fabric.selectedIndex = k === 1 ? 1 : 0;
  nameInput.value = ["SUA MARCA", "MEU TIME", "TERCEIRÃO", "SUA ESTAMPA"][k];
  $("caption").textContent = ["Empresa", "Nome", "Turma", "Texto"][k];
  num.value = ["", "10", "27", ""][k];
  back = !!num.value;
  $("numLabel").hidden = !back;
  $("labelText").textContent = k === 2 ? "Ano" : "Número";
  ink = ["Branco", "Verde-limão", "Lilás", "Branco"][k];
  show();
}
type.onchange = () => choose(type.selectedIndex);
document
  .querySelectorAll("[data-type]")
  .forEach((a) => (a.onclick = () => choose([0, null, 1, 2, 3][+a.dataset.type])));
nameInput.oninput = fabric.onchange = show;
num.oninput = $("back").onclick = () => {
  back = true;
  show();
};
cut.onchange = $("front").onclick = () => {
  back = false;
  show();
};
$("side").onchange = () => {
  back = !!$("side").selectedIndex;
  show();
};
for (const id of ["size", "x", "y"]) $(id).oninput = $("side").onchange;
$("reset").onclick = () => {
  $("size").value = 13;
  $("x").value = 96;
  $("y").value = 3;
  $("side").onchange();
};
$("remove").onclick = () => {
  stamp++;
  file = logo = null;
  $("file").value = "";
  $("status").textContent = "Logo removida.";
  show();
};
$("file").onclick = (e) => (e.target.value = "");
$("file").onchange = async (e) => {
  const f = e.target.files[0];
  if (!f) return;
  const seq = ++stamp;
  if (!["image/png", "image/jpeg", "image/webp"].includes(f.type) || f.size > 10485760) {
    $("status").textContent = "Escolha um PNG, JPG ou WebP de até 10 MB.";
    return;
  }
  const image = new Image(),
    url = URL.createObjectURL(f);
  try {
    image.src = url;
    await image.decode();
    if (seq !== stamp) return;
    file = f;
    logo = image;
    $("status").textContent = f.name + " · A imagem fica neste dispositivo até você compartilhá-la.";
    $("side").selectedIndex = +back;
    $("reset").onclick();
  } catch {
    $("status").textContent = "Não foi possível ler o arquivo. Tente outra imagem.";
  } finally {
    URL.revokeObjectURL(url);
  }
};
function point(e) {
  const r = preview.getBoundingClientRect();
  return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
}
preview.onpointerdown = (e) => {
  if (!logo || $("side").selectedIndex !== +back) return;
  const [x, y] = point(e),
    b = bounds();
  if (x < b.x || y < b.y || x > b.x + b.width || y > b.y + b.height) return;
  logoDrag = [x - b.x, y - b.y];
  preview.setPointerCapture(e.pointerId);
};
preview.onpointermove = (e) => {
  if (!logoDrag) return;
  const [x, y] = point(e),
    b = bounds();
  $("x").value = (100 * (x - logoDrag[0] - b.left)) / (b.right - b.left);
  $("y").value = (100 * (y - logoDrag[1] - b.top)) / (b.bottom - b.top);
  show();
};
preview.onlostpointercapture = () => (logoDrag = null);
function sheet() {
  const out = document.createElement("canvas");
  out.width = 2048;
  out.height = 1200;
  const c = out.getContext("2d");
  c.fillStyle = "white";
  c.fillRect(0, 0, 2048, 1200);
  draw(c, false);
  c.save();
  c.translate(1024, 0);
  draw(c, true);
  c.restore();
  c.fillStyle = "#102646";
  c.textAlign = "center";
  c.font = "bold 38px Arial";
  c.fillText("Frente", 512, 1060);
  c.fillText("Costas", 1536, 1060);
  c.font = "34px Arial";
  c.fillText(
    ["Serigraff", type.value, cut.selectedOptions[0].text, base, fabric.value, "Estampa " + ink].join(
      "  •  ",
    ),
    1024,
    1148,
    1980,
  );
  return out.toDataURL("image/png");
}
$("save").onclick = () => {
  const a = document.createElement("a");
  a.href = sheet();
  a.download = "Serigraff-previa.png";
  a.click();
};
const help =
  "O botão do WhatsApp abre a conversa com o texto do pedido. Anexe a prévia e a logo original na conversa.";
$("help").textContent = help;
if (navigator.canShare?.({ files: [new File(["a"], "teste.png", { type: "image/png" })] })) {
  $("share").hidden = false;
  $("help").textContent =
    help +
    " Para compartilhar os arquivos juntos, escolha WhatsApp e o contato da Serigraff no menu do aparelho.";
  $("share").onclick = async () => {
    try {
      const data = Uint8Array.from(atob(sheet().split(",")[1]), (c) => c.charCodeAt(0));
      const files = [new File([data], "Serigraff-previa.png", { type: "image/png" })];
      if (file) files.push(file);
      if (!navigator.canShare({ files })) throw Error();
      await navigator.share({ files, text: message, title: "Orçamento Serigraff" });
    } catch (e) {
      if (e.name !== "AbortError")
        $("help").textContent = "Este aparelho não compartilhou os arquivos. " + help;
    }
  };
}
$("fontStyle").onchange = $("qty").oninput = show;
source.onload = show;
choose(0);

// Keep the live preview above the form when the phone keyboard resizes the visual viewport.
const viewport = window.visualViewport,
  studio = document.querySelector(".studio");
function resizeStudio() {
  const height = viewport?.height || innerHeight;
  studio.parentElement.style.setProperty("--preview", Math.min(300, Math.round(height * 0.32)) + "px");
  const field = document.activeElement;
  if (innerWidth > 900 || !field?.matches(".editor input:not([type=range]):not([type=file])")) return;
  requestAnimationFrame(() => {
    const rect = field.getBoundingClientRect(),
      box = studio.getBoundingClientRect();
    const top = Math.max(viewport?.offsetTop || 0, box.right <= rect.left ? 0 : box.bottom) + 10;
    const bottom = height + (viewport?.offsetTop || 0) - 12;
    const delta = rect.top < top ? rect.top - top : rect.bottom > bottom ? rect.bottom - bottom : 0;
    if (delta) scrollBy({ top: delta, behavior: "instant" });
  });
}
viewport?.addEventListener("resize", resizeStudio);
window.addEventListener("resize", resizeStudio);
document.querySelector(".editor").addEventListener("focusin", resizeStudio);
resizeStudio();
