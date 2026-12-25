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
  function threadMap() {
    const tex = document.createElement("canvas");
    tex.width = 1024;
    tex.height = 512;
    const c = tex.getContext("2d");
    c.fillStyle = "#ddd";
    c.fillRect(0, 0, 1024, 512);
    for (const d of [-1, 1])
      for (let j = -250; j < 780; j += 3) {
        c.strokeStyle = j % 2 ? "#ffffff80" : "#33333350";
        c.beginPath();
        c.moveTo(0, j);
        c.lineTo(1024, j + d * 192);
        c.stroke();
      }
    const t = new T.CanvasTexture(tex);
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.repeat.set(2, 1);
    t.anisotropy = 4;
    return t;
  }
  function reels(root) {
    const map = threadMap(),
      ivory = mat(0xf4eee1),
      inner = mat(0x514841),
      items = [];
    const shadow = document.createElement("canvas");
    shadow.width = shadow.height = 128;
    const ctx = shadow.getContext("2d"),
      gradient = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
    gradient.addColorStop(0, "rgba(12,30,68,.36)");
    gradient.addColorStop(1, "rgba(12,30,68,0)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 128, 128);
    const shade = new T.MeshBasicMaterial({
      map: new T.CanvasTexture(shadow),
      transparent: true,
      depthWrite: false,
    });
    const path = [
      [0.39, -0.85],
      [0.46, -0.81],
      [0.475, -0.73],
      [0.457, -0.5],
      [0.46, -0.15],
      [0.46, 0.24],
      [0.443, 0.65],
      [0.43, 0.78],
      [0.402, 0.82],
      [0.15, 0.85],
    ].map(([x, y]) => new T.Vector2(x, y));
    for (const [i, col] of [0xef5936, 0x2459cb, 0x13a483].entries()) {
      const reel = new T.Group();
      items.push(reel);
      root.add(reel);
      reel.position.set((i - 1) * 1.17, i === 1 ? 0.16 : -0.09, i === 1 ? 0.39 : -0.1);
      const ground = add(
        root,
        new T.PlaneGeometry(1.52, 0.97),
        shade,
        (i - 1) * 1.03,
        -0.885,
        reel.position.z,
      );
      ground.rotation.x = -Math.PI / 2;
      reel.scale.setScalar(i === 1 ? 1.06 : 0.82);
      reel.rotation.z = [0.21, -0.1, -0.25][i];
      add(
        reel,
        new T.LatheGeometry(path, 80),
        mat(col, { map, bumpMap: map, bumpScale: 0.018, roughness: 0.52 }),
      );
      for (const sign of [-1, 1]) {
        const disk = add(reel, new T.CylinderGeometry(0.51, 0.51, 0.068, 64), ivory, 0, sign * 0.858);
        const rim = add(reel, new T.TorusGeometry(0.49, 0.024, 10, 64), ivory, 0, sign * 0.88);
        rim.rotation.x = Math.PI / 2;
        add(reel, new T.CylinderGeometry(0.116, 0.116, 0.014, 48), inner, 0, sign * 0.897);
        add(reel, new T.CylinderGeometry(0.045, 0.045, 0.014, 28), mat(col), 0.29, sign * 0.897);
      }
    }
    const curve = new T.CatmullRomCurve3(
      [
        [-0.44, -0.31, 0.53],
        [-0.35, -0.43, 0.93],
        [0.47, -0.78, 1.05],
        [0.7, -0.95, 0.8],
        [0.04, -1.08, 0.63],
        [-1.21, -0.81, 0.84],
        [-1.73, -0.79, 1.04],
        [-1.3, -1.07, 1.12],
        [0.7, -1.04, 1.28],
        [1.98, -0.84, 0.95],
      ].map((p) => new T.Vector3(...p)),
    );
    const line = add(root, new T.TubeGeometry(curve, 200, 0.014, 8, false), mat(0x265bc5));
    return (t, turn) => {
      root.rotation.x = 0.28;
      root.position.y = 0.13;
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
