import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Briefcase, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Code2, GitBranch, Github, House, Linkedin, Mail, PanelLeft, Play, User, SquareTerminal, X } from "lucide-react";
import { Toaster } from "@/components/ui/toaster";
import { flyers, hobbies, photos, vlogs } from "./about";
import { projects } from "./projects";
import { experiences } from "./experience";
import { skillCategories } from "./skills";
import Contact from "./contact";
import "./studio.css";

function Portrait() {
  return <svg viewBox="0 0 48 48" fill="none" stroke="white" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <g transform="rotate(-7 24 24)">
      <path d="M9 38c-4-5 1-10 1-18C10 10 16 5 23 6c8-2 14 4 14 14 0 7 5 13 1 18"/>
      <path d="M12 20c5 0 10-4 12-9 1 5 7 9 11 9M12 20c0 8 5 13 12 13s11-6 11-13M13 41q1-5 8-6v-2m6 0v2q7 1 8 6"/>
      <path d="M18 22v1m11-1v1" strokeWidth="2.2"/>
      <path d="M21 27q2.5 3 5 0M21 35q3 5 6 0"/>
    </g>
  </svg>
}

const snippets = [
  "import React from 'react'", "const portfolio = {", "name: 'jolene',",
  "skills: ['react', 'ts'],", "open: true", "};", "npm run dev",
  "function build() {", "return <Design />", "}", "await deploy()",
  "git push origin main", "// hello world", "export default Home", "<App />"
];

function BackgroundCode() {
  return <div className="code-cloud" aria-hidden="true">
    {snippets.map((line,i)=><code key={line} style={{
      top: (4+i*6.25)+"%", left: (i%2 ? 75+(i*7)%12 : 2+(i*7)%13)+"%", animationDelay: -i*1.3+"s"
    }}>{line}</code>)}
  </div>
}

const sections = {home:House, projects:Code2, experience:Briefcase, skills:SquareTerminal, about:User, contact:Mail};
type Section = keyof typeof sections;
type Page = Section | `${string}.tsx`;
const pages = Object.keys(sections) as Section[];
const featured = [
  {project:projects.find(p=>p.title==="chameleon")!, icon:"chameleon", live:null},
  {
    project:{
      title:"Byte Factory Game",
      description:"I built Byte Factory with a team of six for UCSD’s Software Engineering course. Elementary school students snap coding blocks together to guide a robot through puzzles. Each level introduces a new challenge, from sequencing moves to using loops and conditionals.",
      tags:["TypeScript", "Blockly", "Konva", "Webpack", "Vitest"],
      videoId:"y30kqRdY4Es",
      githubLink:"https://github.com/fieldrecordings11/110-project-group14",
    },
    icon:"byte-factory",
    start:93,
    live:null,
  },
  {project:projects.find(p=>p.title==="typing test")!, icon:"keyboard", live:"https://typingtest-jolene.netlify.app/"},
  {project:projects.find(p=>p.title==="tetris game")!, icon:"tetris", live:"https://tetris-jolene.netlify.app/"},
];
const works = featured.map(({project,icon,live,start}) => {
  const name = icon==="tetris" ? "tetris" : project.title;
  const slug = icon==="byte-factory" ? icon : name.replace(/ /g,"-");
  return {...project, icon, live, name, start, file:`${slug}.tsx` as const};
});

function SelectedWorks({page,open}:{page:Page;open:(p:Page)=>void}) {
  const selected = works.find(w=>w.file===page);
  return <div className={"sheet launcher"+(selected?" inspecting":"")}>
    <svg width="0" height="0" style={{position:"absolute",width:0,height:0}} aria-hidden>
      <filter id="chameleon-paper" colorInterpolationFilters="sRGB">
        {/* Mask the dark screenshot background using the green channel. */}
        <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 2.3 0 0 -0.2"/>
      </filter>
    </svg>
    {!selected && <><code><b>export default</b> <em>projects</em> ()</code><h1>selected works</h1></>}
    <div className="app-shelf">
      {works.map(w=><button key={w.file} aria-expanded={selected===w}
        onClick={()=>open(selected===w?"projects":w.file)}>
        <span className={"app-icon "+w.icon}><img src={"/assets/studio/"+w.icon+".png"} alt=""/></span>
        {w.name}
      </button>)}
    </div>
    {selected && <div key={selected.file} className="work-info">
      <button className="dismiss" aria-label="Back to selected works" onClick={()=>open("projects")}><X/></button>
      <div>
        <h2>{selected.name}</h2>
        <p>{selected.description}</p>
        <code>{selected.tags.join(" · ")}</code>
        <div className="work-links">
          {selected.live && <a href={selected.live} target="_blank" rel="noopener noreferrer">Try it yourself <ArrowUpRight/></a>}
          <a href={selected.githubLink} target="_blank" rel="noopener noreferrer"><Github/> GitHub</a>
        </div>
      </div>
      <Video id={selected.videoId} title={selected.title} start={selected.start}/>
    </div>}
  </div>
}

function Reel({title,items}:{title:string;items:ReactNode[]}) {
  const ref = useRef<HTMLDivElement>(null);
  const [index,setIndex] = useState(0);
  function move(i:number) {
    const track=ref.current!;
    track.scrollTo({left:i*track.clientWidth,behavior:"smooth"});
  }
  return <div className="reel">
    <div className="reel-bar"><span>{title}</span>{index+1} / {items.length}
      <button aria-label={"Previous "+title} disabled={!index} onClick={()=>move(index-1)}><ChevronLeft/></button>
      <button aria-label={"Next "+title} disabled={index===items.length-1} onClick={()=>move(index+1)}><ChevronRight/></button>
    </div>
    <div className="track" ref={ref} onScroll={e=>{
      const el=e.currentTarget;
      if(el.clientWidth) setIndex(Math.round(el.scrollLeft/el.clientWidth));
    }}>{items.map((item,i)=><figure key={i}>{Math.abs(index-i)<=1 && item}</figure>)}</div>
    <div className="ticks">{items.map((_,i)=><button key={i} aria-label={title+" "+(i+1)} aria-pressed={index===i} onClick={()=>move(i)}/>)}</div>
  </div>
}

function Video({id,title,start}:{id:string;title:string;start?:number}) {
  return <iframe title={title} src={"https://www.youtube-nocookie.com/embed/"+id+(start ? "?start="+start : "")} allowFullScreen/>
}

function VlogStrip() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const [playing, setPlaying] = useState<number | null>(null);

  function select(index: number) {
    const row = track.current!;
    const card = row.children[index] as HTMLElement;
    row.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  }

  return <div className="vlog-strip">
    <div className="vlog-collage" aria-hidden="true">
      <img src="/assets/camera-friends.png" alt="" />
    </div>
    <div className="vlog-heading">
      <div><h2>vlogs</h2>get a glimpse into my life...</div>
      <button aria-label="Previous vlog" disabled={active===0} onClick={()=>select(active-1)}><ChevronLeft/></button>
      <button aria-label="Next vlog" disabled={active===vlogs.length-1} onClick={()=>select(active+1)}><ChevronRight/></button>
    </div>
    <div className="vlog-track" ref={track} onScroll={e=>{
      const row=e.currentTarget;
      const step=(row.children[1] as HTMLElement).offsetLeft;
      const next=Math.max(0,Math.min(vlogs.length-1,Math.round(row.scrollLeft/step)));
      setActive(next);
      setPlaying(current => current === next ? current : null);
    }}>
      {vlogs.map(({title,description,videoId},i)=>
        <div key={videoId} className={"vlog-card"+(active===i?" active":"")}>
          {playing===i ? (
            <iframe
              title={description || title}
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&playsinline=1&rel=0`}
              allow="autoplay; encrypted-media; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : (
            <button className="vlog-preview" aria-label={"Play "+(description || title)} onClick={()=>{
              const row=track.current!;
              row.scrollLeft=(row.children[i] as HTMLElement).offsetLeft;
              setActive(i);
              setPlaying(i);
            }}>
              <img src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`} alt="" />
              <Play fill="white"/>
            </button>
          )}
          <div className="vlog-caption">
            <div><strong>{title}</strong>{description}</div>
            <a href={"https://www.youtube.com/watch?v="+videoId} target="_blank" rel="noopener noreferrer"
              aria-label={"Watch "+(description || title)+" on YouTube (opens in a new tab)"}>YouTube <ArrowUpRight/></a>
          </div>
        </div>
      )}
      <div className="vlog-end">more to come!!</div>
    </div>
    <div className="vlog-dots">{vlogs.map((v,i)=>
      <button key={v.videoId} aria-label={"Show "+(v.description || v.title)} aria-pressed={i===active} onClick={()=>select(i)}/>
    )}</div>
  </div>
}

function Screen({page,open}:{page:Page;open:(p:Page)=>void}) {
  if(page==="home") return <div className="welcome">
    <div>

      <h1>jolene wei<span aria-hidden="true"/></h1>
      <p>computer science student at uc san diego — i love building things that make a difference. always open to new opportunities.</p>
      <div className="social">
        <a href="https://github.com/jolenewei"><Github/>github</a>
        <a href="https://www.linkedin.com/in/jolene-wei"><Linkedin/>linkedin</a>
        <a href="mailto:jowei@ucsd.edu"><Mail/>email</a>
      </div>
      <button onClick={()=>open("projects")}>view projects <ArrowUpRight/></button>
    </div>
    <BackgroundCode/>
  </div>
  if(page==="contact") return <Contact/>
  if(page==="projects" || page.endsWith(".tsx")) return <SelectedWorks page={page} open={open}/>;
  return <div className="sheet">
    <code><b>export default</b> <em>{page}</em> ()</code>
    <h1>{page}</h1>
    {page==="experience" && <ol className="timeline">
      {experiences.map(({icon:Icon,...e})=>
        <li key={e.org}>
          <span className="milestone"><Icon aria-hidden="true"/></span>
          <code>{e.date}</code>
          <h2>{e.title}</h2>
          <em>{e.org}</em>
          {e.description && <p>{e.description}</p>}
          <code className="tools">{e.tags.join(" · ")}</code>
        </li>
      )}
    </ol>}
    {page==="skills" && skillCategories.map(c=><div className="entry" key={c.title}>
      <code><c.icon/> {c.title}</code><ul className="skill-list">{c.skills.map(skill=><li key={skill}>{skill}</li>)}</ul>
    </div>)}
    {page==="about" && <>
      <div className="intro">
        <p>i’m a computer science student who loves starting new projects and meeting people who get just as excited about building things as i do. what first drew me to coding was how a simple idea could turn into something that makes someone’s day a little easier.</p>
        <p>i also love designing things that are easy and fun to use.</p>
      </div>
      <h2 className="interests-heading">here are a few other things i love doing on the side!</h2>
      <div className="interests">{hobbies.map(h=><span key={h.name}><h.icon/>{h.name}</span>)}</div>
      <div className="albums">{[photos,flyers].map((collection,j)=><Reel key={j} title={j?"flyers":"photos"} items={collection.map((m,i)=><>
        <img src={m.src} alt={m.caption||"Photography "+(i+1)}/><figcaption>{m.caption}</figcaption>
      </>)}/>)}</div>
      <VlogStrip/>
    </>}
  </div>
}

function Terminal({open}:{open:(p:Page)=>void}) {
  const panel=useRef<HTMLDivElement>(null);
  const [height,setHeight]=useState<number>();
  const drag=useRef({y:0,height:0});
  function resize(px:number){
    setHeight(Math.max(116,Math.min(window.innerHeight*.65,px)));
  }
  const [collapsed,toggle]=useState(false);
  const [history,setHistory]=useState<string[]>([]);
  const [cursor,setCursor]=useState(0);
  const [output,setOutput]=useState("");
  const input=useRef<HTMLInputElement>(null);
  function run(value:string) {
    const cmd=value.trim().toLowerCase();
    if(!cmd) return;
    setHistory([...history,cmd]);
    setCursor(history.length+1);
    input.current!.value="";
    const target=cmd.replace(/^open /,"");
    const page=pages.find(p=>p===target) ?? works.find(w=>w.file===target || w.title.toLowerCase()===target || w.name===target || w.icon===target)?.file;
    if(page) {
      open(page);
      setOutput("$ "+cmd+"  →  opened "+page);
    } else if(cmd==="clear") setOutput("");
    else if(cmd==="help") setOutput(pages.join(" · ")+" · clear");
    else setOutput("Unknown command. Type help to see all commands.");
  }
  return <div className="console" ref={panel} style={{height:collapsed?undefined:height}}>
    {!collapsed && <div className="resize-terminal" role="separator" tabIndex={0}
      aria-label="Resize terminal" aria-orientation="horizontal"
      aria-valuenow={Math.round((height??panel.current?.offsetHeight??190)/window.innerHeight*100)}
      onPointerDown={e=>{
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.dataset.dragging="true";
        drag.current={y:e.clientY,height:panel.current!.offsetHeight};
      }}
      onLostPointerCapture={e=>{delete e.currentTarget.dataset.dragging}}
      onPointerMove={e=>{
        if(e.currentTarget.hasPointerCapture(e.pointerId)) resize(drag.current.height+drag.current.y-e.clientY);
      }}
      onKeyDown={e=>{
        if(e.key!=="ArrowUp" && e.key!=="ArrowDown") return;
        e.preventDefault();
        resize(panel.current!.offsetHeight+(e.key==="ArrowUp"?24:-24));
      }}/>}
    <button className="console-title" aria-expanded={!collapsed} onClick={()=>toggle(!collapsed)}>
      <SquareTerminal/>Terminal <span>zsh</span>{collapsed?<ChevronUp/>:<ChevronDown/>}
    </button>
    {!collapsed && <form onSubmit={e=>{e.preventDefault();run(input.current!.value)}}>
      <div>Try typing {["projects","about","help"].map(cmd=><button type="button" key={cmd} onClick={()=>run(cmd)}>{cmd}</button>)} and press Enter</div>
      <div aria-live="polite">{output}</div>
      <label><i>jolene</i><em> ~/portfolio </em><b>❯</b>
        <input ref={input} autoComplete="off" autoCapitalize="off" spellCheck={false} aria-label="Portfolio command" placeholder="type here…" onKeyDown={e=>{
          if(!["ArrowUp","ArrowDown"].includes(e.key)) return;
          e.preventDefault();
          const next=Math.min(history.length,Math.max(0,cursor+(e.key==="ArrowUp"?-1:1)));
          e.currentTarget.value=history[next]||"";
          setCursor(next);
        }}/>
      </label>
    </form>}
  </div>
}

export default function Studio(){
  const [tabs,setTabs]=useState<Page[]>(["home"]);
  const [page,setPage]=useState<Page>("home");
  const [expanded,setExpanded]=useState(false);
  const [menu,setMenu]=useState(false);
  const [hidden,setHidden]=useState(false);
  const active=useRef<HTMLButtonElement>(null);
  const editor=useRef<HTMLElement>(null);
  useEffect(()=>{
    active.current?.parentElement?.scrollIntoView({block:"nearest",inline:"nearest"});
  },[page,hidden]);
  useEffect(()=>{
    editor.current?.scrollTo(0,0);
  },[page]);
  function open(p:Page){
    if(p==="projects" || p.endsWith(".tsx")) setExpanded(true);
    setTabs(old=>old.includes(p)?old:[...old,p]);
    setPage(p);
    setMenu(false);
  }
  function close(p:Page){
    const remaining=tabs.filter(t=>t!==p);
    if(!remaining.length){setTabs(["home"]);setPage("home");return}
    if(page===p) setPage(remaining[tabs.indexOf(p)]??remaining[remaining.length-1]);
    setTabs(remaining);
  }
  return <><Toaster/><div className="studio" data-sidebar-hidden={hidden} onKeyDown={e=>{if(e.key==="Escape")setMenu(false)}}>
    <aside className={menu?"expanded":""} aria-label="File explorer">
      <button className="identity" onClick={()=>open("home")} aria-label="Home"><Portrait/>jolene</button>
      <small>Explorer</small>
      <div className="project-group">
        <button aria-current={page==="projects"?"page":undefined} onClick={()=>open("projects")}><Code2/>Projects</button>
        <button aria-label="Project files" aria-expanded={expanded} onClick={()=>setExpanded(!expanded)}>
          {expanded?<ChevronDown/>:<ChevronRight/>}
        </button>
      </div>
      {expanded && <div className="project-files">{works.map(w=><button key={w.file}
        aria-current={page===w.file?"page":undefined} onClick={()=>open(w.file)}>{w.file}</button>)}</div>}
      {pages.slice(2).map(p=>{
        const Icon=sections[p];
        return <button key={p} aria-current={page===p?"page":undefined} onClick={()=>open(p)}><Icon/>{p}</button>
      })}
    </aside>
    {menu && <button className="backdrop" aria-label="Close explorer" onClick={()=>setMenu(false)}/>}
    <nav aria-label="Open pages">
      <button className="desktop-toggle" aria-label={hidden?"Show sidebar":"Hide sidebar"} aria-expanded={!hidden} onClick={()=>setHidden(!hidden)}><PanelLeft/></button>
      <button className="toggle" aria-label="File explorer" aria-expanded={menu} onClick={()=>setMenu(!menu)}><PanelLeft/></button>
      <div className="tabs">{tabs.map(t=>
        <div key={t} data-file={t.endsWith(".tsx")} className={page===t?"current":""}>
          <button ref={page===t?active:null} aria-current={page===t?"page":undefined} onClick={()=>open(t)}>{t}</button>
          {tabs.length>1 && <button aria-label={"Close "+t} onClick={()=>close(t)}><X/></button>}
        </div>
      )}</div>
    </nav>
    <main ref={editor} onClick={()=>setMenu(false)}>
      <div className="gutter" aria-hidden>{Array.from({length:70},(_,i)=><div key={i}>{i+1}</div>)}</div>
      <div key={page.endsWith(".tsx")?"projects":page} className="editor"><Screen page={page} open={open}/></div>
    </main>
    <Terminal open={open}/>
    <footer><GitBranch/> main <span>~/portfolio/{page}</span> UTF-8 &nbsp; <Code2/> TypeScript React</footer>
  </div></>
}
