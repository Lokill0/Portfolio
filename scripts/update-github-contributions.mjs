import { mkdir, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Questo script gira in Node.js o GitHub Actions, mai nel browser.
// Il token arriva da una variabile d'ambiente e non viene scritto nel codice.
const username = process.env.GITHUB_USERNAME || "Lokill0";
const token =
    process.env.GH_CONTRIBUTIONS_TOKEN || process.env.GITHUB_TOKEN;

if (!token) {
    throw new Error(
        "Token GitHub mancante: imposta GH_CONTRIBUTIONS_TOKEN oppure GITHUB_TOKEN."
    );
}

// Chiediamo un anno di dati, poi nel portfolio mostriamo le ultime 26 settimane.
const to = new Date();
const from = new Date(to);
from.setFullYear(from.getFullYear() - 1);

const query = `
  query ContributionCalendar($login: String!, $from: DateTime!, $to: DateTime!) {
    user(login: $login) {
      contributionsCollection(from: $from, to: $to) {
        contributionCalendar {
          totalContributions
          weeks {
            contributionDays {
              date
              contributionCount
              contributionLevel
              weekday
            }
          }
        }
      }
    }
  }
`;

const response = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
        Accept: "application/vnd.github+json",
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        "X-GitHub-Api-Version": "2022-11-28",
    },
    body: JSON.stringify({
        query,
        variables: {
            login: username,
            from: from.toISOString(),
            to: to.toISOString(),
        },
    }),
});

if (!response.ok) {
    throw new Error(
        `GitHub ha risposto con errore ${response.status} ${response.statusText}.`
    );
}

const payload = await response.json();

if (payload.errors?.length) {
    const messages = payload.errors.map((error) => error.message).join("; ");
    throw new Error(`Errore GraphQL GitHub: ${messages}`);
}

const calendar =
    payload.data?.user?.contributionsCollection?.contributionCalendar;

if (!calendar?.weeks) {
    throw new Error("Risposta GitHub senza calendario dei contributi.");
}

// GitHub usa nomi come FIRST_QUARTILE; il componente usa numeri da 0 a 4.
const levelByName = {
    NONE: 0,
    FIRST_QUARTILE: 1,
    SECOND_QUARTILE: 2,
    THIRD_QUARTILE: 3,
    FOURTH_QUARTILE: 4,
};

const weeks = calendar.weeks.slice(-26).map((week) => ({
    contributionDays: week.contributionDays.map((day) => ({
        date: day.date,
        contributionCount: day.contributionCount,
        contributionLevel: levelByName[day.contributionLevel] ?? 0,
        weekday: day.weekday,
    })),
}));

// Il totale mostrato deve riferirsi ai sei mesi visibili, non a tutto l'anno.
const totalContributions = weeks.reduce(
    (weekTotal, week) =>
        weekTotal +
        week.contributionDays.reduce(
            (dayTotal, day) => dayTotal + day.contributionCount,
            0
        ),
    0
);

const output = {
    username,
    totalContributions,
    updatedAt: new Date().toISOString(),
    weeks,
};

const scriptDirectory = dirname(fileURLToPath(import.meta.url));
const outputPath = resolve(
    scriptDirectory,
    "../public/data/github-contributions.json"
);

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`, "utf8");

console.log(
    `Contributi aggiornati per ${username}: ${totalContributions} nelle ultime ${weeks.length} settimane.`
);