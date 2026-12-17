import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Asterisk, Camera, Code2, Folder, Github, Mail, Monitor, PanelsTopLeft, Terminal, User, X } from "lucide-react";
import { projects } from "./projects";
import "./preview.css";

const photos = Array.from({length:13}, (_,i)=>"/assets/photos/photo-"+String(i+1).padStart(2,"0")+".jpg");
const flyers = ["valentine-boba-grams","vikenight","cranes-for-change","color-a-smile","womens-history-week","hoco-football-game","staff-spotlight"].map(name=>"/assets/flyers/"+name+".png");
const albums = { photography: photos, posters: flyers };
const mail = "mailto:jowei@ucsd.edu";
const github = "https://github.com/jolenewei";
const names = ["Personal OS","Archive","Developer Studio"];
const apps = ["work","play","about","terminal"];
const icons = [Folder,Camera,User,Terminal];

function Clock(){
  const [date,setDate]=useState(new Date());
  useEffect(()=>{
    const id=setInterval(()=>setDate(new Date()),10000);
    return ()=>clearInterval(id);
  },[]);
  return <time>{date.toLocaleTimeString([], {hour:"numeric",minute:"2-digit"})}</time>
}

function Cover({i}:{i:number}){
  return <div className={"art art"+i} aria-hidden>
    {i===0 && <div className="letter">New message <hr/>Hey, can we meet tomorrow?<br/><em>✧ Rewrite · Friendly</em></div>}
    {i===1 && <div>the quick brown<br/>fox jum<span>ps over</span></div>}
    {i===2 && <div className="tiles">{Array.from("00100001110333020440224455502666", (n,j)=><i key={j} style={{background:["transparent","#b4a3ff","#f5896c","#88dcd3","#fddd82","#89affa","#ffabd1"][+n]}}/>)}</div>}
    {i===3 && <div className="dial">✧</div>}
  </div>
}

function Shell({open}:{open:(s:string)=>void}){
  const [log,setLog]=useState("try work, play, about, or clear");
  return <form onSubmit={e=>{
    e.preventDefault();
    const input=e.currentTarget.elements.namedItem("cmd") as HTMLInputElement;
    const cmd=input.value.trim().toLowerCase();
    if(apps.slice(0,3).includes(cmd)) open(cmd);
    else setLog(cmd==="clear"?"":"available commands · work, play, about, clear");
    input.value="";
  }}><p>{log}</p>jolene ~ $ <input autoFocus name="cmd" aria-label="Command"/></form>
}

export default function Preview({version:v}:{version:number}){
  const [page,setPage]=useState("work");
  const [popup,show]=useState("");
  const dialog=useRef<HTMLDialogElement>(null);
  function open(name:string){
    show(name);
    dialog.current?.showModal();
    if(dialog.current) dialog.current.scrollTop=0;
  }
  function content(name:string){
    if(name==="work") return <div className="works">{projects.map((p,i)=>
      <button key={p.title} onClick={()=>open(p.title)}><Cover i={i}/><div className="line">{p.title} <small>{p.tags[0]} ↗</small></div></button>)}</div>
    if(name==="about") return <div className="bio"><div>{[3,7,1].map(i=><img key={i} src={photos[i]} alt="From my camera roll"/>)}</div>
      <h1>hi, i’m jolene ✳</h1><p>I study computer science at UC San Diego. I love building things, solving problems, and finding creative outlets through photography and design.</p><a href={mail}>say hello ↗</a></div>
    if(name==="play") return <div className="play">{Object.entries(albums).map(([label,images])=>
      <button key={label} onClick={()=>open(label)}><div className="glass">{images.slice(0,3).map(src=><img key={src} src={src} alt=""/>)}</div>{label}<small>{images.length} items</small></button>)}
      <img src={photos[5]} alt="Camera roll"/><img src={flyers[2]} alt="Cranes for Change"/></div>
    if(name in albums) return <div className="spread">{albums[name as keyof typeof albums].map((src,i)=>
      <button key={src} onClick={()=>open(src)}><img src={src} alt={name+" "+(i+1)}/></button>)}</div>
    if(name.startsWith("/")) return <><button onClick={()=>open(photos.includes(name)?"photography":"posters")}>← collection</button><img className="full" src={name} alt="Selected piece"/></>
    if(name==="terminal") return <Shell open={open}/>
    const i=projects.findIndex(p=>p.title===name);
    const p=projects[i];
    return p && <div className="detail"><small>{p.tags.join("  /  ")}</small><h1>{name}</h1><p>{p.description}</p>
      {popup ? <iframe title={name} allowFullScreen src={"https://www.youtube-nocookie.com/embed/"+p.videoId}/> :
      <button onClick={()=>open(name)}><Cover i={i}/>▶ Watch demo</button>}
      {p.githubLink!=="#" && <a href={p.githubLink}>Source ↗</a>}</div>
  }
  const links=<div className="links"><a href={mail}><Mail/>Email</a><a href={github}><Github/>GitHub</a><a href="https://www.linkedin.com/in/jolene-wei"><ArrowUpRight/>LinkedIn</a></div>
  return <div className={"lab v"+v}>
    <nav>{names.map((n,i)=>{const Icon=[Monitor,PanelsTopLeft,Code2][i];return <a key={n} aria-current={v===i+1?"page":undefined} href={"/v"+(i+1)}><Icon/> {n}</a>})}</nav>
    {v===1 ? <main>
      <header className="line"><span><Asterisk/> jolene’s workspace</span><Clock/></header>
      <div className="desk">
        <svg viewBox="-250 -200 500 400" aria-hidden>{Array.from({length:50},(_,i)=><ellipse key={i} rx="182" ry="77" transform={"rotate("+i*3.6+") translate("+Math.sin(i*Math.PI/10)*50+" 0)"}/>)}</svg>
        <h1>jolene wei</h1><small>computer science / uc san diego</small>
        {apps.map((n,i)=>{const Icon=icons[i];return <button key={n} onClick={()=>open(n)}><Icon/>{["projects","playground","about.md",">_ terminal"][i]}</button>})}
      </div>{links}
    </main> : <main>
      <aside><Asterisk/><h2>jolene wei</h2><p>computer science @ uc san diego</p>
        <small>navigation</small>
        {apps.slice(0,3).map((n,i)=>{
          const Icon=icons[i];
          return <button key={n} aria-pressed={page===n} onClick={()=>setPage(n)}><Icon/>{n}</button>
        })}{links}
      </aside>
      <article key={page}><header className="line">{page==="work"?"selected work":page}<small>{"0"+(apps.indexOf(page)+1)+" / 03"}</small></header>
        {content(page)}

      </article>
    </main>}
    <dialog ref={dialog} onClose={()=>show("")} onClick={e=>{if(e.target===dialog.current) dialog.current.close()}}>
      <div><header className="line">{popup.startsWith("/")?"viewer":popup}<button aria-label="Close" onClick={()=>dialog.current?.close()}><X/></button></header>
      <div key={popup} className="inside">{content(popup)}</div></div>
    </dialog>
  </div>
}
