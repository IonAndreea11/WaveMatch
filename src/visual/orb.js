function cssVar(name) {
  return getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
}

export function initOrb(container) {
  const canvas = document.createElement("canvas");
  container.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  let dpr = window.devicePixelRatio || 1;

  function resize() {
    dpr = window.devicePixelRatio || 1;
    const w = container.clientWidth;
    const h = container.clientHeight;

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  window.addEventListener("resize", resize);
  resize();

  let audioEnergy = 0;
  let time = 0;

  function buildRingPath(cx, cy, outerRadius, innerRadius, deform, points) {
    ctx.beginPath();

    for (let i = 0; i <= points; i++) {
      const a = (i / points) * Math.PI * 2;
      const phase = time * 0.9;

      const wobble =
        (Math.sin(a * 3 + phase) * 0.6 +
          Math.sin(a * 7 - phase * 1.2) * 0.4 +
          Math.sin(a * 11 + phase * 0.7) * 0.2) *
        deform;

      const r = outerRadius + wobble;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;

      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }

    for (let i = points; i >= 0; i--) {
      const a = (i / points) * Math.PI * 2;
      const phase = time * 0.9;

      const wobble =
        (Math.sin(a * 3 + phase) * 0.6 +
          Math.sin(a * 7 - phase * 1.2) * 0.4 +
          Math.sin(a * 11 + phase * 0.7) * 0.2) *
        deform;

      const r = innerRadius + wobble * 0.55;
      const x = cx + Math.cos(a) * r;
      const y = cy + Math.sin(a) * r;

      ctx.lineTo(x, y);
    }

    ctx.closePath();
  }

  function draw() {
    time += 0.01;

    const w = canvas.width / dpr;
    const h = canvas.height / dpr;
    ctx.clearRect(0, 0, w, h);

    const cx = w / 2;
    const cy = h / 2;

    const baseRadius = Math.min(w, h) * 0.28;
    const thickness = baseRadius * 0.18;

    const pulse = 1 + audioEnergy * 0.05;
    const outerRadius = baseRadius * pulse;
    const innerRadius = outerRadius - thickness;

    const deform = 8 + audioEnergy * 14;
    const points = 180;

    const purple = cssVar("--circle-color");
    const accent = cssVar("--circle-color-hover");

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.shadowBlur = 120;
    ctx.shadowColor = purple;
    ctx.fillStyle = purple + "22";

    buildRingPath(cx, cy, outerRadius, innerRadius, deform, points);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.shadowBlur = 60;
    ctx.shadowColor = accent;

    const grad = ctx.createRadialGradient(
      cx,
      cy,
      innerRadius,
      cx,
      cy,
      outerRadius,
    );

    grad.addColorStop(0, "rgba(0,0,0,0)");
    grad.addColorStop(0.4, purple + "55");
    grad.addColorStop(0.1, accent + "99");
    grad.addColorStop(1, "rgba(0,0,0,0)");

    ctx.fillStyle = grad;

    buildRingPath(cx, cy, outerRadius, innerRadius, deform * 0.85, points);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.shadowBlur = 20;
    ctx.shadowColor = accent;
    ctx.fillStyle = accent + "66";

    buildRingPath(cx, cy, outerRadius, innerRadius, deform * 0.6, points);
    ctx.fill();
    ctx.restore();

    requestAnimationFrame(draw);
  }

  draw();

  return {
    setEnergy(value) {
      audioEnergy = Math.min(1, Math.max(0, value));
    },
  };
}
