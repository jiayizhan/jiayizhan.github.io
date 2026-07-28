export const languages = ['it', 'en'] as const;
export type Lang = (typeof languages)[number];

export const siteUrl = 'https://jiayizhan.github.io';

/** EDIT: your email (used in the CTA, the contact list and the JSON-LD). */
export const email = 'jiayizhan55@gmail.com';

export const socials = {
  github: 'https://github.com/jiayizhan',
  linkedin: 'https://linkedin.com/in/jiayizhan',
};

export const translations = {
  it: {
    meta: {
      title: 'Jiayi Zhan — studente di Artificial Intelligence',
      description:
        "Studente di Artificial Intelligence all'Università di Pavia. Disponibile per tirocini e ruoli junior, e per piccoli progetti di dati, automazione e web per le attività locali.",
      ogTitle: 'Jiayi Zhan — studente di IA a Pavia',
      ogDescription:
        "Studente di IA all'Università di Pavia. Aperto a offerte e piccoli progetti freelance.",
      ogLocale: 'it_IT',
      ogLocaleAlternate: 'en_GB',
    },
    jsonLd: {
      jobTitle: 'Studente di Artificial Intelligence',
      university: 'Università di Pavia',
    },
    nav: {
      ariaLabel: 'Sito',
      about: 'chi sono',
      services: 'servizi',
      contact: 'contatti',
      soon: 'note',
      soonSup: 'presto',
      soonTitle: 'Blog in arrivo',
    },
    hero: {
      mlabel: '👋 ciao!!',
      name: '"Jay" Zhan',
      tagline:
        'Mi piace capire come funzionano le cose — e costruire qualcosa di utile con quello che imparo.',
      // Rendered as two lines separated by a <br>.
      sub: [
        "Sto studiando Artificial Intelligence all'Università di Pavia.",
        'Attualmente a Cuneo, Italia.',
      ],
      status: 'disponibile per tirocini, ruoli junior e piccoli progetti freelance',
    },
    about: {
      mlabel: '💁🏻 chi sono',
      heading: 'Breve presentazione',
      paragraphs: [
        "Sono uno studente di IA all'Università di Pavia. Gran parte di quello che so viene dal costruire: progetti universitari, piccoli esperimenti e qualche script che qualcuno ha finito per usare davvero.",
        'Questo sito è volutamente essenziale. Esiste perché aziende, recruiter e attività locali possano trovarmi, capire come ragiono e contattarmi senza complicazioni (e perché il mio CV abbia un posto onesto a cui rimandare).',
      ],
      factsAriaLabel: 'In breve',
      facts: [
        { label: 'studio', value: 'Laurea triennale in Artificial Intelligence' },
        { label: 'mi trovo bene con', value: 'Python · TypeScript · SQL · Git' },
        { label: 'sto imparando', value: "automazione con l'IA · un po' di web" },
      ],
    },
    services: {
      mlabel: '💻 servizi',
      heading: 'Progetti piccoli ma fatti bene',
      intro:
        'Oltre allo studio seguo qualche piccolo progetto alla volta — soprattutto per negozi, studi e piccole attività. Obiettivi chiari, un prezzo fisso concordato in anticipo e tempi onesti.',
      items: [
        {
          title: 'Dati resi leggibili',
          text: 'Fogli di calcolo e dati sparsi trasformati in report puliti e semplici dashboard che guarderai davvero.',
        },
        // {
        //   title: 'Il lavoro noioso, automatizzato',
        //   text: "Piccoli script che si occupano dei compiti ripetitivi — rinominare file, compilare documenti, spostare dati tra un programma e l'altro.",
        // },
        {
          title: 'Un semplice assistente IA',
          text: 'Un chatbot sul tuo sito che risponde alle domande più comuni dei clienti usando i tuoi documenti e listini.',
        },
        {
          title: 'Un sito pulito e veloce',
          text: 'Una o più pagine veloci e pulite come questa. Niente template, niente costi mensili — un\'unica soluzione che resta tua.',
        },
      ],
      aside:
        'Hai in mente qualcosa di simile? Chiedi comunque — se non sono la persona giusta posso indirizzarti verso chi lo è.',
    },
    work: {
      mlabel: '💸 offerte',
      heading: 'Aperto a offerte',
      // `lead` is wrapped in <strong>.
      paragraphs: [
        {
          lead: 'Per le aziende',
          text: ' — cerco tirocini e ruoli junior o part-time in ambito dello sviluppo web, software e machine learning, in Lombardia o da remoto. Ho voglia di imparare, mi adeguo in fretta ad ambienti dinamici e faccio domande per tempo. CV disponibile su richiesta.',
        },
        {
          lead: 'Per le piccole attività',
          text: ' — i servizi qui sopra sono un punto di partenza, non un limite. Una prima chiacchierata è benvenuta e senza impegno.',
        },
      ],
      ctaLabel: '→ scrivimi:',
    },
    contact: {
      mlabel: '✉️ contatti',
      heading: 'Dove trovarmi',
      intro: "La mail è il modo migliore per contattarmi — di solito rispondo in giornata.",
    },
    footer: {
      copyright: '© 2026 Jiayi Zhan',
      place: 'Pavia, Italia',
      note: 'HTML — niente cookie, niente tracker · il blog arriverà, prima o poi',
    },
  },
  en: {
    meta: {
      title: 'Jiayi Zhan — AI undergraduate',
      description:
        'Artificial Intelligence undergraduate at the University of Pavia. Open to internships and junior roles, and available for small data, automation and web projects for local businesses.',
      ogTitle: 'Jiayi Zhan — AI undergraduate in Pavia',
      ogDescription:
        'AI student at the University of Pavia. Open to offers and small freelance projects.',
      ogLocale: 'en_GB',
      ogLocaleAlternate: 'it_IT',
    },
    jsonLd: {
      jobTitle: 'Artificial Intelligence undergraduate',
      university: 'University of Pavia',
    },
    nav: {
      ariaLabel: 'Site',
      about: 'about',
      services: 'services',
      contact: 'contact',
      soon: 'notes',
      soonSup: 'soon',
      soonTitle: 'Blog coming soon',
    },
    hero: {
      mlabel: '👋 ciao!!',
      name: '"Jay" Zhan',
      tagline:
        'I like understanding how things work — and building small, useful things with what I learn.',
      sub: [
        'Artificial Intelligence undergraduate at the University of Pavia.',
        'Currently in Cuneo, Italy.',
      ],
      status: 'open to internships, junior roles & small freelance projects',
    },
    about: {
      mlabel: '💁🏻 about',
      heading: 'A short introduction',
      paragraphs: [
        "I'm an AI undergraduate at the University of Pavia, heading into my second year. Most of what I know comes from building: course projects, small experiments, and the occasional script that a real person ended up actually using.",
        'This site is intentionally small. It exists so that companies, recruiters and local businesses can find me, see how I think, and reach me without friction — and so my CV has somewhere honest to point.',
      ],
      factsAriaLabel: 'Quick facts',
      facts: [
        { label: 'studying', value: 'BSc Artificial Intelligence' },
        { label: 'comfortable with', value: 'Python · TypeScript · SQL · Git' },
        { label: 'learning now', value: 'AI automation · a bit of web' },
      ],
    },
    services: {
      mlabel: '💻 services',
      heading: 'Small projects, done properly',
      intro:
        'Alongside my studies I take on a few small projects at a time — mostly for local shops, studios and small businesses. Clear scope, a fixed price agreed up front, honest timelines.',
      items: [
        {
          title: 'Data, made readable',
          text: "Spreadsheets and scattered records turned into clean reports and simple dashboards you'll actually look at.",
        },
        {
          title: 'Boring work, automated',
          text: 'Small scripts that take over repetitive tasks — renaming files, filling documents, moving data between tools.',
        },
        {
          title: 'A simple AI assistant',
          text: "A chatbot on your website that answers customers' common questions using your own documents and price lists.",
        },
        {
          title: 'A one-page website',
          text: "A fast, clean page like this one. No templates, no monthly fees — a single file that's yours to keep.",
        },
      ],
      aside:
        "Something adjacent in mind? Ask anyway — if I'm not the right person for it, I'll say so and point you to someone who is.",
    },
    work: {
      mlabel: '💸 offers',
      heading: 'Open to offers',
      paragraphs: [
        {
          lead: 'For companies',
          text: " — I'm looking for internships and junior or part-time roles around data and machine learning, in Lombardy or remote. I learn fast, ship small, and ask questions early. CV available on request.",
        },
        {
          lead: 'For small businesses',
          text: ' — the services above are a starting point, not a limit. First conversation is free and carries no obligation.',
        },
      ],
      ctaLabel: '→ write me:',
    },
    contact: {
      mlabel: '✉️ contact',
      heading: 'Where to find me',
      intro: 'The inbox is the front door — I usually reply within a day.',
    },
    footer: {
      copyright: '© 2026 Jiayi Zhan',
      place: 'Pavia, Italy',
      note: 'HTML — no cookies, no trackers · blog arriving eventually',
    },
  },
} as const;