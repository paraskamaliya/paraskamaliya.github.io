"use client";
import { useEffect, useRef, useState } from "react";
import styles from "./style.module.css";

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

function timeAgo(iso) {
  const seconds = (new Date(iso).getTime() - Date.now()) / 1000;
  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [unit, size] of units) {
    if (Math.abs(seconds) >= size) return rtf.format(Math.round(seconds / size), unit);
  }
  return "just now";
}

// 0 = no contributions, 1–4 = relative intensity against the busiest day.
function level(count, max) {
  if (count === 0) return 0;
  return Math.min(4, Math.ceil((count / max) * 4));
}

export default function GitHubActivity() {
  const [data, setData] = useState(null);
  const [failed, setFailed] = useState(false);
  const scroller = useRef(null);

  useEffect(() => {
    let cancelled = false;
    // Static file written at build time by scripts/fetch-github.mjs.
    fetch("/github-activity.json")
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((json) => !cancelled && setData(json))
      .catch(() => !cancelled && setFailed(true));
    return () => {
      cancelled = true;
    };
  }, []);

  // On narrow screens the calendar scrolls sideways: start at the most recent weeks.
  useEffect(() => {
    if (scroller.current) scroller.current.scrollLeft = scroller.current.scrollWidth;
  }, [data]);

  // GitHub being down shouldn't leave a broken section on the page.
  if (failed) return null;

  const calendar = data?.calendar;
  const max = calendar ? Math.max(1, ...calendar.weeks.flat().map((d) => d.count)) : 1;

  return (
    <section className={styles.section} aria-busy={!data}>
      <div className={styles.inner}>
        <div className={styles.head}>
          <h2 className={`${styles.title} serif`}>Building in public</h2>
          {data && (
            <a
              className={styles.profile}
              href={`https://github.com/${data.username}`}
              target="_blank"
              rel="noreferrer"
            >
              @{data.username} on GitHub ↗
            </a>
          )}
        </div>

        {calendar && (
          <div className={styles.calendarBlock}>
            <p className={styles.total}>
              <strong>{calendar.total.toLocaleString()}</strong> contributions in the last year
            </p>
            <div className={styles.scroller} ref={scroller}>
              <div className={styles.grid} role="img" aria-label={`${calendar.total} contributions in the last year`}>
                {calendar.weeks.map((week, wi) => (
                  <div key={wi} className={styles.week}>
                    {week.map((day) => (
                      <span
                        key={day.date}
                        className={styles.day}
                        data-level={level(day.count, max)}
                        title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <ul className={styles.repos}>
          {data
            ? data.repos.map((repo) => (
                <li key={repo.name}>
                  <a className={styles.repo} href={repo.url} target="_blank" rel="noreferrer">
                    <div className={styles.repoTop}>
                      <h3>{repo.name}</h3>
                      <span className={styles.when}>{timeAgo(repo.pushedAt)}</span>
                    </div>
                    {repo.lastCommit ? (
                      <p className={styles.commit}>
                        <span className={styles.commitLabel}>Latest commit</span>
                        {repo.lastCommit.message}
                      </p>
                    ) : (
                      repo.description && <p className={styles.commit}>{repo.description}</p>
                    )}
                    {repo.language && (
                      <p className={styles.lang}>
                        <span
                          className={styles.langDot}
                          style={repo.languageColor ? { background: repo.languageColor } : undefined}
                        />
                        {repo.language}
                      </p>
                    )}
                  </a>
                </li>
              ))
            : [0, 1, 2, 3].map((i) => (
                <li key={i}>
                  <div className={`${styles.repo} ${styles.skeleton}`} />
                </li>
              ))}
        </ul>
      </div>
    </section>
  );
}
