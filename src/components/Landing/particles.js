function paintPortrait(photo, image) {
  const size = photo.width;
  const ctx = photo.getContext("2d");

  if (!ctx) return false;
  ctx.drawImage(image, 205, 110, 690, 690, 0, 0, size, size);
  const frame = ctx.getImageData(0, 0, size, size);
  const pixels = frame.data;
  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i], g = pixels[i + 1], b = pixels[i + 2];
    // Key out the pale beige backdrop while retaining warm skin highlights.
    const x = (i / 4) % size;
    const y = Math.floor(i / 4 / size);
    const insideFace = ((x - 450) / 135) ** 2 + ((y - 270) / 139) ** 2 < 1;
    const threshold = y < 202 ? 192 : 207;
    if (!insideFace) pixels[i + 3] = (threshold - Math.min(g, b + 10)) * 8;
    const luma = (0.3 * r + 0.6 * g + 0.1 * b - 12) * 1.12;
    const tone = y < 150 ? Math.min(luma, 105) : luma;
    pixels[i] = tone * 1.03;
    pixels[i + 1] = tone;
    pixels[i + 2] = tone * 0.97;
  }
  ctx.putImageData(frame, 0, 0);

  return pixels;
}

// Approximate the head and shoulders with curved surfaces in the 900px crop.
// Keep depth small around the seam so the cloud aligns with the photograph.
function sampleCloud(pixels, step) {
  const bands = Array.from({ length: 32 }, (_, i) => ({
    color: 'rgb(' + [104 + i * 5, 44 + i * 6, 20 + i * 5].join(',') + ')',
    points: [],
  }));
  for (let y = 2; y < 900; y += step) {
    for (let x = 2; x < 900; x += step) {
      const i = (y * 900 + x) * 4;
      if (pixels[i + 3] < 120) continue;
      const light = pixels[i] / 255;
      const seed = Math.abs(Math.sin(x * 13 + y * 7) * 43758.54) % 1;
      const face = 1 - ((x - 450) / 166) ** 2 - ((y - 263) / 205) ** 2;
      const z = Math.sqrt(Math.max(0, face)) * 85 + 32 * light - 36;
      const dust = seed > .972;
      const angle = seed * 1000;
      const reach = dust ? 140 * Math.sin(y) : 0;
      const band = Math.min(31, Math.floor(light * 32 + seed * 5));
      bands[band].points.push({
        x: x + reach * Math.cos(angle), y: y + reach * Math.sin(angle),
        z: dust ? z + 160 * Math.sin(angle) : z,
        size: step * (.32 + light * .57 + seed * .26),
        dx: Math.cos(angle) * (80 + seed * 320),
        dy: Math.sin(angle) * (80 + seed * 320),
      });
    }
  }
  return bands;
}

export function mountPortrait(photo, canvas, ready) {
  const image = new Image();
  const host = canvas.parentElement;
  const hero = host.parentElement;
  const ctx = canvas.getContext("2d");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let bands, frame, start, last, visible = true;
  let yaw = 0, pitch = 0, targetX = 0, targetY = 0;
  let focus = 0, hovering = false, px = 0, py = 0;
  let ripple = -Infinity, rx = 0, ry = 0;

  function wake() {
    if (bands && visible && !frame) frame = requestAnimationFrame(draw);
  }

  function point(event) {
    const box = host.getBoundingClientRect();
    px = (event.clientX - box.left) * 900 / box.width;
    py = (event.clientY - box.top) * 900 / box.height;
    targetX = Math.max(-1, Math.min(1, (px - 450) / 450));
    targetY = Math.max(-1, Math.min(1, (py - 450) / 450));
    hovering = event.target.closest("label") === null;
    wake();
  }

  function reset() {
    hovering = false;
    targetX = targetY = 0;
    wake();
  }

  function pulse(event) {
    point(event);
    rx = px;
    ry = py;
    ripple = performance.now();
  }

  function draw(now) {
    frame = 0;
    const reduced = motion.matches;
    const ease = 1 - Math.exp(-Math.max(1, now - last) / 85);
    last = now;
    yaw = reduced ? 0 : yaw + (targetX - yaw) * ease;
    pitch = reduced ? 0 : pitch + (targetY - pitch) * ease;
    focus = reduced ? 0 : focus + (Number(hovering) - focus) * ease;
    const intro = reduced ? 0 : Math.max(0, 1 - (now - start) / 1500);
    const scroll = reduced ? 0 : Math.min(1, Math.max(0,
      -hero.getBoundingClientRect().top / hero.offsetHeight));
    const spread = intro ** 3 + scroll ** 2;
    const age = now - ripple;
    const wave = !reduced && age >= 0 && age < 950;
    const style = host.style;
    style.setProperty("--yaw", yaw * 10 + "deg");
    style.setProperty("--pitch", pitch * -8 + "deg");
    style.setProperty("--x", px / 9 + "%");
    style.setProperty("--y", py / 9 + "%");
    style.setProperty("--radius", focus * host.clientWidth * .13 + "px");
    photo.style.opacity = (1 - intro ** 2) * (1 - scroll);
    ctx.clearRect(0, 0, 900, 900);
    ctx.globalAlpha = 1 - scroll;
    for (const { color, points } of bands) {
      ctx.fillStyle = color;
      for (const p of points) {
        let x = p.x + yaw * p.z * .18 + p.dx * spread;
        let y = p.y + pitch * p.z * .14 + p.dy * spread;
        if (focus > .01) {
          const dx = x - px, dy = y - py;
          const force = focus * Math.max(0, 1 - (dx*dx + dy*dy) / 22500) ** 2;
          x += dx * force;
          y += dy * force;
        }
        if (wave) {
          const dx = x - rx, dy = y - ry;
          const distance = Math.sqrt(dx*dx + dy*dy);
          const ring = Math.max(0, 1 - Math.abs(distance - age * .92) / 66);
          const push = 36 * ring ** 2 * (1 - age / 950) / Math.max(distance, 1);
          x += dx * push;
          y += dy * push;
        }
        ctx.fillRect(x, y, p.size, p.size);
      }
    }
    if (!reduced && (intro || wave || age < 0 || Math.abs(targetX - yaw) +
      Math.abs(targetY - pitch) + Math.abs(Number(hovering) - focus) > .002)) wake();
  }

  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
    else {
      cancelAnimationFrame(frame);
      frame = 0;
    }
  });
  image.onload = () => {
    const pixels = paintPortrait(photo, image);
    if (!pixels || !ctx) return;
    bands = sampleCloud(pixels, host.clientWidth < 600 ? 5 : 4);
    start = last = performance.now();
    observer.observe(host);
    ready();
    wake();
  };
  image.src = "/images/portrait.jpg";
  const events = [
    [hero, "pointermove", point], [hero, "pointerleave", reset],
    [hero, "pointercancel", reset], [host, "pointerdown", pulse],
    [host, "pointerup", e => { if (e.pointerType !== "mouse") reset(); }],
    [window, "scroll", wake], [motion, "change", wake],
  ];
  for (const [el, type, fn] of events) el.addEventListener(type, fn);
  return () => {
    image.onload = null;
    observer.disconnect();
    cancelAnimationFrame(frame);
    for (const [el, type, fn] of events) el.removeEventListener(type, fn);
  };
}
