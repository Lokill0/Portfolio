export type SkillCategory =
    | "Frontend"
    | "Backend"
    | "Dati e API"
    | "Strumenti"
    | "Altri Linguaggi";

export type SkillMetric = {
    label: string;
    value: number;
};

export type Skill = {
    id: string;
    name: string;
    category: SkillCategory;
    description: string;
    metrics: SkillMetric[];
};

export const skills: Skill[] = [
    {
        id: "react",
        name: "React",
        category: "Frontend",
        description:
            "Componenti riutilizzabili, stato e interfacce responsive collegate ad API REST.",
        metrics: [
            { label: "Basic", value: 75 },
            { label: "Intermediate", value: 85 },
            { label: "Advanced", value: 100 },
        ],
    },
    {
        id: "typescript",
        name: "TypeScript",
        category: "Frontend",
        description: "Tipi, interfacce e controllo degli errori in progetti React.",
        metrics: [
            { label: "Basic", value: 100 },
            { label: "Intermediate", value: 100 },
            { label: "Advanced", value: 100 },
        ],
    },
    {
        id: "javascript",
        name: "JavaScript",
        category: "Frontend",
        description:
            "JavaScript moderno, funzioni, async, manipolazione del DOM e programmazione a oggetti.",
        metrics: [
            { label: "Basic", value: 85 },
            { label: "Intermediate", value: 80 },
            { label: "Advanced", value: 100 },
        ],
    },
    {
        id: "redux",
        name: "Redux",
        category: "Frontend",
        description: "Gestione dello stato globale con slice, azioni e reducer.",
        metrics: [
            { label: "Basic", value: 100 },
            { label: "Intermediate", value: 100 },
            { label: "Advanced", value: 100 },
        ],
    },
    {
        id: "html",
        name: "HTML",
        category: "Frontend",
        description:
            "Struttura delle pagine web con tag semantici e accessibilità base.",
        metrics: [
            { label: "Basic", value: 90 },
            { label: "Intermediate", value: 76 },
            { label: "Advanced", value: 76 },
        ],
    },
    {
        id: "css",
        name: "CSS",
        category: "Frontend",
        description: "Stile delle pagine, layout responsive e animazioni con CSS.",
        metrics: [
            { label: "Basic", value: 58 },
            { label: "Intermediate", value: 93 },
            { label: "Advanced", value: 100 },
        ],
    },
    {
        id: "bootstrap",
        name: "Bootstrap",
        category: "Frontend",
        description:
            "Framework CSS per creare interfacce responsive in modo rapido.",
        metrics: [
            { label: "Basic", value: 93 },
            { label: "Intermediate", value: 100 },
            { label: "Advanced", value: 100 },
        ],
    },
    {
        id: "sass",
        name: "Sass",
        category: "Frontend",
        description:
            "Preprocessore CSS per variabili, nesting e mixin riutilizzabili.",
        metrics: [
            { label: "Basic", value: 100 },
            { label: "Intermediate", value: 100 },
            { label: "Advanced", value: 100 },
        ],
    },
    {
        id: "api-rest",
        name: "API REST",
        category: "Dati e API",
        description:
            "Chiamate a servizi esterni con fetch, gestione di risposte ed errori con try e catch.",
        metrics: [
            { label: "Basic", value: 80 },
            { label: "Intermediate", value: 90 },
            { label: "Advanced", value: 100 },
        ],
    },
    {
        id: "strumenti",
        name: "Strumenti",
        category: "Strumenti",
        description:
            "Git e GitHub per versionare i progetti, Visual Studio Code per lo sviluppo, Postman per testare le API e Node.js per eseguire strumenti e applicazioni JavaScript.",
        metrics: [
            { label: "Basic", value: 90 },
            { label: "Intermediate", value: 85 },
            { label: "Advanced", value: 95 },
        ],
    },
    {
        id: "python",
        name: "Python",
        category: "Altri Linguaggi",
        description:
            "Basi di programmazione e programmazione a oggetti in Python, con interfacce semplici e piccoli giochi.",
        metrics: [
            { label: "Basic", value: 80 },
            { label: "Intermediate", value: 60 },
            { label: "Advanced", value: 50 },
        ],
    },
    {
        id: "c++",
        name: "C++",
        category: "Altri Linguaggi",
        description:
            "Basi di programmazione e programmazione a oggetti in C++, con funzioni, puntatori, vector e piccoli programmi.",
        metrics: [
            { label: "Basic", value: 75 },
            { label: "Intermediate", value: 65 },
            { label: "Advanced", value: 55 },
        ],
    },
];

export const profileData = {
    introduction:
        "Studio Full Stack AI Development con Epicode e costruisco progetti web con React e TypeScript. Lavoro su progetti individuali settimanali e Build Week in squadra, curando interfacce responsive, API e codice comprensibile.",
    workStyle:
        "Scompongo i problemi in passaggi verificabili, controllo gli errori prima di andare avanti e documento le scelte importanti. Sto costruendo autonomia con React, TypeScript e strumenti di sviluppo moderni.",
    education: {
        title: "Percorso Epicode",
        program: "Full Stack AI Developer",
        period: "Ottobre 2026 - primavera 2027",
        description:
            "Progetti individuali settimanali e Build Week in squadra, con focus su frontend, API e lavoro collaborativo.",
    },
    availability: {
        title: "Disponibilità",
        start: "Primavera 2027",
        roles: "Stage, tirocinio o posizione junior",
        location: "Remoto, in sede o trasferimento",
        schedule: "Part-time o full-time",
    },
    metricsNote:
        "Percentuali di avanzamento e autovalutazione, aggiornate durante il percorso.",
};

export type ProjectCategory =
    | "React"
    | "JavaScript"
    | "HTML/CSS"
    | "Python"
    | "C++";

export type Project = {
    id: string;
    slug: string;
    title: string;
    category: ProjectCategory;
    image: string;
    imageAlt: string;
    shortDescription: string;
    longDescription: string;
    features: string[];
    technologies: string[];
    githubUrl: string;
    liveUrl?: string;
};

export const projects: Project[] = [
    {
        id: "spotify-clone-refactor",
        slug: "spotify-clone-refactor",
        title: "Spotify Clone Refactor",
        category: "React",
        image: `${import.meta.env.BASE_URL}projects/spotify-clone-refactor.webp`,
        imageAlt: "Anteprima dell'interfaccia Spotify Clone Refactor",
        shortDescription:
            "Refactoring di un'interfaccia musicale ispirata a Spotify, ricostruita con React, TypeScript e CSS puro.",
        longDescription:
            "Versione evoluta del progetto sviluppato durante la seconda Build Week Epicode. Ho riorganizzato l'applicazione in componenti React tipizzati, separando presentazione, stato e recupero dati. L'interfaccia responsive è costruita con CSS puro, senza framework grafici, e utilizza le API Deezer per consultare brani, artisti e album.",
        features: [
            "Interfaccia ispirata a Spotify con navigazione laterale e area principale",
            "Ricerca e consultazione di contenuti musicali tramite API Deezer",
            "Componenti modulari e tipizzati con React e TypeScript",
            "Layout responsive costruito con CSS puro, Flexbox e Grid",
            "Gestione di caricamento, risultati vuoti ed errori di rete",
        ],
        technologies: ["React", "TypeScript", "Vite", "CSS", "Deezer API"],
        githubUrl: "https://github.com/Lokill0/Spotify-clone-refactor",
        liveUrl: "https://lokill0.github.io/Spotify-clone-refactor/",
    },
    {
        id: "netflix-react",
        slug: "netflix-react",
        title: "Netflix React",
        category: "React",
        image: `${import.meta.env.BASE_URL}projects/netflix-react.webp`,
        imageAlt: "Anteprima dell'interfaccia Netflix React",
        shortDescription:
            "Web app ispirata a Netflix per esplorare film, cercare titoli e gestire recensioni tramite API.",
        longDescription:
            "Applicazione React ispirata all'interfaccia Netflix. Il catalogo è organizzato in righe tematiche alimentate dall'API OMDb, con ricerca dei titoli e gestione del caso in cui non vengono trovati risultati. Selezionando un film si apre una modale con trailer, dettagli, trama e recensioni condivise tramite l'API commenti di Epicode.",
        features: [
            "Catalogo cinematografico organizzato in righe tematiche",
            "Ricerca film collegata all'API OMDb",
            "Modale con trailer, dettagli, trama e valutazioni",
            "Creazione ed eliminazione di recensioni tramite API Epicode",
            "Stati vuoti ed errori gestiti con messaggi dedicati",
        ],
        technologies: [
            "React",
            "JavaScript",
            "Bootstrap",
            "OMDb API",
            "Epicode Comments API",
        ],
        githubUrl: "https://github.com/Lokill0/netflix-react",
        liveUrl: "https://lokill0.github.io/netflix-react/",
    },
    {
        id: "spacenews-react-ts",
        slug: "spacenews-react-ts",
        title: "SpaceNews TS",
        category: "React",
        image: `${import.meta.env.BASE_URL}projects/spacenews-react-ts.webp`,
        imageAlt: "Anteprima dell'applicazione SpaceNews TS",
        shortDescription:
            "Applicazione React TypeScript per leggere le ultime notizie aerospaziali e salvare gli articoli preferiti.",
        longDescription:
            "Applicazione realizzata con React e TypeScript che recupera le ultime notizie dal mondo aerospaziale tramite la Spaceflight News API. La homepage mostra gli articoli più recenti, mentre ogni notizia ha una pagina di dettaglio dedicata gestita con React Router. Gli articoli possono essere salvati tra i preferiti e rimossi sia dalla homepage sia dal dettaglio.",
        features: [
            "Ultimi 12 articoli recuperati dalla Spaceflight News API",
            "Pagina di dettaglio dedicata per ogni articolo",
            "Navigazione gestita con React Router",
            "Preferiti salvabili e rimovibili",
            "Stati di caricamento ed errore durante le richieste API",
            "Tipi TypeScript dedicati per articoli e risposte API",
        ],
        technologies: [
            "React",
            "TypeScript",
            "Vite",
            "React Router",
            "Spaceflight News API",
            "CSS",
        ],
        githubUrl: "https://github.com/Lokill0/spacenews-react-ts",
    },
    {
        id: "meteo-app-react",
        slug: "meteo-app-react",
        title: "Meteo App React",
        category: "React",
        image: `${import.meta.env.BASE_URL}projects/meteo-app-react.webp`,
        imageAlt: "Anteprima dell'applicazione Meteo App React",
        shortDescription:
            "Applicazione meteo React con temi dinamici, città preferite e dettagli aggiornati in tempo reale.",
        longDescription:
            "Applicazione meteo sviluppata con React e Vite per consultare le condizioni atmosferiche in tempo reale. Lo sfondo cambia in base al meteo ricevuto dall'API, mentre una sidebar mostra temperatura, umidità e velocità del vento. È possibile salvare fino a quattro città preferite e passare rapidamente da una all'altra.",
        features: [
            "Temi visivi dinamici in base alle condizioni meteo",
            "Layout a schermo intero",
            "Gestione di fino a quattro città preferite",
            "Temperatura, umidità e vento in una sidebar dedicata",
            "Passaggio rapido tra le città salvate",
        ],
        technologies: ["React", "JavaScript", "Vite", "CSS", "API meteo"],
        githubUrl: "https://github.com/Lokill0/Meteo-app-react",
        liveUrl: "https://lokill0.github.io/Meteo-app-react/",
    },
];