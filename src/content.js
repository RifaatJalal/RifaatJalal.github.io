// Skill names are the same in both languages, so they are defined once here
// and shared by the EN and FR content below.
const skills = {
  languages: ['Java', 'JEE', 'TypeScript', 'JavaScript', 'Python', 'SQL', 'C', 'C++'],
  backend: ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'Express.js'],
  frontend: ['Angular', 'Angular Material', 'React', 'Bootstrap', 'HTML', 'CSS'],
  data: ['MySQL', 'Oracle', 'Power BI', 'DAX', 'Data modeling'],
  devops: ['Azure DevOps', 'CI/CD', 'Jenkins', 'Docker', 'Git', 'GitLab', 'JIRA'],
  methods: ['Agile Scrum', 'UML', 'Merise'],
}

// Tech stacks per experience, also shared by both languages.
const stacks = {
  insurance: ['Java', 'Spring Boot', 'Hibernate', 'Angular', 'TypeScript', 'MySQL', 'Azure DevOps', 'Jenkins'],
  tangerMed: ['Power BI', 'DAX', 'Data modeling'],
  modelEditor: ['React', 'React-Flow', 'TypeScript', 'Express.js', 'Axios', 'Bootstrap', 'GitLab', 'JIRA'],
  portfolio: ['React', 'Vite', 'CSS', 'GitHub Actions', 'GitHub Pages'],
}

const links = {
  portfolioRepo: 'https://github.com/RifaatJalal/RifaatJalal.github.io',
}

// Contact channels (no phone number on the public site).
const contactLinks = [
  { id: 'email', label: 'Jalalrifaatpro2015@gmail.com', url: 'mailto:Jalalrifaatpro2015@gmail.com' },
  { id: 'linkedin', label: 'linkedin.com/in/jalalrifaat', url: 'https://www.linkedin.com/in/jalalrifaat' },
  { id: 'github', label: 'github.com/RifaatJalal', url: 'https://github.com/RifaatJalal' },
]

const content = {
  en: {
    pageTitle: 'Jalal Rifaat – Full-Stack Developer (Java / Spring Boot / Angular)',
    nav: {
      links: [
        { id: 'about', label: 'About' },
        { id: 'skills', label: 'Skills' },
        { id: 'experience', label: 'Experience' },
        { id: 'projects', label: 'Projects' },
        { id: 'education', label: 'Education' },
        { id: 'contact', label: 'Contact' },
      ],
      switchTo: 'FR',
      switchLabel: 'Passer en français',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
    },
    hero: {
      greeting: "Hi, I'm",
      title: 'Experienced Full-Stack Developer – Java / Spring Boot / Angular',
      cvLabel: 'Download CV',
      cvFile: './cv/Jalal_Rifaat_CV_EN.pdf',
    },
    about: {
      heading: 'About me',
      paragraphs: [
        "I'm a full-stack developer with 5 years of experience building data-intensive applications with Java, Spring Boot and Angular. At Berexia Consulting in Casablanca, I work on insurance platforms, from backend services and data pipelines to reporting engines and Angular interfaces.",
        "I also work for a port logistics client, Tanger Med, building Power BI decision-support dashboards. I work in Agile Scrum teams and follow features through their full lifecycle, from development and testing to CI/CD deployment with Azure DevOps.",
      ],
      stats: [
        { value: '5', label: 'years of experience' },
        { value: '3', label: 'interconnected insurance platforms' },
        { value: '4', label: 'port domains covered by Power BI dashboards' },
      ],
    },
    skills: {
      heading: 'Skills',
      categories: [
        { title: 'Languages', items: skills.languages },
        { title: 'Backend', items: skills.backend },
        { title: 'Frontend', items: skills.frontend },
        { title: 'Databases & BI', items: skills.data },
        { title: 'DevOps & Tools', items: skills.devops },
        { title: 'Methods', items: skills.methods },
      ],
    },
    experience: {
      heading: 'Experience',
      company: 'Berexia Consulting',
      companyMeta: 'Casablanca · Sept 2021 – Present',
      items: [
        {
          id: 'insurance',
          title: 'Insurance – Integrated Risk & Data ecosystem',
          role: 'Full-Stack Developer',
          period: '2021 – Present',
          points: [
            'Built within a team of 6 developers, on 3 interconnected platforms: RR, CatDomaine and ARC.',
            'RR (Risk & Revenue): contract integration modules with risk calculation algorithms, and a transformation layer that normalizes results for the central hub.',
            'CatDomaine: processing and validation of PLT datasets, and data pipeline optimization for synchronization with ARC.',
            'ARC (central analytics hub): Angular interface to view and compare contracts, DataPlatform integration to trigger calculations, and a reporting engine.',
            'Full lifecycle: bug fixing, testing and cloud deployment through Azure DevOps CI/CD.',
          ],
          stack: stacks.insurance,
        },
        {
          id: 'tanger-med',
          title: 'Tanger Med (TMPA) – Port logistics',
          role: 'BI Developer',
          period: '2026 – Present',
          points: [
            'Power BI dashboards covering 4 port domains: traffic, containers, other activities and vessel calls (PMIS).',
            'Advanced DAX measures, including a dynamic month/year period selector and vessel call indicators.',
            "Delivery checks against the client's mockups.",
          ],
          stack: stacks.tangerMed,
        },
      ],
    },
    projects: {
      heading: 'Projects',
      codeLabel: 'View code',
      items: [
        {
          id: 'model-editor',
          title: 'Web data model editor',
          context: 'Final-year project · 4D Maroc, Rabat · Feb – June 2021',
          description:
            'A web-based editor for the 4D platform that lets users visualize and edit complex database schemas dynamically, with tables and relations drawn as an interactive diagram.',
          stack: stacks.modelEditor,
        },
        {
          id: 'portfolio',
          title: 'This portfolio',
          context: 'Personal project · 2026',
          description:
            'The site you are on: a single-page React app with an EN/FR language switch, built with Vite and deployed to GitHub Pages through a GitHub Actions pipeline.',
          stack: stacks.portfolio,
          codeUrl: links.portfolioRepo,
        },
      ],
    },
    education: {
      heading: 'Education',
      degrees: [
        {
          id: 'engineering',
          title: 'Engineering Degree in Computer Science',
          school: 'National School of Applied Sciences (ENSA), Agadir',
          period: '2017 – 2021',
        },
        {
          id: 'prep',
          title: 'Integrated Preparatory Classes',
          school: 'National School of Applied Sciences (ENSA), Safi',
          period: '2015 – 2017',
        },
        {
          id: 'bac',
          title: 'Baccalaureate in Physical Sciences',
          school: 'Omar El Kheyam High School, Agadir',
          period: '2015',
        },
      ],
      languagesTitle: 'Languages',
      languages: [
        { name: 'Arabic', level: 'Native' },
        { name: 'French', level: 'Fluent' },
        { name: 'English', level: 'Fluent' },
      ],
      volunteeringTitle: 'Volunteering',
      volunteering: [
        'President of the Enactus club, ENSA Agadir',
        'Active member, Rotaract Club Agadir Founty',
      ],
    },
    contact: {
      heading: 'Contact',
      intro:
        "Have a project, a position or a question? Send me a message and I'll get back to you.",
      directTitle: 'Or reach me directly',
      links: contactLinks,
      form: {
        name: 'Name',
        email: 'Email',
        message: 'Message',
        send: 'Send message',
        sending: 'Sending…',
        success: "Thank you! Your message has been sent. I'll reply as soon as possible.",
        error: 'Sorry, the message could not be sent. Please try again or email me directly.',
        subject: 'New message from your portfolio',
      },
    },
  },
  fr: {
    pageTitle: 'Jalal Rifaat – Développeur Full-Stack (Java / Spring Boot / Angular)',
    nav: {
      links: [
        { id: 'about', label: 'À propos' },
        { id: 'skills', label: 'Compétences' },
        { id: 'experience', label: 'Expérience' },
        { id: 'projects', label: 'Projets' },
        { id: 'education', label: 'Formation' },
        { id: 'contact', label: 'Contact' },
      ],
      switchTo: 'EN',
      switchLabel: 'Switch to English',
      openMenu: 'Ouvrir le menu',
      closeMenu: 'Fermer le menu',
    },
    hero: {
      greeting: 'Bonjour, je suis',
      title: 'Développeur Full-Stack Confirmé – Java / Spring Boot / Angular',
      cvLabel: 'Télécharger le CV',
      cvFile: './cv/Jalal_Rifaat_CV_FR.pdf',
    },
    about: {
      heading: 'À propos',
      paragraphs: [
        "Développeur full-stack avec 5 ans d'expérience, je conçois des applications à forte volumétrie de données avec Java, Spring Boot et Angular. Chez Berexia Consulting à Casablanca, je travaille sur des plateformes d'assurance : services backend, pipelines de données, moteurs de reporting et interfaces Angular.",
        "Je travaille aussi pour un client de la logistique portuaire, Tanger Med, sur des tableaux de bord décisionnels Power BI. Je travaille en équipe Agile Scrum et je suis chaque fonctionnalité sur tout son cycle de vie, du développement et des tests jusqu'au déploiement CI/CD avec Azure DevOps.",
      ],
      stats: [
        { value: '5', label: "ans d'expérience" },
        { value: '3', label: "plateformes d'assurance interconnectées" },
        { value: '4', label: 'domaines portuaires couverts par les tableaux de bord Power BI' },
      ],
    },
    skills: {
      heading: 'Compétences',
      categories: [
        { title: 'Langages', items: skills.languages },
        { title: 'Backend', items: skills.backend },
        { title: 'Frontend', items: skills.frontend },
        { title: 'Bases de données & BI', items: skills.data },
        { title: 'DevOps & outils', items: skills.devops },
        { title: 'Méthodes', items: skills.methods },
      ],
    },
    experience: {
      heading: 'Expérience',
      company: 'Berexia Consulting',
      companyMeta: "Casablanca · Sept. 2021 – Aujourd'hui",
      items: [
        {
          id: 'insurance',
          title: 'Assurance – Écosystème intégré Risk & Data',
          role: 'Développeur Full-Stack',
          period: "2021 – Aujourd'hui",
          points: [
            "Développement au sein d'une équipe de 6 développeurs, sur 3 plateformes interconnectées : RR, CatDomaine et ARC.",
            "RR (Risk & Revenue) : modules d'intégration de contrats avec algorithmes de calcul de risque, et couche de transformation qui normalise les résultats pour le hub central.",
            'CatDomaine : traitement et validation des jeux de données PLT, et optimisation des pipelines de données pour la synchronisation avec ARC.',
            'ARC (hub analytique central) : interface Angular pour consulter et comparer les contrats, intégration DataPlatform pour lancer les calculs, et moteur de reporting.',
            'Cycle de vie complet : correction de bugs, tests et déploiement cloud via la CI/CD Azure DevOps.',
          ],
          stack: stacks.insurance,
        },
        {
          id: 'tanger-med',
          title: 'Tanger Med (TMPA) – Logistique portuaire',
          role: 'Développeur BI',
          period: "2026 – Aujourd'hui",
          points: [
            'Tableaux de bord Power BI couvrant 4 domaines portuaires : trafic, conteneurs, autres activités et escales de navires (PMIS).',
            "Mesures DAX avancées, dont un sélecteur dynamique de période mois/année et des indicateurs d'escales.",
            'Contrôle des livrables par rapport aux maquettes du client.',
          ],
          stack: stacks.tangerMed,
        },
      ],
    },
    projects: {
      heading: 'Projets',
      codeLabel: 'Voir le code',
      items: [
        {
          id: 'model-editor',
          title: 'Éditeur web de modèles de données',
          context: "Projet de fin d'études · 4D Maroc, Rabat · févr. – juin 2021",
          description:
            'Un éditeur web pour la plateforme 4D qui permet de visualiser et de modifier dynamiquement des schémas de bases de données complexes, avec les tables et leurs relations affichées sous forme de diagramme interactif.',
          stack: stacks.modelEditor,
        },
        {
          id: 'portfolio',
          title: 'Ce portfolio',
          context: 'Projet personnel · 2026',
          description:
            "Le site que vous consultez : une application React monopage avec un choix de langue EN/FR, construite avec Vite et déployée sur GitHub Pages via un pipeline GitHub Actions.",
          stack: stacks.portfolio,
          codeUrl: links.portfolioRepo,
        },
      ],
    },
    education: {
      heading: 'Formation',
      degrees: [
        {
          id: 'engineering',
          title: "Diplôme d'ingénieur en informatique",
          school: 'École Nationale des Sciences Appliquées (ENSA), Agadir',
          period: '2017 – 2021',
        },
        {
          id: 'prep',
          title: 'Classes préparatoires intégrées',
          school: 'École Nationale des Sciences Appliquées (ENSA), Safi',
          period: '2015 – 2017',
        },
        {
          id: 'bac',
          title: 'Baccalauréat Sciences Physiques',
          school: 'Lycée Omar El Kheyam, Agadir',
          period: '2015',
        },
      ],
      languagesTitle: 'Langues',
      languages: [
        { name: 'Arabe', level: 'Langue maternelle' },
        { name: 'Français', level: 'Courant' },
        { name: 'Anglais', level: 'Courant' },
      ],
      volunteeringTitle: 'Engagement associatif',
      volunteering: [
        'Président du club Enactus, ENSA Agadir',
        'Membre actif, Rotaract Club Agadir Founty',
      ],
    },
    contact: {
      heading: 'Contact',
      intro:
        'Un projet, un poste ou une question ? Envoyez-moi un message et je vous répondrai rapidement.',
      directTitle: 'Ou contactez-moi directement',
      links: contactLinks,
      form: {
        name: 'Nom',
        email: 'Email',
        message: 'Message',
        send: 'Envoyer le message',
        sending: 'Envoi en cours…',
        success: 'Merci ! Votre message a bien été envoyé. Je vous répondrai dès que possible.',
        error:
          "Désolé, le message n'a pas pu être envoyé. Réessayez ou écrivez-moi directement par email.",
        subject: 'Nouveau message depuis votre portfolio',
      },
    },
  },
}

export default content
