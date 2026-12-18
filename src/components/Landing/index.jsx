"use client";
import { useEffect, useRef, useState } from "react";
import { FIRST_NAME, LAST_NAME, LOCATION, SITE_NAME } from "@/data/site";
import styles from "./style.module.css";

import { mountPortrait } from "./particles";

export default function Landing({ entering }) {
  const photo = useRef(null);
  const particles = useRef(null);
  const [ready, setReady] = useState(false);
  const [mix, setMix] = useState(46);

  useEffect(() => {
    if (entering) return;
    return mountPortrait(photo.current, particles.current, () => setReady(true));
  }, [entering]);

  return (
    <section className={styles.landing}>
      <div className={styles.portrait} aria-hidden="true"
        style={{ "--edge": (118 - mix * 1.36) + "%" }}>
        <canvas ref={photo} width="900" height="900" className={styles.photo} />
        <canvas ref={particles} width="900" height="900" className={styles.particles} />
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
