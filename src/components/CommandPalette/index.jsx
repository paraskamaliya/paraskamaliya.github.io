"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { EMAIL, GITHUB_USERNAME, LINKEDIN_URL, RESUME_URL } from "@/data/site";
import styles from "./style.module.css";

// Anything can open the palette with: window.dispatchEvent(new Event(OPEN_EVENT))
export const OPEN_EVENT = "open-command-palette";

// Clipboard API first; the old execCommand route covers browsers/iframes that block it.
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const el = document.createElement("textarea");
    el.value = text;
    el.setAttribute("readonly", "");
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    el.remove();
    return ok;
  }
}

function buildCommands(router) {
  const go = (href) => () => router.push(href);
  const open = (url) => () => window.open(url, "_blank", "noopener,noreferrer");

  const commands = [
    { id: "home", group: "Navigate", label: "Home", hint: "/", run: go("/") },
    { id: "work", group: "Navigate", label: "Work", hint: "/work", run: go("/work") },
    { id: "about", group: "Navigate", label: "About", hint: "/about", run: go("/about") },
    { id: "contact", group: "Navigate", label: "Contact", hint: "/contact", run: go("/contact") },
    {
      id: "copy-email",
      group: "Actions",
      label: "Copy email address",
      hint: EMAIL,
      keywords: "mail contact",
      // Returning a string shows it as feedback before the palette closes.
      run: async () => {
        if (await copyText(EMAIL)) return "Email copied ✓";
        // Thrown messages stay on screen (no auto-close), so the email can be copied by hand.
        throw new Error(`Couldn't copy automatically. It's ${EMAIL}`);
      },
    },
    {
      id: "github",
      group: "Links",
      label: "GitHub",
      hint: `@${GITHUB_USERNAME}`,
      keywords: "code source repos",
      run: open(`https://github.com/${GITHUB_USERNAME}`),
    },
  ];

  if (LINKEDIN_URL) {
    commands.push({ id: "linkedin", group: "Links", label: "LinkedIn", keywords: "profile", run: open(LINKEDIN_URL) });
  }
  if (RESUME_URL) {
    commands.push({
      id: "resume",
      group: "Actions",
      label: "Download resume",
      hint: "PDF",
      keywords: "cv",
      run: open(RESUME_URL),
    });
  }
  return commands;
}

export default function CommandPalette() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [feedback, setFeedback] = useState("");
  const inputRef = useRef(null);
  const listRef = useRef(null);
  const lastFocused = useRef(null);

  const commands = useMemo(() => buildCommands(router), [router]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.group} ${c.hint ?? ""} ${c.keywords ?? ""}`.toLowerCase().includes(q)
    );
  }, [commands, query]);

  const close = useCallback(() => setOpen(false), []);

  // Global shortcut (Ctrl+K / ⌘K) and the custom open event from the header button.
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  // On open: reset and pause smooth scroll (the input focuses itself via autoFocus,
  // so fast typists don't lose keystrokes). On close: give focus back.
  useEffect(() => {
    if (open) {
      lastFocused.current = document.activeElement;
      setQuery("");
      setActive(0);
      setFeedback("");
      window.__lenis?.stop();
    } else {
      window.__lenis?.start();
      lastFocused.current?.focus?.();
    }
  }, [open]);

  useEffect(() => setActive(0), [query]);

  // Keep the highlighted row visible while arrowing through a long list.
  useEffect(() => {
    listRef.current?.querySelector(`[data-index="${active}"]`)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const run = async (command) => {
    if (!command) return;
    try {
      const message = await command.run();
      if (message) {
        setFeedback(message);
        setTimeout(close, 700);
        return;
      }
    } catch (err) {
      setFeedback(err?.message || "Something went wrong");
      return;
    }
    close();
  };

  const onKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      run(results[active]);
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") {
      // Only the input is focusable inside the dialog, so keep focus here.
      e.preventDefault();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className={styles.backdrop}
          onMouseDown={close}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
        >
          <motion.div
            className={styles.panel}
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            onMouseDown={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className={styles.inputRow}>
              <svg className={styles.searchIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.5-3.5" />
              </svg>
              <input
                ref={inputRef}
                autoFocus
                className={styles.input}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Type a command or search…"
                role="combobox"
                aria-expanded="true"
                aria-controls="command-list"
                aria-activedescendant={results[active] ? `cmd-${results[active].id}` : undefined}
                autoComplete="off"
                spellCheck="false"
              />
              <kbd className={styles.kbd}>Esc</kbd>
            </div>

            {feedback ? (
              <p className={styles.feedback} role="status">{feedback}</p>
            ) : (
              <ul id="command-list" role="listbox" className={styles.list} ref={listRef}>
                {results.length === 0 && <li className={styles.empty}>No results for “{query}”</li>}
                {results.map((c, i) => (
                  <li key={c.id} role="presentation">
                    {(i === 0 || results[i - 1].group !== c.group) && (
                      <p className={styles.group}>{c.group}</p>
                    )}
                    <div
                      id={`cmd-${c.id}`}
                      role="option"
                      aria-selected={i === active}
                      data-index={i}
                      className={`${styles.item} ${i === active ? styles.active : ""}`}
                      onMouseMove={() => setActive(i)}
                      onClick={() => run(c)}
                    >
                      <span>{c.label}</span>
                      {c.hint && <span className={styles.hint}>{c.hint}</span>}
                    </div>
                  </li>
                ))}
              </ul>
            )}

            <div className={styles.footer}>
              <span><kbd className={styles.kbd}>↑</kbd><kbd className={styles.kbd}>↓</kbd> to move</span>
              <span><kbd className={styles.kbd}>↵</kbd> to select</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
