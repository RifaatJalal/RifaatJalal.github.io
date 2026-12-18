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
}

const content = {
  en: {
    nav: {
      links: [
        { id: 'about', label: 'About' },
        { id: 'skills', label: 'Skills' },
        { id: 'experience', label: 'Experience' },
      ],
      switchTo: 'FR',
      switchLabel: 'Passer en français',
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
  },
  fr: {
    nav: {
      links: [
        { id: 'about', label: 'À propos' },
        { id: 'skills', label: 'Compétences' },
        { id: 'experience', label: 'Expérience' },
      ],
      switchTo: 'EN',
      switchLabel: 'Switch to English',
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
  },
}

export default content
