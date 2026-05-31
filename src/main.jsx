import React, { useEffect } from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const logoAssets = {
  wordmark: "/fulkoda-wordmark.svg",
  wordmarkTransparent: "/fulkoda-wordmark-transparent.svg",
  wordmarkInverted: "/fulkoda-wordmark-inverted.svg",
  icon: "/fulkoda-icon.svg",
  iconTransparent: "/fulkoda-icon-transparent.svg",
  iconTransparentInverted: "/fulkoda-icon-transparent-inverted.svg",
};

const projects = [
  {
    name: "Årshjulet",
    description: "Interaktiv årsplanering med synkade hjul, teman och processer.",
    tags: ["Planering", "Canvas", "Webbapp"],
    status: "Under bygge",
    visual: "CAL-360",
    cover: "/project-covers/arshjulet.svg",
    action: "Kommer snart",
  },
  {
    name: "Staff Cost Controller",
    description: "Analysverktyg för kostnad, kapacitet, prognos och åtgärder.",
    tags: ["Dashboard", "Data", "AI"],
    status: "Internt verktyg",
    visual: "COST-OPS",
    cover: "/project-covers/staff-cost-controller.svg",
    action: "Se mer",
  },
  {
    name: "VBL",
    description: "Varberg Brännboll League - vuxenbrännboll med tabell, events och lag.",
    tags: ["Community", "Sport", "Webbapp"],
    status: "Live / test",
    visual: "LEAGUE",
    cover: "/project-covers/vbl-poster.jpg",
    video: "/project-covers/vbl-cover.mp4",
    href: "https://www.varbergbrannboll.se/",
    action: "Öppna",
  },
  {
    name: "Röksignal",
    description: "Produktdemo och signalsystem för snabbare hjälpflöden i butik.",
    tags: ["Remotion", "Demo", "Produkt"],
    status: "Pågående",
    visual: "SIGNAL",
    cover: "/project-covers/roksignal-poster.jpg",
    video: "/project-covers/roksignal-cover.mp4",
    action: "Se mer",
  },
  {
    name: "Glosor",
    description: "En enkel glosapp med övning, adminläge och topplista.",
    tags: ["Lärande", "Webbapp", "Familjehack"],
    status: "Live / test",
    visual: "WORDS",
    cover: "/project-covers/glosor-live.png",
    href: "https://glosor.utomjordingar.se/glosor",
    action: "Öppna",
  },
];

const services = [
  {
    title: "Webb och landningssidor",
    text: "Snabba, moderna sidor med tydlig design, bra copy och teknisk grund.",
  },
  {
    title: "Appar och interna verktyg",
    text: "Små digitala system som löser konkreta problem, ofta byggda snabbt med AI och smarta workflows.",
  },
  {
    title: "AI-flöden och automation",
    text: "Experiment, prototyper och arbetsflöden som kopplar ihop data, text, analys och output.",
  },
];

function Logo({ variant = "wordmark", className = "" }) {
  const src = logoAssets[variant];
  return <img className={`logo ${className}`} src={src} alt="fulkoda" />;
}

function Button({ children, variant = "primary", href = "#" }) {
  return (
    <a className={`button button-${variant}`} href={href}>
      <span>{children}</span>
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function Tag({ children }) {
  return <span className="tag">{children}</span>;
}

function StatusBadge({ children }) {
  return <span className="status-badge">{children}</span>;
}

function Header() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="fulkoda startsida">
        <Logo variant="wordmarkTransparent" className="header-logo" />
      </a>
      <nav className="nav-links" aria-label="Huvudnavigation">
        <a href="#projekt">Projekt</a>
        <a href="#om">Om</a>
        <a href="#tjanster">Tjänster</a>
        <a href="#kontakt">Kontakt</a>
      </nav>
      <a className="header-cta" href="#creator">Följ bygget</a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section" id="top">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-signal" aria-hidden="true">
        <Logo variant="iconTransparent" className="signal-logo" />
      </div>
      <div className="hero-content reveal">
        <div className="kicker">Svensk projektverkstad / AI / Webb / Experiment</div>
        <h1>Ful kod. Snygga byggen.</h1>
        <p>
          fulkoda.se är min svenska projektverkstad för vibekodning, AI-experiment,
          webbappar, dashboards och digitala idéer som faktiskt blir byggda.
        </p>
        <div className="hero-actions">
          <Button href="#projekt">Se projekt</Button>
          <Button href="#creator" variant="ghost">Följ bygget</Button>
        </div>
      </div>
      <div className="hero-panel reveal">
        <div className="panel-topline">
          <span>BUILD FEED</span>
          <span>SE-034</span>
        </div>
        <div className="signal-mark">
          <Logo variant="iconTransparent" className="panel-logo" />
          <Logo variant="wordmark" className="panel-wordmark" />
        </div>
        <div className="panel-readouts">
          <StatusBadge>STATUS: ALLTID UNDER BYGGE</StatusBadge>
          <StatusBadge>MODE: VIBEKODNING</StatusBadge>
          <StatusBadge>OUTPUT: PROJEKT I DRIFT</StatusBadge>
          <StatusBadge>LOCATION: SVERIGE</StatusBadge>
        </div>
      </div>
    </section>
  );
}

function ManifestSection() {
  return (
    <section className="manifest section reveal">
      <span className="section-label">Manifest</span>
      <h2>Kodning på känsla. Men med resultat.</h2>
      <p>
        Fulkoda handlar om att bygga snabbt, testa idéer tidigt och få ut saker i
        verkligheten. Ibland är det ett internt verktyg. Ibland en webbsida.
        Ibland ett AI-flöde. Ibland bara ett sidospår som blev för bra för att
        ligga kvar på datorn.
      </p>
    </section>
  );
}

function ProjectMedia({ project }) {
  if (project.video) {
    return (
      <video
        className="project-cover project-cover-video"
        poster={project.cover}
        muted
        loop
        playsInline
        preload="metadata"
        data-project-video
        aria-hidden="true"
      >
        <source src={project.video} type="video/mp4" />
      </video>
    );
  }

  return <img className="project-cover" src={project.cover} alt="" loading="lazy" />;
}

function ProjectCard({ project, index }) {
  const linkHref = project.href || "#kontakt";
  const isExternal = linkHref.startsWith("http");

  return (
    <article className="project-card reveal" style={{ "--delay": `${index * 70}ms` }}>
      <div className="project-visual" aria-hidden="true">
        <ProjectMedia project={project} />
        <div className="project-cover-shade" />
        <span>{project.visual}</span>
      </div>
      <div className="project-body">
        <div className="project-meta">
          <StatusBadge>{project.status}</StatusBadge>
          <span>0{index + 1}</span>
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <div className="tag-row">
          {project.tags.map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </div>
        <a className="text-link" href={linkHref} target={isExternal ? "_blank" : undefined} rel={isExternal ? "noreferrer" : undefined}>
          {project.action}
        </a>
      </div>
    </article>
  );
}

function ProjectGrid() {
  return (
    <section className="section" id="projekt">
      <div className="section-heading reveal">
        <span className="section-label">Projektarkiv</span>
        <h2>Senaste byggen</h2>
        <p>
          Ett växande arkiv av projekt, prototyper och experiment. Vissa är
          seriösa. Vissa är onödiga. Alla är byggda.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.name} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

function ServicesSection() {
  return (
    <section className="services section" id="tjanster">
      <div className="section-heading reveal">
        <span className="section-label">Möjlig riktning</span>
        <h2>Vad jag bygger</h2>
      </div>
      <div className="service-grid">
        {services.map((service) => (
          <article className="service-card reveal" key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </article>
        ))}
      </div>
      <div className="service-footer reveal">
        <p>Tar eventuellt utvalda uppdrag framöver.</p>
        <Button href="#kontakt">Prata idé</Button>
      </div>
    </section>
  );
}

function CreatorSection() {
  return (
    <section className="creator section" id="creator">
      <div className="creator-copy reveal">
        <span className="section-label">Creator mode</span>
        <h2>Följ när det byggs</h2>
        <p>
          Tanken är att fulkoda också ska bli en svensk plats för vibekodning,
          AI-byggande och praktiska digitala experiment. Mindre teori. Mer skärm.
          Mer bygge.
        </p>
        <Button href="#kontakt">Följ bygget</Button>
      </div>
      <div className="channel-stack reveal" aria-label="Kanaler">
        {["YouTube", "Nyhetsbrev", "LinkedIn", "Kommer snart"].map((channel) => (
          <div className="channel-row" key={channel}>
            <span>{channel}</span>
            <StatusBadge>STANDBY</StatusBadge>
          </div>
        ))}
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="about section" id="om">
      <div className="avatar-placeholder reveal" aria-hidden="true">
        <Logo variant="iconTransparent" className="about-logo" />
      </div>
      <div className="about-copy reveal">
        <span className="section-label">Bakom bygget</span>
        <h2>Vem bygger?</h2>
        <p>
          Jag heter Karl och bygger digitala verktyg, webbsidor, dashboards och
          experiment med hjälp av AI, kod och ganska mycket magkänsla. Fulkoda är
          platsen där jag samlar sådant som annars hade legat utspritt i mappar,
          testmiljöer och halvfärdiga idéer.
        </p>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta section reveal" id="kontakt">
      <Logo variant="wordmark" className="cta-logo" />
      <span className="section-label">Kontakt</span>
      <h2>Har du en idé som borde byggas?</h2>
      <p>
        Skicka den. Jag gillar projekt som är lite oklara i början men kan bli
        något konkret snabbt.
      </p>
      <div className="hero-actions">
        <Button href="mailto:hej@fulkoda.se">Hör av dig</Button>
        <Button href="#projekt" variant="ghost">Se projekten</Button>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div>
        <Logo variant="wordmarkTransparent" className="footer-logo" />
        <p>Byggt på känsla. Justerat efter verkligheten.</p>
      </div>
      <nav aria-label="Footer">
        <a href="#projekt">Projekt</a>
        <a href="#kontakt">Kontakt</a>
        <a href="#creator">YouTube</a>
        <a href="#top">GitHub</a>
      </nav>
      <span>© 2026</span>
    </footer>
  );
}

function App() {
  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const videos = document.querySelectorAll("[data-project-video]");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || videos.length === 0) {
      videos.forEach((video) => video.pause());
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.35, rootMargin: "80px 0px" },
    );

    videos.forEach((video) => observer.observe(video));
    return () => {
      observer.disconnect();
      videos.forEach((video) => video.pause());
    };
  }, []);

  return (
    <>
      <Header />
      <main>
        <Hero />
        <ManifestSection />
        <ProjectGrid />
        <ServicesSection />
        <CreatorSection />
        <AboutSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
