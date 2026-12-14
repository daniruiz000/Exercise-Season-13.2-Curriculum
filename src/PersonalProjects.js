import { useState } from "react";
import { FiArrowUpRight, FiMaximize2, FiX } from "react-icons/fi";
import { dataProject } from "./data";

const projects = [...dataProject].reverse();

export default function PersonalProjects({en}) {
  const [filter, setFilter] = useState("");
  const matches = projects.filter(project => !filter || project.tags.includes(filter));
  const [expanded, setExpanded] = useState(false);
  return (
    <section id="personales">
      <small>02 / Portfolio</small>
      <h2>{en ? "Personal projects" : "Proyectos personales"}</h2>
      <div className="filters" role="group" aria-label={en ? "Filter by technology" : "Filtrar por tecnología"}>
        {["", "React", "Node.js", "JavaScript", "API", "Sass", "Express"].map(tag =>
          <button key={tag} aria-pressed={filter === tag} onClick={() => {setFilter(tag); setExpanded(false);}}>
            {tag || (en ? "All" : "Todos")}
          </button>)}
      </div>
      <div className="gallery" id="galeria">
        {matches.slice(0, expanded || filter ? matches.length : 4).map(({id, title: name, text, urlImg, url, repo, tags, english}) => {
          const title = en ? ({1:"Guess your age",2:"Calculator",8:"Halloween landing page"}[id] || name) : name;
          return (
          <div className="project" key={id}>
            <button type="button" className="preview" aria-label={en ? `Enlarge ${title}` : `Ampliar captura de ${title}`}
              onClick={event => document.getElementById(`captura-${id}`).showModal()}>
              <img src={urlImg} alt={en ? `Screenshot of ${title}` : `Captura de ${title}`} loading="lazy" />
              <FiMaximize2/>
            </button>
            <dialog id={`captura-${id}`} aria-label={title} onClick={event => {
              if (event.target === event.currentTarget) event.currentTarget.close();
            }}>
              <form method="dialog"><strong>{title}</strong><button aria-label={en ? "Close screenshot" : "Cerrar captura"}><FiX/></button></form>
              <img src={urlImg} alt={title} loading="lazy"/>
            </dialog>
            <div className="caption">
              <h3>{title}</h3>
              <div className="tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <p>{en ? english : text}</p>
              <div className="project-links">
              <a href={url} target="_blank" rel="noreferrer" aria-label={en ? `Open ${title}` : `Abrir ${title}`}>{en ? "View project" : "Ver proyecto"} <FiArrowUpRight/></a>
              <a href={`https://github.com/daniruiz000/${repo}`} target="_blank" rel="noreferrer">GitHub{id === 5 && " · Backend"} <FiArrowUpRight/></a>
              </div>
            </div>
          </div>
        );})}
      </div>
      {!filter && <button className="outline more" aria-controls="galeria" aria-expanded={expanded}
        onClick={() => {
          if (expanded) document.getElementById("personales").scrollIntoView?.();
          setExpanded(!expanded);
        }}>{expanded ? (en ? "Show less" : "Mostrar menos") : (en ? "View all 10 projects" : "Ver los 10 proyectos")}</button>}
    </section>
  );
}