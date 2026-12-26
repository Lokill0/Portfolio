# 💜 Portfolio di Louis Pagliaro

Portfolio personale di **Louis Pagliaro**, Full Stack AI Developer in formazione con **Epicode**.

Un'unica pagina responsive con tema scuro e accenti viola, pensata per presentare profilo, competenze, progetti e contatti in modo semplice e professionale.

## ✨ Cosa contiene

- 🎮 **Commit Snake**: mini-gioco interattivo nella Hero, ispirato ai contributi GitHub
- 👤 **Profilo**: percorso Epicode, metodo di lavoro e disponibilità
- 🧠 **Competenze**: stack interattivo con descrizioni, percentuali di avanzamento e autovalutazione
- 🚀 **Progetti**: carosello responsive con modale di dettaglio
- 📊 **Attività GitHub**: grafico reale dei contributi degli ultimi sei mesi
- 📄 **Curriculum**: PDF scaricabile direttamente dal sito
- 📬 **Contatti**: email, LinkedIn e GitHub

## 🛠️ Tecnologie utilizzate

- React
- TypeScript
- Vite
- Bootstrap e React-Bootstrap
- CSS personalizzato
- React Icons
- GitHub Actions
- GitHub Pages

## 📂 Struttura del progetto

```text
portfolio-louis/
├── .github/
│   └── workflows/
│       └── update-github-contributions.yml
├── public/
│   ├── data/
│   │   └── github-contributions.json
│   ├── projects/
│   ├── curriculum-louis-pagliaro.pdf
│   └── favicon.svg
├── scripts/
│   └── update-github-contributions.mjs
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── CommitSnake.tsx
│   │   ├── Contacts.tsx
│   │   ├── GitHubActivity.tsx
│   │   ├── Hero.tsx
│   │   ├── PortfolioNavbar.tsx
│   │   ├── ProfileSkills.tsx
│   │   └── Projects.tsx
│   ├── data/
│   │   └── portfolio.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
└── vite.config.ts
```

## 🧩 Come è stato costruito

Il portfolio è stato sviluppato un passaggio alla volta:

1. Creazione del progetto con Vite, React e TypeScript.
2. Impostazione del tema scuro con accenti viola.
3. Creazione della Navbar responsive.
4. Sviluppo della Hero e del mini-gioco Commit Snake.
5. Inserimento di Profilo, percorso Epicode e disponibilità.
6. Creazione dello stack interattivo delle competenze.
7. Aggiunta dei progetti con carosello, immagini e modale.
8. Collegamento dell'attività GitHub reale.
9. Automazione giornaliera dei contributi con GitHub Actions.
10. Creazione della sezione Contatti e del footer.
11. Controlli di accessibilità, responsive, sicurezza e build.
12. Pubblicazione tramite GitHub Pages.

Ogni sezione è stata verificata su localhost prima di passare alla successiva.

## 🚀 Progetti presentati

| Progetto | Descrizione |
| --- | --- |
| Spotify Clone Refactor | Refactoring di un'interfaccia musicale con React, TypeScript e API Deezer |
| Netflix React | Catalogo cinematografico con ricerca, dettagli, trailer e recensioni |
| SpaceNews TS | Notizie spaziali con React Router, pagina di dettaglio e preferiti |
| Meteo App React | Applicazione meteo con città preferite e temi dinamici |

## 📈 Attività GitHub

I contributi vengono recuperati automaticamente ogni giorno tramite **GitHub Actions** e salvati in:

```text
public/data/github-contributions.json
```

Il sito legge soltanto il file JSON generato. Nessun token viene inserito o esposto nel frontend.

## ♿ Accessibilità

Il portfolio include:

- navigazione da tastiera;
- focus visibile;
- etichette ARIA per pulsanti e collegamenti con sole icone;
- modale progetto chiudibile con pulsante, clic sullo sfondo e tasto `Esc`;
- ritorno del focus alla card dopo la chiusura della modale;
- rispetto di `prefers-reduced-motion`;
- layout responsive per desktop, tablet e telefono.

## 🔐 Sicurezza e privacy

- Nessun token o segreto nel frontend.
- File `.env` esclusi tramite `.gitignore`.
- Collegamenti esterni aperti con `rel="noreferrer"`.
- Nessun sistema di tracciamento aggiunto.
- Dati personali pubblicati limitati a quelli presenti nel curriculum e nei profili professionali.

## ▶️ Avvio locale

Installa le dipendenze:

```powershell
npm install
```

Avvia il server di sviluppo:

```powershell
npm run dev
```

Crea la build di produzione:

```powershell
npm run build
```

## 🌱 Miglioramenti futuri

- Anteprima 3D di Commit Snake con apertura in modale
- Pagine dedicate per i singoli progetti
- Filtro dei progetti per tecnologia
- Nuovi progetti Python e C++
- README dedicato per ogni progetto presentato
- Ottimizzazione e riorganizzazione del CSS
- Aggiornamento continuo di competenze, progetti e curriculum

## 📬 Contatti

- 💻 GitHub: https://github.com/Lokill0
- 💼 LinkedIn: https://www.linkedin.com/in/louis-pagliaro-63826a253
- 📧 Email: louispglr@gmail.com

---

Costruito durante il percorso **Full Stack AI Developer** con Epicode.