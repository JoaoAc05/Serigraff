// Leitor específico para o GLB local, com uma primitiva indexada sem compressão.
async function jersey(el, studio = false) {
  const T = THREE,
    bytes = Uint8Array.from(atob(window.shirtData), (c) => c.charCodeAt(0));
  const view = new DataView(bytes.buffer),
    n = view.getUint32(12, true),
    start = n + 28;
  if (view.getUint32(0, true) !== 0x46546c67) throw Error("GLB inválido");
  const data = JSON.parse(new TextDecoder().decode(bytes.subarray(20, 20 + n)));
  const mesh = data.meshes[0].primitives[0],
    geo = new T.BufferGeometry();
  function read(i, size) {
    const a = data.accessors[i],
      b = data.bufferViews[a.bufferView],
      Type = a.componentType === 5126 ? Float32Array : Uint16Array;
    return new T.BufferAttribute(
      new Type(bytes.buffer, start + (b.byteOffset || 0) + (a.byteOffset || 0), size * a.count),
      size,
    );
  }
  geo.setAttribute("position", read(mesh.attributes.POSITION, 3));
  geo.setAttribute("normal", read(mesh.attributes.NORMAL, 3));
  geo.setAttribute("uv", read(mesh.attributes.TEXCOORD_0, 2));
  geo.setIndex(read(mesh.indices, 1));
  geo.center();
  const b = data.bufferViews[data.images[0].bufferView],
    url = URL.createObjectURL(
      new Blob([bytes.slice(start + b.byteOffset, start + b.byteOffset + b.byteLength)], {
        type: "image/jpeg",
      }),
    );
  let normal;
  try {
    normal = await new T.TextureLoader().loadAsync(url);
  } finally {
    URL.revokeObjectURL(url);
  }
  normal.flipY = false;
  normal.wrapS = normal.wrapT = T.RepeatWrapping;
  normal.repeat.set(8, 8);
  const tex = document.createElement("canvas");
  tex.width = tex.height = 2048;
  const c = tex.getContext("2d");
  c.fillStyle = "#183465";
  c.fillRect(0, 0, 2048, 2048);
  c.fillStyle = "#537ac0";
  c.fillRect(0, 1868, 1600, 13);
  c.fillRect(0, 1985, 1024, 14);
  const logo = new Image();
  logo.src = document.querySelector(".brand img").src;
  await logo.decode();
  // A imagem de perfil tem um brilho neutro. Use apenas o símbolo colorido
  // como máscara da estampa, sem somar a luminosidade do fundo ao tecido.
  const mark = document.createElement("canvas");
  mark.width = mark.height = 278;
  const ink = mark.getContext("2d");
  ink.drawImage(logo, 0, 0, 278, 278);
  const pixels = ink.getImageData(0, 0, 278, 278),
    rgba = pixels.data;
  for (let i = 0; i < rgba.length; i += 4) {
    const r = rgba[i],
      g = rgba[i + 1],
      b = rgba[i + 2];
    const chroma = Math.max(r, g, b) - Math.min(r, g, b);
    rgba[i + 3] = Math.min(255, Math.max(0, (chroma - 28) * 8));
  }
  ink.putImageData(pixels, 0, 0);
  // Contorno de impressão fino e sólido, restrito ao desenho.
  const edge = document.createElement("canvas");
  edge.width = edge.height = 278;
  const outline = edge.getContext("2d");
  for (let i = 0; i < 12; i++)
    outline.drawImage(mark, 2.5 * Math.cos((i * Math.PI) / 6), 2.5 * Math.sin((i * Math.PI) / 6));
  outline.globalCompositeOperation = "source-in";
  outline.fillStyle = "#ffffff";
  outline.fillRect(0, 0, 278, 278);
  c.drawImage(edge, 381, 225);
  c.drawImage(mark, 381, 225);
  c.globalCompositeOperation = "source-over";
  c.fillStyle = "white";
  c.textAlign = "center";
  c.font = "bold 102px Manrope";
  c.fillText("SERIGRAFF", 520, 620);
  c.font = "bold 34px Manrope";
  c.fillText("U N I F O R M E S", 520, 690);
  c.fillText("SERIGRAFF", 1536, 338);
  const map = new T.CanvasTexture(tex);
  map.flipY = false;
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  const cloth = new T.MeshStandardMaterial({
    map,
    normalMap: normal,
    normalScale: new T.Vector2(0.64, -0.64),
    side: T.DoubleSide,
    roughness: 0.7,
  });
  const top = new T.Mesh(geo, cloth),
    scene = new T.Scene(),
    camera = new T.OrthographicCamera(-0.345, 0.345, 0.345, -0.345, 0.01, 10);
  camera.position.z = 2;
  scene.add(top, new T.AmbientLight(0xffffff, 1.12));
  for (const [x, y, z, p, col] of [
    [-4, 5, 3, 2.4, 0xffffff],
    [4, 3, -3, 3.2, studio ? 0xffffff : 0xc4ddff],
    [-4, 1, -3, 6, 0xd1deff],
    [3, 2, 4, 0.85, 0xffffff],
  ]) {
    const light = new T.DirectionalLight(col, p);
    light.position.set(x, y, z);
    scene.add(light);
  }
  const renderer = new T.WebGLRenderer({ canvas: el, alpha: true, antialias: true });
  const size = Math.min(1280, Math.max(640, el.clientWidth * 2));
  renderer.setSize(size, size, false);
  return {
    draw(y, roll) {
      top.rotation.set(0.075, y, roll, "ZXY");
      renderer.render(scene, camera);
    },
  };
}
