import { useState, useEffect } from "react";
import { FiDownload } from "react-icons/fi";
import { FiArrowUpRight, FiArrowDown, FiGithub, FiLinkedin, FiCpu, FiSmartphone, FiActivity, FiPlus, FiMapPin } from "react-icons/fi";
import PersonalProjects from "./PersonalProjects";
import "./App.css";

const casesES = [
  [FiActivity, "Métricas IoT", "InfluxDB · Series temporales", "Implanté InfluxDB para registrar datos de cada apartamento y dispositivo cada diez minutos. Automaticé la instalación y el arranque del servicio, así como el cálculo de mínimos, máximos y medias por hora. Los datos se guardan en local y en la nube."],
  [FiSmartphone, "Reservas y chat", "React Native · Expo · Firebase", "Rediseñé las reservas de espacios y servicios para clientes e incorporé distintos roles en el panel de administración. Integré un chat entre gestores y clientes con Firebase Realtime Database y automaticé tareas de reserva con Cloud Tasks."],
  [FiCpu, "Domótica residencial", "KNX · Airzone · Amazon SQS", "Procesé telegramas KNX e integré Ajax Systems: recibía eventos mediante Amazon SQS y enviaba órdenes con la Enterprise API. Con la API local de Airzone incorporé el control del encendido, la temperatura, el modo y la velocidad del ventilador."]
];
const jobsES = [
  ["Jul 2024 — Dic 2026","ONNA","Desarrollador full stack","Aplicaciones móviles, integración de dispositivos y métricas IoT para viviendas. Operación del backend en Google Cloud Compute Engine."],
  ["Jun – Ago 2023","Cloud District","Desarrollador en prácticas","Participé en el desarrollo de una aplicación para Nailted."],
  ["Hasta junio de 2023","Merydeis Gruppo","Desarrollador web","Desarrollé páginas de campaña y la API para gestionar sus contenidos."],
  ["2004 — 2022","Televisión","Operador de cámara","Trabajé en Madrid Directo y Madrileños por el Mundo para Telemadrid, y en programas de Mediaset y TVE."]
];
const casesEN = [
  [FiActivity, "IoT metrics", "InfluxDB · Time series", "I set up InfluxDB to collect readings for each apartment and device every ten minutes. I automated installation, startup and hourly calculations of minimum, maximum and average values, with local and cloud storage."],
  [FiSmartphone, "Bookings and chat", "React Native · Expo · Firebase", "I redesigned customer bookings for spaces and services and introduced management roles in the admin panel. I added chat between property managers and customers via Firebase Realtime Database and automated booking tasks with Cloud Tasks."],
  [FiCpu, "Home automation", "KNX · Airzone · Amazon SQS", "I processed KNX telegrams and integrated Ajax Systems, receiving events through Amazon SQS and sending commands through the Enterprise API. Using Airzone’s local API, I added controls for power, target temperature, mode and fan speed."]
];
const jobsEN = [
  ["Jul 2024 — Dec 2026","ONNA","Full stack developer","Mobile apps, device integration and IoT metrics for residential buildings. I ran the backend on Google Cloud Compute Engine."],
  ["Jun – Aug 2023","Cloud District","Developer intern","I helped build an application for Nailted."],
  ["Until June 2023","Merydeis Gruppo","Web developer","I built campaign landing pages and their management API."],
  ["2004 — 2022","Television","Camera operator","I worked on Madrid Directo and Madrileños por el Mundo for Telemadrid, as well as productions for Mediaset and TVE."]
];
const email = "danielruimar@gmail.com";
const linkedin = "https://www.linkedin.com/in/daniel-ruiz-maroto-56998236/";
const github = "https://github.com/daniruiz000";
const school = "https://thevalley.es/certificaciones/hash-";
function Social() {
  return <div className="social">
    <a href={github} aria-label="GitHub"><FiGithub/></a>
    <a href={linkedin} aria-label="LinkedIn"><FiLinkedin/></a>
  </div>;
}

export default function App() {
  const [en, setEn] = useState(() => localStorage.getItem("portfolio-language") === "en");
  useEffect(() => {
    document.documentElement.lang = en ? "en" : "es";
    localStorage.setItem("portfolio-language", document.documentElement.lang);
    const observer = window.IntersectionObserver && new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("entered");
          observer.unobserve(entry.target);
        }
      });
    });
    document.querySelectorAll("section").forEach(section => observer?.observe(section));
    return () => observer?.disconnect();
  }, [en]);
  const cases = en ? casesEN : casesES;
  const jobs = en ? jobsEN : jobsES;
  const flows = [
    [en ? "Devices" : "Dispositivos", "InfluxDB", en ? "Hourly metrics" : "Métricas por hora"],
    ["Android / iOS", "Chat", "Firebase"],
    [en ? "App controls" : "Controles", "Airzone API", en ? "HVAC" : "Climatización"]
  ];
  return <>
    <header id="inicio"><nav>
      <a className="logo" href="#inicio" aria-label={en ? "Daniel Ruiz Maroto, home" : "Daniel Ruiz Maroto, inicio"}><b>&lt;</b>DRM<b>/&gt;</b></a>
      <div className="links"><a href="#proyectos">{en ? "Projects" : "Proyectos"}</a><a href="#experiencia">{en ? "Experience" : "Experiencia"}</a><a href="#perfil">{en ? "About me" : "Sobre mí"}</a></div>
      <div className="tools"><button className="lang" onClick={() => setEn(!en)} aria-label={en ? "Cambiar a español" : "Switch to English"}><b>{en ? "EN" : "ES"}</b> / {en ? "ES" : "EN"}</button><a className="outline" href="#contacto">{en ? "Contact" : "Contacto"} <FiArrowUpRight/></a>
    </div></nav></header>
    <main>
      <div className="hero">
        <div>
          <div className="location"><FiMapPin/> Guadalix de la Sierra, Madrid</div>
          <h1>Daniel Ruiz Maroto</h1>
          <div className="role">{en ? "Full-Stack Developer" : "Desarrollador Full Stack"}<span>.</span></div>
          <div className="specialty">{en ? "IoT and Data" : "IoT y Datos"}</div>
          <p>{en ? "I have two and a half years of professional experience in smart homes and residential management. I build web and mobile applications, integrate connected devices and automate IoT metrics." : "Tengo dos años y medio de experiencia profesional en domótica y gestión residencial. Desarrollo aplicaciones web y móviles, integro dispositivos conectados y automatizo métricas IoT."}</p>
          <div className="actions"><a className="primary" href="#proyectos">{en ? "View projects" : "Ver proyectos"} <FiArrowDown/></a>
            <a className="outline" download href={process.env.PUBLIC_URL + "/CV-Daniel-Ruiz-Maroto-ES.pdf"}>{en ? "Download CV (Spanish)" : "Descargar CV (castellano)"} <FiDownload/></a>
            <a className="outline" download href={process.env.PUBLIC_URL + "/CV-Daniel-Ruiz-Maroto-EN.pdf"}>{en ? "Download CV (English)" : "Descargar CV (inglés)"} <FiDownload/></a>
            <Social/></div>
          <a className="personal-link" href="#personales">{en ? "Personal projects" : "Proyectos personales"} <FiArrowDown/></a>
        </div>
        <div className="portrait"><img src={process.env.PUBLIC_URL + "/1516641943147.jpg"} alt="Daniel Ruiz Maroto" /></div>
      </div>
      <section id="proyectos">
        <small>01 / ONNA</small><h2>{en ? "Featured projects" : "Proyectos destacados"}</h2>
        <div className="cards">{cases.map(([Icon,title,tech,body],index) =>
          <details key={index}><summary><Icon className="icon"/><FiPlus className="plus"/><h3>{title}</h3><span>{tech}</span></summary>
            <ol className="flow" aria-label={en ? "Data flow" : "Flujo de datos"}>
              {flows[index].map(step => <li key={step}>{step}</li>)}
            </ol><p>{body}</p></details>
        )}</div>
      </section>
      <PersonalProjects en={en}/>
      <section id="experiencia"><small>{en ? "03 / Career" : "03 / Trayectoria"}</small><h2>{en ? "Experience" : "Experiencia"}</h2>
        {jobs.map(([date,company,title,body]) => <article key={company}><time>{date}</time><div><h3>{company}</h3>{title}</div><p>{body}</p></article>)}
      </section>
      <section id="perfil"><small>{en ? "04 / Profile" : "04 / Perfil"}</small><h2>{en ? "About me" : "Sobre mí"}</h2>
        <div className="bio"><div><p>{en ? "I spent 18 years behind a TV camera before moving into software. I worked on campaign websites at Merydeis and contributed to a Nailted app at Cloud District before joining ONNA." : "Antes de dedicarme al desarrollo, pasé 18 años detrás de una cámara de televisión. Antes de incorporarme a ONNA, desarrollé páginas de campaña en Merydeis y participé en una aplicación para Nailted en Cloud District."}</p>
        <h3>{en ? "Education and languages" : "Formación e idiomas"}</h3>
        <a href={school+"7d76a9e1a1b61b1453ae4fdfcebc11e7"}>{en ? "Master’s in Web Development · The Valley" : "Máster en Desarrollo Web · The Valley"} <FiArrowUpRight/></a>
        <a href={school+"1c117f1dd81e0ac268cf8744dcb31cc7"}>Scrum · The Valley <FiArrowUpRight/></a>
        <p>{en ? "Video and Television · CEV (video journalism, post-production and directing)" : "Vídeo y televisión · CEV (reportaje gráfico, postproducción y realización)"}</p>
        <a href="https://www.efset.org/cert/C61Dwn">{en ? "English C1 · EF SET" : "Inglés C1 · EF SET"} <FiArrowUpRight/></a></div>
        <div>{[[en ? "Web and mobile" : "Web y móvil","TypeScript, JavaScript, React, React Native, Expo y Android Studio"],[en ? "Backend and cloud" : "Backend y nube","Node.js, Express, Socket.IO, Google Cloud, Cloud Tasks y Amazon SQS"],[en ? "Data" : "Datos","InfluxDB, Firebase Realtime Database, MongoDB y SQL"]].map(([title,text])=><div key={title}><h3>{title}</h3><p>{en ? text.replace(" y ", " and ") : text}</p></div>)}</div></div>
      </section>
      <section id="contacto"><small>{en ? "05 / Contact" : "05 / Contacto"}</small><h2>{en ? "Let’s talk" : "¿Hablamos?"}</h2>
        <a className="email" href={"mailto:"+email}>{email} <FiArrowUpRight/></a>
      </section>
    </main>
    <footer><a href="#inicio">Daniel Ruiz Maroto ↑</a><Social/></footer>
  </>;
}