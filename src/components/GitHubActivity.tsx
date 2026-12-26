import { useEffect, useState } from "react";
import { FaGithub } from "react-icons/fa";

// Un singolo giorno del calendario dei contributi.
type ContributionDay = {
    date: string;
    contributionCount: number;
    contributionLevel: number;
};

// Una settimana contiene i giorni da mostrare in una colonna.
type ContributionWeek = {
    contributionDays: ContributionDay[];
};

// Forma completa del file JSON generato da GitHub Actions.
type GitHubContributions = {
    username: string;
    totalContributions: number;
    updatedAt: string | null;
    weeks: ContributionWeek[];
};

const GitHubActivity = () => {
    // Dati caricati dal JSON. All'inizio non abbiamo ancora nulla.
    const [data, setData] = useState<GitHubContributions | null>(null);

    // Stati separati per caricamento ed errore.
    const [isLoading, setIsLoading] = useState(true);
    const [hasError, setHasError] = useState(false);

    useEffect(() => {
        // Evita di aggiornare lo stato se il componente viene smontato
        // prima che la richiesta finisca.
        let isMounted = true;

        const loadContributions = async () => {
            try {
                // BASE_URL rende il percorso corretto anche su GitHub Pages.
                const response = await fetch(
                    `${import.meta.env.BASE_URL}data/github-contributions.json`
                );

                if (!response.ok) {
                    throw new Error("Impossibile caricare i contributi GitHub");
                }

                const contributions = (await response.json()) as GitHubContributions;

                if (isMounted) {
                    setData(contributions);
                }
            } catch {
                if (isMounted) {
                    setHasError(true);
                }
            } finally {
                if (isMounted) {
                    setIsLoading(false);
                }
            }
        };

        loadContributions();

        return () => {
            isMounted = false;
        };
    }, []);

    const hasContributions = Boolean(data && data.weeks.length > 0);

    return (
        <section className="github-activity" aria-labelledby="github-activity-title">
            <div className="github-activity-heading">
                <div>
                    <p className="section-eyebrow">GitHub</p>
                    <h3 id="github-activity-title">Attività GitHub</h3>
                    <p className="github-activity-description">
                        Contributi degli ultimi sei mesi.
                    </p>
                </div>

                <a
                    className="github-activity-link"
                    href="https://github.com/Lokill0"
                    target="_blank"
                    rel="noreferrer"
                >
                    <FaGithub aria-hidden="true" />
                    Vedi profilo GitHub
                </a>
            </div>

            {isLoading && (
                <p className="github-activity-status" role="status">
                    Caricamento attività GitHub…
                </p>
            )}

            {!isLoading && hasError && (
                <p className="github-activity-status" role="status">
                    Attività GitHub temporaneamente non disponibile.
                </p>
            )}

            {!isLoading && !hasError && !hasContributions && (
                <p className="github-activity-status" role="status">
                    I dati dei contributi saranno disponibili a breve.
                </p>
            )}

            {!isLoading && !hasError && data && hasContributions && (
                <>
                    <p className="github-activity-total">
                        <strong>{data.totalContributions}</strong> contributi negli ultimi
                        sei mesi
                    </p>

                    <div
                        className="github-activity-scroll"
                        role="img"
                        aria-label={`Grafico con ${data.totalContributions} contributi GitHub negli ultimi sei mesi`}
                    >
                        <div className="github-activity-grid" aria-hidden="true">
                            {data.weeks.map((week, weekIndex) => (
                                <div className="github-activity-week" key={weekIndex}>
                                    {week.contributionDays.map((day) => (
                                        <span
                                            className={`github-activity-day level-${day.contributionLevel}`}
                                            key={day.date}
                                            title={`${day.date}: ${day.contributionCount} contributi`}
                                        />
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="github-activity-legend" aria-hidden="true">
                        <span>Meno</span>
                        <span className="github-activity-day level-0" />
                        <span className="github-activity-day level-1" />
                        <span className="github-activity-day level-2" />
                        <span className="github-activity-day level-3" />
                        <span className="github-activity-day level-4" />
                        <span>Più</span>
                    </div>
                </>
            )}
        </section>
    );
};

export default GitHubActivity;