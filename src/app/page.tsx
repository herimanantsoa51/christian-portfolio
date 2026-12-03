const projects = [
  {
    description:
      "Plateforme de suivi médical à Madagascar. Responsable système et DevOps : serveurs, déploiements, sécurité, sauvegardes et disponibilité de la plateforme. Pilotage de la phase pilote SMS avec les CSB2 et le ministère de la Santé Publique.",
    period: "2026",
    title: "Vahy",
  },
  {
    description:
      "Automatisation de la configuration numérique des appareils de traduction, selon le cahier des charges du client, avec les LLM pour faire toutes les configurations automatiquement. Programmation automatique dans le système d'information de Reference.mg, pour les appareils à prendre : réglages des langues, réglages de l'équipe, canaux en malgache, en français, etc. Appareils configurés : systèmes de distribution de langue Sennheiser, cabines d'interprétation insonorisées, norme ISO 4043:2016, cabines d'interprétation insonorisées de table, émetteurs et récepteurs tour-guide, caméras PTZ.",
    period: "Déc. 2025 à avr. 2026",
    title: "Reference.mg",
  },
  {
    description:
      "Mon histoire avec l'association : j'ai été sponsorisé par eux, et je travaille maintenant sur leur système d'information. Système d'information d'école, en Laravel. Gestion, comptabilité et paiements par Mobile Money, avec écran de confirmation et résumé exact avant chaque paiement. Gestion des utilisateurs, des rôles et des accès.",
    period: "2025 à présent",
    title: "EDLR",
  },
  {
    description:
      "Recherche de la meilleure approche pour faire le crédit scoring, détection de fraude et qualité des données.",
    period: "2025 à présent",
    title: "Scoring BNI",
  },
  {
    description:
      "Base de données et visualisation pour l'aviation, en Java. Carte mondiale interactive avec 89 000 aéroports, routes et arcs géodésiques, compagnies aériennes, navaids et balises radio. Les données comprennent les waypoints. Optimisation des routes d'avion via les waypoints. Recherche multi-critères : nom, codes IATA/ICAO, ville, type, pays, longueur de piste.",
    period: "2025 à présent",
    title: "Manidina Airports",
  },
  {
    description:
      "Assistant personnel à chaque événement Smatchin, l'événement de basket le plus populaire de Madagascar. Aide à l'organisation, avec les équipes et le public pendant l'événement.",
    period: "À chaque événement",
    title: "Smatchin",
  },
];

const technologies = [
  "Laravel",
  "React",
  ".NET",
  "Docker",
  "Dokku",
  "PostgreSQL",
  "MariaDB",
  "MySQL",
  "GitHub",
  "Tailscale",
  "Cloudflare",
  "n8n",
  "SignalR",
  "API REST",
  "LLM",
  "SMS",
  "ESP32",
  "Arduino",
];

const languages = ["Java", "C#", "TypeScript", "PHP", "C", "C++", "Bash", "Linux"];

const methodSteps = [
  "Écouter l'équipe et comprendre le besoin, avant de construire.",
  "Travailler par petites itérations courtes, et montrer le résultat.",
  "Tester en vrai, dans le navigateur, avec de vraies données.",
  "Prendre les retours de l'équipe, et corriger.",
  "Sauvegarder avant de changer quelque chose.",
  "Vérifier avant de dire que c'est fini.",
];

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="M2 7l10 6L22 7" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="#25D366">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.2-.8l.4-.5c.1-.2.1-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.5 4 .6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.5-.3z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="#0A66C2">
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.7-2 4 0 4.7 2.6 4.7 6V21h-4v-5.5c0-1.3 0-3-1.9-3s-2.2 1.4-2.2 2.9V21H9z" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <nav className="topnav" aria-label="Navigation principale">
        <div className="container nav-inner">
          <a className="brand" href="#top" aria-label="Haut de page">
            <span className="brand-mark" aria-hidden="true">CH</span>
            <span className="brand-name">Christian Herimanantsoa</span>
          </a>
          <div className="nav-links">
            <a href="#profil">Profil</a>
            <a href="#projets">Projets</a>
            <a href="#competences">Compétences</a>
            <a href="#formation">Formation</a>
            <a href="#methode">Méthode</a>
          </div>
          <a className="btn btn-dark nav-cta" href="#contact">Me contacter</a>
        </div>
      </nav>

      <header className="hero" id="top">
        <div className="container">
          <p className="eyebrow">Portfolio</p>
          <h1>
            HERIMANANTSOA
            <br />
            Manitriniaina Christian
          </h1>
          <p className="subtitle">
            Responsable système et DevOps, développeur
          </p>
          <p className="hero-text">
            Licence MISA, Mathématique Informatique Statistique Appliquée,
            Université d&apos;Antananarivo, 2023 à 2026
          </p>
          <p className="hero-location">Antananarivo, Madagascar</p>
          <div className="hero-actions">
            <a className="btn btn-dark" href="#projets">
              Voir les projets
              <ArrowIcon />
            </a>
            <a className="btn btn-outline" href="#contact">
              Me contacter
            </a>
          </div>
        </div>
      </header>

      <main>
        <section id="profil" aria-labelledby="profil-titre">
          <div className="container">
            <p className="section-number">01</p>
            <h2 id="profil-titre"><strong>PROFILE</strong></h2>
            <p className="lead">
              Responsable système et DevOps, développeur.
              Mes compétences en fabrications numériques d&apos;abord, et ma passion
              pour l&apos;aviation, avec Manidina Airports en exemple : une carte
              mondiale interactive avec 89 000 aéroports. Je construis des
              systèmes qui marchent en vrai, sur des serveurs, avec des
              déploiements, de la sécurité, des sauvegardes et une bonne
              disponibilité. Je travaille avec les équipes, je mets en place les
              outils, pas à pas, et je vérifie que tout fonctionne.
            </p>
          </div>
        </section>

        <section id="projets" aria-labelledby="projets-titre">
          <div className="container">
            <p className="section-number">02</p>
            <h2 id="projets-titre">Projets</h2>
            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.title}>
                  <p className="project-period">{project.period}</p>
                  <h3>{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  {project.title === "Manidina Airports" && (
                    <p className="project-link">
                      <a href="https://manidina.tanikomadagascar.com">
                        manidina.tanikomadagascar.com
                        <ArrowIcon />
                      </a>
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="competences" aria-labelledby="competences-titre">
          <div className="container">
            <p className="section-number">03</p>
            <h2 id="competences-titre">Compétences</h2>
            <div className="skills-block">
              <h3>Langages de programmation</h3>
              <ul className="tags tags-solid">
                {languages.map((lang) => (
                  <li key={lang}>{lang}</li>
                ))}
              </ul>
            </div>
            <div className="skills-block">
              <h3>Technologies</h3>
              <ul className="tags">
                {technologies.map((tech) => (
                  <li key={tech}>{tech}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="formation" aria-labelledby="formation-titre">
          <div className="container">
            <p className="section-number">04</p>
            <h2 id="formation-titre">Formation</h2>
            <div className="education-list">
              <article className="education-card">
                <p className="education-period">Université d&apos;Antananarivo, 2023 à 2026</p>
                <h3>Licence MISA, Mathématique Informatique Statistique Appliquée</h3>
                <p>Compétences en fabrications numériques.</p>
              </article>
              <article className="education-card">
                <p className="education-period">Saint Michel Amparibe, Antananarivo, 2022 à 2023</p>
                <h3>Baccalauréat série C</h3>
              </article>
            </div>
          </div>
        </section>

        <section id="methode" aria-labelledby="methode-titre">
          <div className="container">
            <p className="section-number">05</p>
            <h2 id="methode-titre">Ma méthode de gestion de projet</h2>
            <p className="lead">
              Ma méthode, c&apos;est la méthode Agile, avec des itérations courtes,
              des tests et des retours réguliers. Je travaille comme ça, dans
              mes projets :
            </p>
            <ol className="method-list">
              {methodSteps.map((step, index) => (
                <li key={step}>
                  <span className="method-step-number" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-titre">
          <div className="container">
            <p className="section-number">06</p>
            <h2 id="contact-titre">Contact</h2>
            <ul className="contact-grid">
              <li>
                <a className="contact-card" href="mailto:manitraherimanantsoa51@gmail.com">
                  <span className="contact-icon"><MailIcon /></span>
                  <span className="contact-label">E-mail</span>
                  <span className="contact-value">manitraherimanantsoa51@gmail.com</span>
                  <span className="contact-action">Envoyer un e-mail <ArrowIcon /></span>
                </a>
              </li>
              <li>
                <a className="contact-card" href="https://wa.me/261340425089">
                  <span className="contact-icon"><WhatsAppIcon /></span>
                  <span className="contact-label">WhatsApp</span>
                  <span className="contact-value">+261 34 04 25 089</span>
                  <span className="contact-action">Ouvrir WhatsApp <ArrowIcon /></span>
                </a>
              </li>
              <li>
                <a className="contact-card" href="https://www.linkedin.com/in/christian-manidina">
                  <span className="contact-icon"><LinkedInIcon /></span>
                  <span className="contact-label">LinkedIn</span>
                  <span className="contact-value">linkedin.com/in/christian-manidina</span>
                  <span className="contact-action">Voir le profil <ArrowIcon /></span>
                </a>
              </li>
            </ul>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <p>HERIMANANTSOA Manitriniaina Christian, Antananarivo, Madagascar</p>
        </div>
      </footer>
    </>
  );
}
