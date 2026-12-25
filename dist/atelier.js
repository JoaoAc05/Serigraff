// As cenas só usam a GPU quando entram em vista ou mudam de posição.
(() => {
  if (!window.THREE) return;
  const T = THREE;
  const mat = (color, props = {}) => new T.MeshStandardMaterial({ color, roughness: 0.62, ...props });
  function add(parent, g, m, x = 0, y = 0, z = 0) {
    const obj = new T.Mesh(g, m);
    obj.position.set(x, y, z);
    parent.add(obj);
    return obj;
  }
  // Uma textura contínua para os três carretéis. As voltas terminam na
  // mesma altura em que começam, evitando uma emenda durante a rotação.
  function threadMap() {
    const canvas = document.createElement("canvas");
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#999";
    ctx.fillRect(0, 0, 1024, 512);
    let seed = 27;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }

    for (let layer = 0; layer < 6; layer++) {
      const phase = layer * 2.4;
      const lift = layer < 2 ? 3 : 23 + layer * 3;
      for (let y = -48; y < 562; y += 2.8 + random() * 2) {
        ctx.beginPath();
        for (let x = 0; x <= 1024; x += 16) {
          const angle = (x * Math.PI) / 512 + phase;
          ctx.lineTo(x, y + lift * Math.sin(angle) + 1.6 * Math.cos(angle * 3));
        }
        ctx.lineWidth = 3.1;
        ctx.strokeStyle = "rgba(12,14,32,.63)";
        ctx.stroke();
        ctx.lineWidth = 1.55;
        ctx.strokeStyle = "rgba(255,255,255," + (0.48 + random() * 0.5) + ")";
        ctx.stroke();
      }
    }
    const edge = ctx.createLinearGradient(0, 0, 0, 512);
    for (const [stop, opacity] of [[0, 0.8], [0.07, 0], [0.93, 0], [1, 0.8]]) {
      edge.addColorStop(stop, "rgba(0,0,0," + opacity + ")");
    }
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, 1024, 512);
    const map = new T.CanvasTexture(canvas);
    map.wrapS = T.RepeatWrapping;
    map.anisotropy = 4;
    return map;
  }

  // Etiqueta anular com o centro vazado para o eixo.
  function reelLabel(color) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 512;
    const ctx = canvas.getContext("2d");
    ctx.translate(256, 256);
    ctx.fillStyle = "#faf7ee";
    ctx.fillRect(-256, -256, 512, 512);
    for (const [radius, width, ink] of [[238, 28, color], [210, 5, "#102646"], [90, 12, color]]) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.arc(0, 0, radius, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.fillStyle = "#102646";
    ctx.font = "bold 55px Arial, sans-serif";
    ctx.textAlign = "center";
    for (let side = 0; side < 2; side++) {
      ctx.save();
      ctx.rotate(-1.16);
      for (const letter of "SERIGRAFF") {
        ctx.fillText(letter, 0, -131);
        ctx.rotate(0.29);
      }
      ctx.restore();
      ctx.fillStyle = color;
      ctx.fillRect(122, -10, 64, 20);
      ctx.fillStyle = "#102646";
      ctx.rotate(Math.PI);
    }
    const map = new T.CanvasTexture(canvas);
    map.colorSpace = T.SRGBColorSpace;
    map.anisotropy = 8;
    return mat(0xffffff, { map, roughness: 0.75 });
  }

  function reels(root) {
    const map = threadMap();
    const items = [];
    const ivory = mat(0xd3cabb, { roughness: 0.45 });
    const inner = mat(0x35291f);
    const lathe = (profile) =>
      new T.LatheGeometry(profile.map(([r, y]) => new T.Vector2(r, y)), 96);

    // Perfil torneado com bordas arredondadas, flange e tubo oco.
    const yarn = lathe(Array.from({ length: 101 }, (_, index) => {
      const v = index / 100;
      const shoulder = Math.pow(Math.abs(2 * v - 1), 18);
      const radius = 0.474 - 0.034 * v - 0.053 * shoulder + 0.002 * Math.sin(index * 1.7);
      return [radius, 1.66 * v - 0.83];
    }));
    const cap = lathe([
      [0.105, 0.817], [0.48, 0.817], [0.508, 0.824], [0.515, 0.837],
      [0.515, 0.873], [0.509, 0.886], [0.493, 0.892], [0.122, 0.892],
      [0.105, 0.878], [0.105, 0.817],
    ]);
    const core = lathe([[0.105, 0.82], [0.105, -0.82]]);
    const label = new T.RingGeometry(0.125, 0.476, 96);
    const trim = new T.TorusGeometry(0.514, 0.009, 8, 96);
    const shadow = document.createElement("canvas");
    shadow.width = shadow.height = 128;
    const ctx = shadow.getContext("2d"),
      gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "rgba(12,30,68,.55)");
    gradient.addColorStop(1, "rgba(12,30,68,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
    const shade = new T.MeshBasicMaterial({
      map: new T.CanvasTexture(shadow),
      transparent: true,
      depthWrite: false,
    });
    const plane = new T.PlaneGeometry(1.68, 1.5);
    for (const [i, col] of [0xff6035, 0x276bed, 0x12bb94].entries()) {
      const reel = new T.Group();
      items.push(reel);
      root.add(reel);
      const scale = i === 1 ? 1.06 : 0.82;
      const tilt = [0.17, -0.085, -0.19][i];
      const height = 0.89 * Math.cos(tilt) + 0.51 * Math.abs(Math.sin(tilt));
      reel.position.set((i - 1) * 1.17, height * scale - 0.88, i === 1 ? 0.39 : -0.1);
      reel.scale.setScalar(scale);
      reel.rotation.z = tilt;

      const x = reel.position.x + 0.89 * scale * Math.sin(tilt);
      const ground = add(root, plane, shade, x, -0.89, reel.position.z);
      ground.rotation.x = -Math.PI / 2;
      ground.scale.setScalar(scale);

      const thread = mat(col, { map, bumpMap: map, bumpScale: 0.009, roughness: 0.37 });
      const band = mat(col);
      const print = reelLabel("#" + col.toString(16).padStart(6, "0"));
      add(reel, yarn, thread);
      add(reel, core, inner);
      for (const sign of [-1, 1]) {
        const end = new T.Group();
        end.rotation.x = sign === 1 ? 0 : Math.PI;
        reel.add(end);
        add(end, cap, ivory);
        add(end, trim, band, 0, 0.855).rotation.x = Math.PI / 2;
        add(end, label, print, 0, 0.894).rotation.x = -Math.PI / 2;
      }
    }
    const curve = new T.CatmullRomCurve3(
      [
        [-0.46, -0.31, 0.52],
        [-0.53, -0.53, 0.87],
        [-0.74, -0.88, 0.99],
        [-1.48, -0.88, 0.65],
        [-1.78, -0.88, 0.78],
        [-1.49, -0.88, 1.16],
        [-0.69, -0.88, 1.13],
        [0.53, -0.88, 1.02],
        [1.23, -0.88, 0.58],
        [1.82, -0.88, 0.68],
      ].map((p) => new T.Vector3(...p)),
    );
    const line = add(root, new T.TubeGeometry(curve, 200, 0.014, 8, false), mat(0x265bc5));
    return (t, turn) => {
      root.rotation.x = 0.36;
      root.position.y = 0.231;
      items.forEach((v, i) => (v.rotation.y = t * (i === 1 ? 8 : -5) + turn));
      line.geometry.setDrawRange(0, 48 * Math.floor(60 + 140 * t));
    };
  }
  function mark(root) {
    const path = new T.Shape();
    path.moveTo(0.54, 0.79);
    path.bezierCurveTo(0.12, 1.14, -0.69, 1.04, -0.69, 0.41);
    path.bezierCurveTo(-0.69, -0.2, 0.25, -0.08, 0.25, -0.44);
    path.bezierCurveTo(0.25, -0.67, -0.09, -0.69, -0.35, -0.49);
    path.bezierCurveTo(-0.6, -0.31, -0.83, -0.65, -0.53, -0.85);
    path.bezierCurveTo(-0.04, -1.19, 0.7, -1.01, 0.7, -0.39);
    path.bezierCurveTo(0.7, 0.23, -0.24, 0.16, -0.24, 0.46);
    path.bezierCurveTo(-0.24, 0.66, 0.04, 0.69, 0.3, 0.48);
    path.bezierCurveTo(0.53, 0.32, 0.77, 0.61, 0.54, 0.79);
    const geo = new T.ExtrudeGeometry(path, {
      depth: 0.18,
      bevelThickness: 0.047,
      bevelSize: 0.04,
      bevelSegments: 8,
      curveSegments: 36,
    });
    geo.center();
    const coords = geo.attributes.position,
      colors = [];
    for (let i = 0; i < coords.count; i++) {
      const x = coords.getX(i),
        y = coords.getY(i),
        tone = new T.Color(0x2455de);
      if (y > 0.34)
        tone.lerp(
          new T.Color(0xf43228).lerp(new T.Color(0xffc513), Math.max(0, x + 0.4)),
          Math.min(1, (y - 0.34) * 2),
        );
      if (y < -0.25)
        tone.lerp(
          new T.Color(0x0ba66b).lerp(new T.Color(0xcad531), Math.max(0, x)),
          Math.min(1, (-y - 0.25) * 1.65),
        );
      colors.push(tone.r, tone.g, tone.b);
    }
    geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    add(root, geo, mat(0xffffff, { vertexColors: true, metalness: 0.22, roughness: 0.32 }));
    return (t, turn) => root.rotation.set(0.08, t * 1.45 - 0.72 + turn, -0.09);
  }
  function init(box) {
    const canvas = box.querySelector("canvas"),
      isMark = box.id === "symbol";
    let renderer;
    try {
      renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
      const scene = new T.Scene(),
        cam = new T.OrthographicCamera(-2.1, 2.1, 1.46, -1.46, 0.1, 18),
        root = new T.Group();
      cam.position.z = 7;
      scene.add(root, new T.HemisphereLight(0xffffff, 0xc6d5fa, 1.55));
      for (const [x, y, z, i] of [
        [-4, 5, 4, 2.1],
        [3, 1, 2, 0.72],
        [3, 3, -3, 2.5],
      ]) {
        const l = new T.DirectionalLight(0xffffff, i);
        l.position.set(x, y, z);
        scene.add(l);
      }
      const transform = isMark ? mark(root) : reels(root);
      let turn = 0,
        last,
        live = true;
      function progress(rect) {
        return (innerHeight - rect.top) / (innerHeight * 0.78 + rect.height * 0.45);
      }
      const schedule = motion.watch(box, progress, (t, rect) => {
        if (!live) return;
        const width = Math.min(1050, Math.round(rect.width * Math.min(devicePixelRatio, 2)));
        if (canvas.width !== width) renderer.setSize(width, Math.round((width * 2.92) / 4.2), false);
        transform(t, turn);
        renderer.render(scene, cam);
        box.classList.add("loaded");
      });
      canvas.onpointerdown = (e) => {
        last = e.clientX;
        canvas.setPointerCapture(e.pointerId);
      };
      canvas.onpointermove = (e) => {
        if (last != null) {
          turn += (e.clientX - last) * 0.018;
          last = e.clientX;
          schedule();
        }
      };
      canvas.onlostpointercapture = () => (last = null);
      canvas.onkeydown = (e) => {
        if (["ArrowRight", "ArrowLeft"].includes(e.key)) {
          e.preventDefault();
          turn += e.key === "ArrowRight" ? 0.4 : -0.4;
          schedule();
        }
      };
      canvas.addEventListener("webglcontextlost", () => {
        live = false;
        box.classList.remove("loaded");
      });
    } catch {
      renderer?.dispose();
      box.classList.remove("loaded");
    }
  }
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          observer.unobserve(e.target);
          init(e.target);
        }
      }),
    { rootMargin: "220px" },
  );
  document.querySelectorAll(".exhibit").forEach((e) => observer.observe(e));
})();
