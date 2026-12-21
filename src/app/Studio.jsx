"use client";
import {useEffect, useState} from "react";
import studies from "@/data/projects";
import projects from "@/data/archive";
import {EMAIL, SOCIALS, RESUME_URL} from "@/data/site";
import ui from "./studio.module.css";
import s from "./swiss.module.css";

const stages = [
  ["Prompt","Describe the app you want to build. The request gives the agent a starting point."],
  ...studies[0].details,
];

export function Pipeline() {
  const [step,select]=useState(1);
  return <section className={s.section}>
    <h2>Inside Greta</h2>
    <div className={ui.flow} role="group" aria-label="Explore the app builder">
      {stages.map(([name],i)=><button key={name} aria-pressed={i===step} onClick={()=>select(i)}>
        <small>0{i+1}</small>{name}<span aria-hidden="true">{i===3?"✓":"→"}</span>
      </button>)}
    </div>
    <p aria-live="polite">{stages[step][1]}</p>
  </section>;
}

export function Calendar() {
  const [data,setData]=useState(null);
  useEffect(()=>{
    const controller=new AbortController();
    fetch("/github-activity.json",{signal:controller.signal,cache:"no-cache"})
      .then(r=>r.json()).then(d=>{if(d.calendar?.weeks?.length) setData(d.calendar)})
      .catch(()=>{ /* Keep the direct profile link when offline. */ });
    return ()=>controller.abort();
  },[]);
  return <section className={s.section}>
    <h2>GitHub activity</h2>
    {data && <>
      <div className={ui.calendar} role="img" aria-label={data.total+" contributions in the last year"}>
        {data.weeks.map(week=><div key={week[0].date}>
          {week.map(day=><i key={day.date} title={day.date+" · "+day.count}
            style={{background:day.count?"#ed641f":"var(--rule)",opacity:day.count?Math.min(1,.5+day.count*.12):.55}}/>)}
        </div>)}
      </div>
      <p>{data.total} contributions in the year ending {data.weeks.at(-1).at(-1).date}</p>
    </>}
    <a className={s.link} href={SOCIALS[0].href}>Explore GitHub ↗</a>
  </section>;
}

const answers=[
  ["bio about who background experience career role job work quest labs employer company timeline working", "I’m Paras, a full-stack engineer at Quest Labs. I worked on engagement SDKs in 2024 and have worked on Greta since 2025.","/about/"],
  ["where location city live based surat india","I’m based in Surat, India.","/about/"],
  ["skills stack tools technologies language react node javascript","I work with React, Node.js, Monaco and WebContainers, and build agents using Claude, OpenAI and Gemini.","/work/greta/"],
  ["contact hire reach email connect message hiring",EMAIL,"/contact/"],
  ["resume cv download","Download my one-page résumé.",RESUME_URL],
  ["github source repositories repos","Explore my public repositories.",SOCIALS[0].href],
  ["projects portfolio examples built archive","My selected work includes Greta and Quest SDKs. Seven earlier projects are in the archive.","/work/"],
  ...studies.map(p=>[p.name+" "+p.services+" "+p.stack.join(" "),p.name+" · "+p.services+". "+p.contribution,"/work/"+p.slug+"/"]),
  ...studies[0].details.map(([title,detail])=>[title+" "+detail,detail,"/work/greta/"]),
  ...projects.map(p=>[p.title+" "+p.slug+" "+p.kind,p.title+" · "+p.detail,"/work/#"+p.slug])
];

// Local nearest-neighbour retrieval. Rare words carry more weight than shared terms.
const tokens=text=>new Set((text.toLowerCase().match(/[a-z0-9]+/g)||[]).filter(t=>t.length>1&&!["what","the","and","for","you","are","your","his","how","with","does","can","about","is","me","paras","do","of","to","in"].includes(t)));
const docs=answers.map(([label])=>tokens(label));
const weights=new Map([...new Set(docs.flatMap(d=>[...d]))].map(word=>[word,Math.log(1+docs.length/docs.filter(d=>d.has(word)).length)]));
function answer(text) {
  const query=tokens(text);
  if (!query.size && /\b(about|paras)\b/i.test(text)) return answers[0];
  if (query.has("greta") && query.size===1) return answers.find(([label])=>label.startsWith("Greta "));
  const exact = answers.find(([label])=>label.split(" ")[0].toLowerCase()===text.trim().toLowerCase());
  if (exact) return exact;
  let score=0, best;
  docs.forEach((doc,i)=>{
    const value=[...query].reduce((n,word)=>n+(doc.has(word)?weights.get(word):0),0)/Math.sqrt(doc.size);
    if(value>score) {score=value;best=answers[i];}
  });
  return best || ["","I couldn’t match that to a portfolio entry. Try Greta, skills, projects or contact."];
}

export function Console(){
  const [result,setResult]=useState(null);
  const [terminal,setTerminal]=useState(false);
  const [input,setInput]=useState("");
  const commands=["bio","skills","projects","contact","cv","github"];
  function run(value) {
    const text=value.trim();
    if(!text)return;
    const command=text.toLowerCase();
    let match=answer(text);
    if(terminal && !commands.includes(command)) match=["","Commands: "+commands.join(", ")+", help, clear"];
    setResult(terminal && command==="clear"?null:[text,...match.slice(1)]);
    setInput("");
  }
  return <section className={s.split}>
    <div><h2>Ask Paras</h2><p className={ui.note}>Find answers from this portfolio. Questions stay in your browser.</p></div>
    <div>
      <div className={ui.controls}>
        {["Ask","Terminal"].map((mode,i)=><button key={mode} aria-pressed={terminal===!!i}
          onClick={()=>{setTerminal(!!i);setInput("");setResult(null)}}>{mode}</button>)}
      </div>
      <div className={ui.prompt}>
        <div aria-live="polite">{result && <><small>› {result[0]}</small><p>{result[1]} {result[2] && <a href={result[2]}>Open ↗</a>}</p></>}</div>
        <form onSubmit={e=>{e.preventDefault();run(input)}}>
          <span aria-hidden="true">{terminal?"$":"?"}</span>
          <input maxLength={180} required aria-label={terminal?"Command":"Question"} value={input} onChange={e=>setInput(e.target.value)}
            placeholder={terminal?"Type help":"What is Greta?"}/>
          <button>{terminal?"Run":"Ask"} ↗</button>
        </form>
      </div>
      <div className={ui.controls}>{(terminal?commands:["What is Greta?","Skills","Contact"]).map(q=>
        <button key={q} onClick={()=>run(q)}>{q}</button>)}</div>
    </div>
  </section>;
}
