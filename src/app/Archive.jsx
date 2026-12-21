"use client";
import {useEffect, useRef, useState} from "react";
import projects from "@/data/archive";
import s from "./swiss.module.css";
import ui from "./studio.module.css";

const filters = ["All", ...new Set(projects.flatMap(p => p.stack))];

function Preview({project}) {
  const modal = useRef(null);
  const url = "/images/archive/" + project.slug + ".png";
  return <>
    <button className={s.frame} aria-label={"Enlarge " + project.title}
      onClick={() => modal.current.showModal()}>
      <img loading="lazy" decoding="async" src={url} alt="" />
      <b>Expand ↗</b>
    </button>
    <dialog className={ui.modal} ref={modal} aria-label={project.title}
      onClick={e=>{ if(e.target === modal.current) modal.current.close(); }}>
      <form method="dialog"><button>Close ×</button></form>
      <img loading="lazy" src={url} alt={project.title + " screenshot"} />
    </dialog>
  </>;
}

export default function Archive() {
  const [filter,setFilter] = useState("All");
  useEffect(()=>{
    const reset=()=>setFilter("All");
    window.addEventListener("hashchange",reset);
    return ()=>window.removeEventListener("hashchange",reset);
  },[]);
  const list = projects.filter(p=>filter==="All" || p.stack.includes(filter));
  return <section className={s.section}>
    <h2>Project archive</h2>
    <div className={ui.controls} role="group" aria-label="Filter by technology">
      {filters.map(tag=><button key={tag} aria-pressed={filter===tag}
        onClick={()=>setFilter(tag)}>{tag}</button>)}
      <small aria-live="polite">{list.length} of {projects.length}</small>
    </div>
    {list.map(p=><article id={p.slug} className={s.project} key={filter+p.slug}>
      <Preview project={p}/>
      <div>
        <span className={s.accent}>{p.stack.join(" / ")}</span>
        <h2>{p.title}</h2>
        <p>{p.kind}</p>
        <details>
          <summary><span>View project</span><span>Close</span></summary>
          <p>{p.detail}</p>
          <div className={s.links}>
            {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Live demo ↗</a>}
            <a href={p.repo} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </details>
      </div>
    </article>)}
  </section>;
}
