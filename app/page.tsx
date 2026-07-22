"use client";

import { useEffect, useRef, useState } from "react";

const projects = [
  {
    number: "01",
    title: "Visual Storytelling",
    tag: "AI CINEMATIC FILM",
    description: "Une narration visuelle pensée pour captiver, émouvoir et transformer une idée en expérience mémorable.",
    src: "/media/ai-story-film.mp4",
  },
  {
    number: "02",
    title: "Creative Campaign",
    tag: "AI CREATIVE CONTENT",
    description: "Un univers créatif construit image par image, avec une direction artistique forte et un rythme immersif.",
    src: "/media/ai-fashion-film.mp4",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);
  const revealRef = useRef<HTMLElement[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add("visible")),
      { threshold: 0.14 },
    );
    revealRef.current.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const reveal = (el: HTMLElement | null) => {
    if (el && !revealRef.current.includes(el)) revealRef.current.push(el);
  };

  return (
    <main>
      <div className="noise" />
      <header className="nav">
        <a className="brand" href="#top" aria-label="Accueil Ola Khammassi">OK<span>.</span></a>
        <nav className={menuOpen ? "navlinks open" : "navlinks"}>
          <a href="#about" onClick={() => setMenuOpen(false)}>À propos</a>
          <a href="#work" onClick={() => setMenuOpen(false)}>Créations</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Parlons de votre projet</a>
        </nav>
        <button className="menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Ouvrir le menu"><i /><i /></button>
      </header>

      <section id="top" className="hero">
        <div className="orb orb-one" /><div className="orb orb-two" />
        <div className="hero-copy">
          <p className="eyebrow"><span /> AI VIDEO CREATOR · TUNISIA</p>
          <h1>Je donne vie<br />aux <em>idées.</em></h1>
          <p className="intro">Je crée des vidéos IA qui arrêtent le scroll, racontent une histoire et donnent à votre marque une image unique.</p>
          <div className="hero-actions">
            <a className="primary" href="#work">Découvrir mes créations <b>↘</b></a>
            <a className="text-link" href="https://wa.me/21623842538" target="_blank" rel="noreferrer">Disponible pour un projet <span>↗</span></a>
          </div>
        </div>
        <div className="portrait-wrap">
          <div className="portrait-halo" />
          <img src="/media/ola-khammassi.png" alt="Ola Khammassi, créatrice de vidéos IA" />
          <div className="float-card"><span>✦</span><div><small>CRÉATIVITÉ</small><strong>Propulsée par l’IA</strong></div></div>
          <p className="vertical">CREATIVE DIRECTION · 2026</p>
        </div>
        <div className="scroll">SCROLL <span>↓</span></div>
      </section>

      <section id="about" className="about reveal" ref={reveal}>
        <p className="section-label">01 — À PROPOS</p>
        <div>
          <h2>L’IA est mon outil.<br /><em>L’émotion</em> est ma signature.</h2>
          <p>Je suis Ola Khammassi, créatrice de contenu visuel spécialisée dans la vidéo générée par intelligence artificielle. J’associe imagination, narration et technologie pour créer des univers qui restent en mémoire.</p>
        </div>
      </section>

      <section id="work" className="work">
        <div className="work-heading reveal" ref={reveal}>
          <p className="section-label">02 — SÉLECTION</p>
          <h2>Mes dernières<br /><em>créations.</em></h2>
          <p>Du concept au rendu final, chaque vidéo est conçue pour créer un véritable impact visuel.</p>
        </div>
        <div className="projects">
          {projects.map((project, i) => (
            <article className="project reveal" ref={reveal} key={project.src}>
              <button className="video-card" onClick={() => setActiveVideo(project.src)} aria-label={`Lire ${project.title}`}>
                <video src={project.src} muted playsInline preload="metadata" />
                <div className="video-shade" />
                <span className="play">▶</span>
                <span className="project-number">{project.number}</span>
                <span className="view">VOIR LE FILM ↗</span>
              </button>
              <div className="project-copy"><span>{project.tag}</span><h3>{project.title}</h3><p>{project.description}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section id="services" className="services reveal" ref={reveal}>
        <p className="section-label">03 — EXPERTISE</p>
        <div className="service-list">
          {["Vidéos publicitaires IA", "Storytelling & films courts", "Contenu social media", "Direction artistique visuelle"].map((item, i) => (
            <div key={item}><span>0{i + 1}</span><h3>{item}</h3><b>↗</b></div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact reveal" ref={reveal}>
        <div className="contact-orb" />
        <p className="section-label">04 — CONTACT</p>
        <h2>Une idée en tête ?<br /><em>Créons quelque chose</em><br />d’inoubliable.</h2>
        <a className="contact-btn" href="https://wa.me/21623842538?text=Bonjour%20Ola%2C%20j%27ai%20un%20projet%20de%20vid%C3%A9o%20IA" target="_blank" rel="noreferrer">Démarrer un projet <span>↗</span></a>
        <div className="contact-info"><a href="mailto:olakhammassy@gmail.com">olakhammassy@gmail.com</a><a href="tel:+21623842538">+216 23 842 538</a></div>
      </section>

      <footer><a className="brand" href="#top">OK<span>.</span></a><p>© 2026 OLA KHAMMASSI</p><p>AI VIDEO CREATOR · TUNISIA</p></footer>

      {activeVideo && (
        <div className="modal" role="dialog" aria-modal="true" onClick={() => setActiveVideo(null)}>
          <button onClick={() => setActiveVideo(null)} aria-label="Fermer">×</button>
          <video src={activeVideo} controls autoPlay playsInline onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </main>
  );
}
