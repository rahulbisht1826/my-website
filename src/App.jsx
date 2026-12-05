import React, { useEffect, useRef, useState } from 'react';
import { OceanEngine } from './vendor/ascii-sharks/src/engine.ts';
import PhotoFrame from './components/frames/PhotoFrame.jsx';

const shots = {
  wayline: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1400&q=90',
  phone: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&w=1400&q=90',
  workspace: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=90',
  desk: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1200&q=90',
  people: 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=90',
  cafe: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=90',
  colour: 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&w=1000&q=90',
  camera: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1000&q=90',
  phoneHand: 'https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?auto=format&fit=crop&w=1400&q=90'
};

const projects = [
  { number: '01', name: 'Wayline', date: 'MAR 19, 2025', type: 'MOBILITY', subtitle: 'Making a whole city’s transit app feel less like a puzzle.', image: shots.wayline, tone: 'sand', tags: ['MOBILITY', 'CONSUMER APP'] },
  { number: '02', name: 'Tandem', date: 'MAR 2, 2025', type: 'FINTECH', subtitle: 'Money moves better when everyone’s in sync.', image: shots.phone, tone: 'dark', tags: ['FINTECH', 'PRODUCT DESIGN'] }
];

function Sticker({
  children,
  className = '',
  typewriter = false,
  typeDuration = 1,
  typeDelay = 0,
  typeSteps = 10
}) {
  return <span className={['sticker', className].filter(Boolean).join(' ')}>
    {typewriter
      ? <span
          className="hero-type-text"
          data-type-text={children}
          style={{
            '--type-duration': typeDuration + 's',
            '--type-delay': typeDelay + 's',
            '--type-steps': typeSteps
          }}
        >{children}</span>
      : children}
  </span>;
}

function SectionLabel({ children }) {
  return <div className="section-label"><span className="section-label__dot" />{children}</div>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return undefined;
    const ids = ['home', 'about', 'work', 'playground', 'contact'];
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => { if (entry.isIntersecting) setActive(entry.target.id); });
    }, { rootMargin: '-35% 0px -55% 0px' });
    ids.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);
  const links = [['home', 'HOME'], ['about', 'ABOUT'], ['work', 'CASE STUDY'], ['playground', 'PLAYGROUND']];
  return <header className="topbar">
    <a className="brand-mark" href="#home" aria-label="Rahul home"><span className="brand-dot" /></a>
    <button className="mobile-menu" onClick={() => setOpen(v => !v)} aria-label="Toggle navigation">{open ? '×' : '☰'}</button>
    <nav className={open ? 'nav-links nav-open' : 'nav-links'}>
      {links.map(([id, label], i) => <a key={id} href={'#' + id} className={active === id ? 'active' : ''} onClick={() => setOpen(false)}><span className="nav-symbol">{['◆', '♟', '▦', '✦'][i]}</span>{label}</a>)}
    </nav>
    <div className="topbar-right">
      <div className="social-dots" aria-label="Social links"><a href="https://www.linkedin.com/" aria-label="LinkedIn" className="dot-yellow">in</a><a href="https://www.instagram.com/" aria-label="Instagram" className="dot-pink">◎</a><a href="https://dribbble.com/" aria-label="Dribbble" className="dot-green">●</a></div>
      <a href="#contact" className="contact-mini">♥ CONTACT</a>
    </div>
  </header>;
}

function Hero() {
  return <section className="paper-page hero-page" id="home">
    <div className="hero-center">
      <span className="hand-note hero-hand">hey, i'm Rahul ✍</span>
      <Sticker className="hero-sticker hero-sticker--left mint" typewriter typeDuration={1.1} typeDelay={0} typeSteps={11}>MADE THINGS</Sticker>
      <Sticker className="hero-sticker hero-sticker--right yellow" typewriter typeDuration={1.1} typeDelay={0} typeSteps={16}>JUST THE DETAILS</Sticker>
      <div className="name-frame"><h1 data-text="RAHUL">RAHUL</h1><span className="name-spark">✳</span></div>
      <div className="hero-caption-row">
        <Sticker className="yellow" typewriter typeDuration={1.1} typeDelay={0} typeSteps={13}>SELECT DESIGN</Sticker>
        <span className="tiny-track"><i /> OPEN TO NEW IDEAS AND GOOD PROBLEMS</span>
        <Sticker className="mint" typewriter typeDuration={1.1} typeDelay={0} typeSteps={8}>HELLO, ✦</Sticker>
      </div>
      <p className="hero-statement">I design software that <span className="inline-orbit">◉</span><br />gets out of your way. <span className="pink-flower">✿</span></p>
      <a href="#work" className="dark-button"><span className="button-icon">▣</span> EXPLORE MY WORK <span>↗</span></a>
    </div>
    <PhotoFrame src={shots.people} alt="Creative team collaborating" variant="avatar" className="hero-avatar hero-avatar--left" rotation={-5} tape={false} />
    <PhotoFrame src={shots.cafe} alt="Creative workspace" variant="avatar" className="hero-avatar hero-avatar--right" rotation={4} tape={false} />
    <div className="hero-foot"><span>BASED ON EARTH 🌎</span><span>SCROLL TO SEE THE GOOD STUFF ↓</span><span>MADE WITH IDEA</span></div>
  </section>;
}

function Playground() {
  return <section className="paper-page playground-page" id="playground">
    <div className="playground-heading"><span className="hand-note">things i collect ✿</span><h2>JUST FOR FUN</h2><span className="playground-aside">A LITTLE BOARD OF INSPIRATION ↗</span></div>
    <div className="playground-collage">
      <PhotoFrame src={shots.camera} alt="A moment at a creative event" label="little moments" caption="one for the memories" rotation={-5} className="collage-photo collage-photo--one" />
      <PhotoFrame src={shots.colour} alt="Abstract colorful forms" label="color outside" rotation={3} className="collage-photo collage-photo--two" variant="print" />
      <PhotoFrame src={shots.desk} alt="A thoughtfully arranged desk" label="first try" rotation={-3} className="collage-photo collage-photo--three" variant="print" />
      <PhotoFrame src={shots.workspace} alt="Creative desk setup" label="work in progress" rotation={4} className="collage-photo collage-photo--four" />
      <PhotoFrame src={shots.phone} alt="Digital interface inspiration" label="tiny details" rotation={-2} className="collage-photo collage-photo--five" variant="print" />
      <Sticker className="collage-note pink">MAKE<br />GOOD<br />STUFF ✳</Sticker>
      <Sticker className="collage-note mint collage-note--two">stay curious!</Sticker>
    </div>
  </section>;
}

function About() {
  return <section className="paper-page about-page" id="about">
    <div className="about-side-tags"><Sticker className="yellow">01 — MAKER</Sticker><Sticker className="pink">02 — THINKER</Sticker><Sticker className="blue">03 — DOER</Sticker></div>
    <div className="about-title"><span className="hand-note">nice to meet you!</span><h2>ABOUT</h2></div>
    <div className="about-inner">
      <div className="about-copy">
        <Sticker className="yellow">MAIN IDEA</Sticker>
        <h3>I'm a product designer who gets a little too excited about making complicated things feel simple.</h3>
        <p>I care about the small details, the edge cases everyone forgets, and shipping work that genuinely makes someone's day easier. I believe the best digital experiences feel obvious in the best possible way.</p>
        <p>My approach is equal parts curiosity, clarity and craft. From the first messy sketch to the final tiny interaction, I like making useful things feel human.</p>
        <p>When I'm not moving pixels around, you'll probably find me collecting references, sketching ideas or asking “what if we made it simpler?” one more time.</p>
        <div className="skills-row"><Sticker className="yellow">Interaction Design</Sticker><Sticker className="mint">Prototyping</Sticker><Sticker className="pink">User Research</Sticker><Sticker className="blue">Motion Design</Sticker></div>
      </div>
      <PhotoFrame src={shots.people} alt="Rahul's creative world" label="the human behind the pixels" caption="probably thinking about kerning." className="about-portrait" rotation={3} />
    </div>
  </section>;
}

function ProjectCard({ project }) {
  return <article className="featured-card">
    <div className={'project-date-tab project-date-tab--' + project.tone}><span>●</span>{project.date}</div>
    <a href="#case-studies" className="featured-image-link" aria-label={'View ' + project.name + ' case study'}>
      <div className="featured-image-frame"><img src={project.image} alt={project.name + ' product preview'} loading="lazy" /></div>
    </a>
    <div className="featured-caption"><h3>{project.name}</h3><p>{project.subtitle}</p></div>
  </article>;
}

function FeaturedWorks() {
  return <section className="paper-page works-page" id="work">
    <div className="work-eyebrow hand-note">a few i'm proud of</div>
    <h2 className="pixel-heading">FEATURED WORKS</h2>
    <div className="featured-grid">{projects.map(project => <ProjectCard key={project.number} project={project} />)}</div>
  </section>;
}

function ProjectShowcase() {
  return <section className="case-studies" id="case-studies">
    <article className="case-band case-band--dark">
      <div className="case-band-content">
        <div className="case-tabs"><span>✦ PROJECT #1</span><span>✦ PROJECT #2</span></div>
        <span className="case-date">● MAR 2, 2025</span>
        <h2>Tandem</h2>
        <p>Money moves better together. A calmer way to keep every part of life in sync.</p>
        <a href="#contact" className="case-link">VIEW PROJECT ↗</a>
      </div>
      <PhotoFrame src={shots.phone} alt="Tandem app interface concept" variant="clean" tape={true} className="case-visual case-visual--one" rotation={-2} />
    </article>
    <article className="case-band case-band--yellow">
      <div className="case-band-content">
        <div className="case-tabs"><span>✦ PROJECT #3</span><span>✦ BRAND EXPERIENCE</span></div>
        <span className="case-date">● JUN 3, 2024</span>
        <h2>Forge</h2>
        <p>Getting a good idea from a daydream to something with the world around it.</p>
        <a href="#contact" className="case-link">VIEW PROJECT ↗</a>
      </div>
      <PhotoFrame src={shots.workspace} alt="Forge workspace and product design" variant="clean" tape={true} className="case-visual case-visual--two" rotation={2} />
    </article>
  </section>;
}

function WaylineCase() {
  return <section className="paper-page wayline-page">
    <div className="wayline-heading">
      <span className="case-date">● MAR 19, 2025</span>
      <div className="wayline-heading-row"><div><h2>WAYLINE</h2><p>Making a whole city's transit app feel less like a puzzle.</p></div><div className="project-facts"><Sticker className="blue">ROLE · Product Designer</Sticker><Sticker className="yellow">TIMELINE · 8 WEEKS</Sticker><Sticker className="mint">TEAM · 4 PEOPLE</Sticker><Sticker className="pink">PLATFORM · iOS</Sticker></div></div>
      <div className="wayline-tags"><Sticker> MOBILITY </Sticker><Sticker> CONSUMER APP </Sticker></div>
    </div>
    <PhotoFrame src={shots.wayline} alt="Wayline mobile product in use" variant="wide" tape={false} className="wayline-hero-image" aspectRatio="2.25 / 1" />
  </section>;
}

function Insights() {
  return <section className="paper-page insights-page">
    <div className="insights-copy"><span className="hand-note">the insights</span><p>The new experience was designed around the things people actually need: less friction, clearer routes, faster decisions and a little more confidence in every journey.</p></div>
    <div className="insight-metrics"><Sticker className="blue"><b>47%</b><small>FASTER ROUTE PLANNING</small></Sticker><Sticker className="yellow"><b>−55%</b><small>FEWER SUPPORT TICKETS</small></Sticker><Sticker className="mint"><b>LIVE</b><small>UPDATES THAT FEEL HUMAN</small></Sticker></div>
    <div className="insight-images"><PhotoFrame src={shots.wayline} alt="Commuter using a transport app" variant="wide" tape={false} /><PhotoFrame src={shots.people} alt="People on the move" variant="wide" tape={false} /></div>
  </section>;
}

function Trusted() {
  const names = ['DJI', 'F1', 'notion', 'NIKE', '✳', 'FIGMA'];
  return <section className="paper-page trusted-page">
    <span className="hand-note">trusted by good people</span>
    <div className="brand-list">{names.map((name, i) => <span className={'brand-pill brand-pill--' + i} key={name}>{name}</span>)}</div>
    <div className="lets-talk">
      <div className="smiley-face">☺</div>
      <h2>LET'S TALK</h2>
      <p>Got a project, a wild idea, or just want to say hi?<br />My inbox is open. Let's make something matter.</p>
      <a href="mailto:hello@example.com" className="dark-button">SAY HELLO ↗</a>
    </div>
  </section>;
}

function Contact() {
  return <footer className="paper-page contact-page" id="contact">
    <div className="contact-small-title"><span className="hand-note">say hi!</span><span className="hand-note">i promise i'm friendly ✿</span></div>
    <PhotoFrame src={shots.camera} alt="A creative moment" label="" rotation={-7} className="contact-polaroid contact-polaroid--left" />
    <PhotoFrame src={shots.desk} alt="A small creative workspace" label="" rotation={6} className="contact-polaroid contact-polaroid--right" />
    <div className="contact-card-wrap">
      <h2 className="contact-outline">CONTACT</h2>
      <div className="contact-note">
        <span className="note-eyebrow">GOT A PROJECT, A BIG IDEA, OR JUST</span>
        <p>WANT TO MAKE<br />SOMETHING GOOD?</p>
        <span className="note-small">Tell me what you're thinking. The messy first draft is welcome too.</span>
        <a href="mailto:hello@example.com" className="note-button">LET'S DO IT ↗</a>
      </div>
      <div className="contact-socials"><a href="https://www.linkedin.com/">LINKEDIN</a><a href="https://www.instagram.com/">INSTAGRAM</a><a href="https://dribbble.com/">DRIBBBLE</a></div>
    </div>
    <div className="contact-footer"><span>© 2026 RAHUL®</span><span>MADE WITH A LITTLE EXTRA LOVE.</span><a href="#home">BACK TO TOP ↑</a></div>
  </footer>;
}

export default function App() {
  const [progress, setProgress] = useState(0);
  const oceanRef = useRef(null);

  useEffect(() => {
    const canvas = oceanRef.current;
    if (!canvas) return undefined;
    const ocean = new OceanEngine(
      canvas,
      [
        { kind: 'hammerhead', size: 1 },
        { kind: 'mako', size: 0.78 },
        { kind: 'nurse', size: 0.64 }
      ],
      {
        fish: 105,
        theme: 'light',
        stage: 'full',
        transparent: true,
        pointer: true,
        clearCentre: true,
        contain: true
      }
    );
    return () => ocean.destroy();
  }, []);
  useEffect(() => {
    const sections = document.querySelectorAll('.paper-page, .case-band');
    if (!('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    sections.forEach(section => {
      section.classList.add('motion-reveal');
      observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? window.scrollY / max : 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return <><canvas ref={oceanRef} className="ascii-ocean-backdrop" aria-hidden="true" /><div className="site-shell">
    <div className="scroll-progress" style={{ transform: 'scaleX(' + progress + ')' }} />
    <Header />
    <main className="portfolio">
      <Hero />
      <Playground />
      <About />
      <FeaturedWorks />
      <ProjectShowcase />
      <WaylineCase />
      <Insights />
      <Trusted />
      <Contact />
    </main>
    <div className="side-note">INDEPENDENT BY NATURE · CURIOUS BY DEFAULT</div>
  </div></>;
}