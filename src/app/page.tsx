import Image from "next/image";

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

const languages = ["Java", "C#", "TypeScript", "PHP"];

function MailIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2">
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

export default function Home() {
  return (
    <>
      <header>
        <div className="hero">
          <Image
            src="/photo.jpg"
            alt="Photo de HERIMANANTSOA Manitriniaina Christian"
            width={160}
            height={184}
          />
          <div>
            <h1>HERIMANANTSOA Manitriniaina Christian</h1>
            <p className="subtitle">
              Responsable système et DevOps, développeur, chef de projet confirmé
            </p>
            <p className="meta">
              Licence MISA, Mathématique Informatique Statistique Appliquée,
              Université d'Antananarivo
            </p>
            <p className="meta">Antananarivo, Madagascar</p>
          </div>
        </div>
      </header>
      <main>
        <section>
          <h2><strong>PROFILE</strong></h2>
          <p>
            Responsable système et DevOps, développeur, chef de projet confirmé.
            Mes compétences en fabrications numériques d'abord, et ma passion
            pour l'aviation, avec Manidina Airports en exemple : une carte
            mondiale interactive avec 89 000 aéroports. Je construis des
            systèmes qui marchent en vrai, sur des serveurs, avec des
            déploiements, de la sécurité, des sauvegardes et une bonne
            disponibilité. Je travaille avec les équipes, je mets en place les
            outils, pas à pas, et je vérifie que tout fonctionne.
          </p>
        </section>

        <section>
          <h2>Projets</h2>
          {projects.map((project) => (
            <article className="project" key={project.title}>
              <h3>{project.title}</h3>
              <p className="meta">{project.period}</p>
              <p>{project.description}</p>
              {project.title === "Manidina Airports" && (
                <p>
                  <a href="https://manidina.tanikomadagascar.com">
                    manidina.tanikomadagascar.com
                  </a>
                </p>
              )}
            </article>
          ))}
        </section>

        <section>
          <h2>Langages de programmation</h2>
          <ul className="tags">
            {languages.map((lang) => (
              <li key={lang}>{lang}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Technologies</h2>
          <ul className="tags">
            {technologies.map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Formation</h2>
          <article className="project">
            <h3>Licence MISA, Mathématique Informatique Statistique Appliquée</h3>
            <p className="meta">Université d'Antananarivo, 2023 à 2026</p>
            <p>Compétences en fabrications numériques.</p>
          </article>
          <article className="project">
            <h3>Baccalauréat série C</h3>
            <p className="meta">Saint Michel Amparibe, Antananarivo, 2022 à 2023</p>
          </article>
        </section>

        <section>
          <h2>Ma méthode de gestion de projet</h2>
          <p>
            Ma méthode, c'est la méthode Agile, avec des itérations courtes,
            des tests et des retours réguliers. Je travaille comme ça, dans
            mes projets :
          </p>
          <ul>
            <li>Écouter l'équipe et comprendre le besoin, avant de construire.</li>
            <li>Travailler par petites itérations courtes, et montrer le résultat.</li>
            <li>Tester en vrai, dans le navigateur, avec de vraies données.</li>
            <li>Prendre les retours de l'équipe, et corriger.</li>
            <li>Sauvegarder avant de changer quelque chose.</li>
            <li>Vérifier avant de dire que c'est fini.</li>
          </ul>
        </section>

        <section>
          <h2>Contact</h2>
          <ul className="contact-list">
            <li>
              <a href="mailto:manitraherimanantsoa51@gmail.com">
                <MailIcon />
                manitraherimanantsoa51@gmail.com
              </a>
            </li>
            <li>
              <a href="https://wa.me/261340425089">
                <WhatsAppIcon />
                +261 34 04 25 089
              </a>
            </li>
            <li>
              <a href="https://www.linkedin.com/in/christian-manidina">
                <LinkedInIcon />
                linkedin.com/in/christian-manidina
              </a>
            </li>
          </ul>
        </section>
      </main>
      <footer>
        <p>HERIMANANTSOA Manitriniaina Christian, Antananarivo, Madagascar</p>
      </footer>
    </>
  );
}
