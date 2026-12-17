"use client";
import { useEffect, useRef, useState } from "react";
import { FIRST_NAME, LAST_NAME, LOCATION, SITE_NAME } from "@/data/site";
import styles from "./style.module.css";

// Sample the existing studio portrait once. Only the masks move during interaction.
function paintPortrait(photo, letters, image) {
  const size = photo.width;
  const ctx = photo.getContext("2d");
  const ink = letters.getContext("2d");
  if (!ctx || !ink) return false;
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

  ink.clearRect(0, 0, size, size);
  ink.font = "10px monospace";
  ink.textBaseline = "middle";
  const glyphs = ".:01+*#%@";
  for (let y = 5; y < size; y += 10) {
    for (let x = 3; x < size; x += 7) {
      const i = (y * size + x) * 4;
      if (pixels[i + 3] < 100) continue;
      const light = pixels[i] / 255;
      const noise = Math.abs(Math.sin(x * 13 + y * 7) * 43758.54) % 1;
      const glyph = glyphs[Math.floor((light * 0.7 + noise * 0.3) * glyphs.length)];
      ink.fillStyle = light > 0.67 ? "#ffc68d" : "#f38c48";
      ink.globalAlpha = 0.30 + light * 0.52 + noise * 0.18;
      ink.fillText(glyph, x, y);
      if (noise > 0.94) {
        ink.globalAlpha *= 0.8;
        ink.fillText(glyph, x + (noise - 0.94) * size * 3, y + 12 * Math.sin(x));
      }
    }
  }
  return true;
}

export default function Landing() {
  const photo = useRef(null);
  const letters = useRef(null);
  const [ready, setReady] = useState(false);
  const [mix, setMix] = useState(40);

  useEffect(() => {
    const image = new Image();
    image.onload = () => {
      setReady(paintPortrait(photo.current, letters.current, image));
    };
    image.src = "/images/portrait.jpg";
    return () => { image.onload = null; };
  }, []);

  function reveal(event) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = event.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--x", (event.clientX - rect.left) + "px");
    el.style.setProperty("--y", (event.clientY - rect.top) + "px");
    el.style.setProperty("--radius", "90px");
  }

  return (
    <section className={styles.landing}>
      <div className={styles.portrait} aria-hidden="true"
        style={{ "--edge": (118 - mix * 1.36) + "%" }}
        onPointerMove={reveal}
        onPointerLeave={e => e.currentTarget.style.removeProperty("--radius")}>
        <canvas ref={photo} width="900" height="900" className={styles.photo} />
        <canvas ref={letters} width="900" height="900" className={styles.letters} />
      </div>
      <div className={styles.controls}>
        <p className={styles.location}><span />Based in {LOCATION}</p>
        {ready && (
          <label className={styles.blend}>
            Human
            <input type="range" min="0" max="100" value={mix}
              aria-label="Portrait effect" aria-valuetext={mix + "% machine"}
              style={{ "--fill": mix + "%" }}
              onChange={event => setMix(Number(event.target.value))} />
            Machine
          </label>
        )}
      </div>
      <p className={styles.description}>
        Full-Stack <span className="serif">Engineer</span><br />
        building with AI <span aria-hidden="true">↗</span>
      </p>
      <h1 className={styles.name} aria-label={SITE_NAME}>
        {FIRST_NAME} <span>{LAST_NAME}</span>
      </h1>
    </section>
  );
}
