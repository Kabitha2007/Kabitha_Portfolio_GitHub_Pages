import React, { useState } from 'react';
import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, Menu, X, Download, Code2, Braces, Database, Cloud, Layers3, Sparkles, ExternalLink, MapPin, Phone, Award, GraduationCap, BriefcaseBusiness } from 'lucide-react';

const base = import.meta.env.BASE_URL;
const image = (name) => `${base}images/${name}`;
const resume = `${base}Kabitha_P_Resume.docx`;

const skills = [
  { title: 'Programming Languages', icon: Code2, items: ['Java (Core)', 'Python', 'C', 'PHP', 'SQL'] },
  { title: 'Frontend', icon: Braces, items: ['React.js', 'HTML5', 'CSS3'] },
  { title: 'Backend & APIs', icon: Layers3, items: ['FastAPI', 'Flask', 'Node.js', 'Express', 'REST API Design', 'Authentication', 'Async Handling'] },
  { title: 'Databases & Storage', icon: Database, items: ['MongoDB', 'MySQL', 'SQL Databases', 'Cloud Storage Concepts'] },
  { title: 'Tools & Platforms', icon: Cloud, items: ['Git', 'GitHub', 'VS Code', 'AWS Cloud Foundations', 'API Key Management'] },
  { title: 'Core CS', icon: Sparkles, items: ['DSA', 'OOP', 'Low-Level Design', 'Design Patterns', 'Problem Solving'] },
];

const events = [
  { title: 'DATASPHERE ’26', subtitle: 'Second Runner-Up · Sathyabama Institute of Science and Technology', detail: 'Recognised among the top teams at the 24-hour datathon.', photo: 'datasphere-award-team.webp', tag: 'Award' },
  { title: 'Pi Day Celebration', subtitle: 'Sri Manakula Vinayagar Engineering College', detail: 'Event recognition and participation at the college celebration.', photo: 'pi-day-recognition.webp', tag: 'Recognition' },
  { title: 'DATASPHERE Certificate', subtitle: '24-Hours Datathon · August 2026', detail: 'Certificate of participation issued by the Department of Information Technology.', photo: 'datasphere-certificate.webp', tag: 'Certificate' },
  { title: 'SMARTHON 2.0', subtitle: 'St. Joseph’s College of Engineering · March 2026', detail: 'Certificate of Appreciation for contribution to the 24-hour national-level hackathon.', photo: 'smartathon-certificate.webp', tag: 'Hackathon' },
];

const gallery = [
  { title: 'DATASPHERE ’26 — Team Achievement', photo: 'datasphere-award-team.webp' },
  { title: 'Pi Day Celebration', photo: 'pi-day-recognition.webp' },
  { title: 'DATASPHERE — Certificate', photo: 'datasphere-certificate.webp' },
  { title: 'SMARTHON 2.0 — Certificate', photo: 'smartathon-certificate.webp' },
  { title: 'Building Together at DATASPHERE', photo: 'datasphere-teamwork.webp' },
];

function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-heading"><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePhoto, setActivePhoto] = useState(null);
  const nav = [['Home', '#home'], ['About', '#about'], ['Skills', '#skills'], ['Events', '#events'], ['Gallery', '#gallery'], ['Contact', '#contact']];
  const closeMenu = () => setMenuOpen(false);

  return <>
    <header className="site-header">
      <a className="brand" href="#home" onClick={closeMenu}>K<span>.</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>{nav.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}</nav>
      <a className="header-contact" href="#contact">Let’s talk <ArrowUpRight size={16} /></a>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="availability"><span /> OPEN TO LEARNING & OPPORTUNITIES</div>
          <p className="hero-kicker">HELLO, I’M</p>
          <h1>Kabitha <span>P.</span></h1>
          <h2>Aspiring Software<br /><em>Developer</em></h2>
          <p className="hero-intro">Building intelligent solutions through code, creativity and innovation.</p>
          <div className="hero-actions"><a className="button button-primary" href={resume} download><Download size={17} /> Download Resume</a><a className="text-link" href="#about">Explore my work <ArrowDown size={16} /></a></div>
          <div className="hero-socials"><a href="https://github.com/Kabitha2007" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a><a href="https://linkedin.com/in/kabitha" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a><a href="mailto:kabithasujatha@gmail.com" aria-label="Email"><Mail /></a></div>
        </div>
        <div className="hero-visual"><div className="portrait-glow" /><div className="portrait-frame"><img src={image('kabitha-profile.jpeg')} alt="Kabitha standing outdoors" /></div><div className="floating-note"><span className="note-icon"><Code2 size={18} /></span><span><strong>Curious mind.</strong><small>Consistent learner.</small></span></div><div className="hero-index">01 / 06</div></div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="section-wrap about-section" id="about">
        <SectionTitle eyebrow="A LITTLE ABOUT ME" title="Turning curiosity into code." text="A technology enthusiast who enjoys learning, building and solving real-world problems." />
        <div className="about-grid"><div className="about-mark">K<span>.</span></div><div className="about-content"><p className="about-lead">I’m a B.Tech Information Technology student at <strong>Sri Manakula Vinayagar Engineering College, Puducherry</strong>, interested in software development and AI-driven applications.</p><p>I enjoy working across the development stack — from designing user-facing experiences to building backend services and exploring intelligent tools. I value continuous learning, teamwork and creating solutions that are useful to people.</p><div className="about-facts"><div><GraduationCap /><span><strong>B.Tech Information Technology</strong><small>2024 – 2028 (Expected)</small></span></div><div><MapPin /><span><strong>Puducherry, India</strong><small>Based in India</small></span></div></div></div></div>
      </section>

      <section className="skills-section" id="skills"><div className="section-wrap"><SectionTitle eyebrow="MY TOOLKIT" title="Technologies I work with." text="A growing toolkit across programming, frontend, backend and computer science fundamentals." /><div className="skills-grid">{skills.map(({ title, icon: Icon, items }, i) => <article className="skill-card" key={title}><div className="skill-top"><span className="skill-icon"><Icon size={21} /></span><span className="skill-number">0{i + 1}</span></div><h3>{title}</h3><div className="skill-tags">{items.map(item => <span key={item}>{item}</span>)}</div></article>)}</div></div></section>

      <section className="section-wrap events-section" id="events"><SectionTitle eyebrow="MILESTONES" title="Events & achievements." text="Experiences, recognitions and learning moments from my technical journey." /><div className="event-grid">{events.map((event, i) => <article className="event-card" key={event.title}><button className="event-image" onClick={() => setActivePhoto(event)} aria-label={`View ${event.title} photo`}><img src={image(event.photo)} alt={event.title} loading="lazy" /><span className="image-open"><ArrowUpRight size={18} /></span></button><div className="event-meta"><span>{event.tag}</span><span>0{i + 1}</span></div><h3>{event.title}</h3><p className="event-subtitle">{event.subtitle}</p><p>{event.detail}</p></article>)}</div><div className="achievement-strip"><Award /><p><strong>Other achievements</strong> — Winner, AI Prompt Battle; Top 5 shortlist, SMARTHON 2026; Participant, Saveetha University Hackathon (2025).</p></div></section>

      <section className="gallery-section" id="gallery"><div className="section-wrap"><SectionTitle eyebrow="MOMENTS & MEMORIES" title="A glimpse of my journey." text="A few snapshots from events, teamwork and achievements." /><div className="gallery-grid">{gallery.map((item, i) => <button className={`gallery-item gallery-item-${i + 1}`} key={item.photo} onClick={() => setActivePhoto(item)}><img src={image(item.photo)} alt={item.title} loading="lazy" /><span className="gallery-caption">{item.title}<ArrowUpRight size={17} /></span></button>)}</div></div></section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div><span className="eyebrow">HAVE A PROJECT OR AN IDEA?</span><h2>Let’s build<br /><em>something meaningful.</em></h2><p>I’m always happy to connect, exchange ideas and explore opportunities to learn and contribute.</p></div><div className="contact-card"><a href="mailto:kabithasujatha@gmail.com"><Mail /><span><small>EMAIL</small><strong>kabithasujatha@gmail.com</strong></span><ArrowUpRight /></a><a href="tel:+917639700282"><Phone /><span><small>PHONE</small><strong>+91 7639700282</strong></span><ArrowUpRight /></a><a href="https://linkedin.com/in/kabitha" target="_blank" rel="noreferrer"><Linkedin /><span><small>LINKEDIN</small><strong>linkedin.com/in/kabitha</strong></span><ExternalLink /></a><a href="https://github.com/Kabitha2007" target="_blank" rel="noreferrer"><Github /><span><small>GITHUB</small><strong>github.com/Kabitha2007</strong></span><ExternalLink /></a></div></div></section>
    </main>
    <footer className="footer"><a className="brand" href="#home">K<span>.</span></a><p>Designed & built with curiosity by Kabitha P.</p><span>© {new Date().getFullYear()} · All rights reserved</span></footer>

    {activePhoto && <div className="lightbox" role="dialog" aria-modal="true" aria-label={activePhoto.title} onClick={() => setActivePhoto(null)}><button className="lightbox-close" onClick={() => setActivePhoto(null)} aria-label="Close image"><X /></button><img src={image(activePhoto.photo)} alt={activePhoto.title} onClick={e => e.stopPropagation()} /><p>{activePhoto.title}</p></div>}
  </>;
}
