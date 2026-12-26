import { useState } from "react";
import {
  profileData,
  skills,
  type SkillCategory,
} from "../data/portfolio";

const skillCategories: SkillCategory[] = [
  "Frontend",
  "Dati e API",
  "Strumenti",
  "Altri Linguaggi",
];

export function ProfileSkills() {
  const [selectedSkillId, setSelectedSkillId] = useState("react");

  const selectedSkill =
    skills.find((skill) => skill.id === selectedSkillId) ?? skills[0];

  return (
    <section
      id="profilo"
      className="profile-skills"
      aria-labelledby="profile-skills-title"
    >
      <div className="container">
        <p className="section-eyebrow">Profilo</p>

        <h2 id="profile-skills-title">Profilo e competenze</h2>

        <p className="profile-introduction">
          {profileData.introduction}
        </p>

        <article className="work-style">
          <h3>Come lavoro</h3>
          <p>{profileData.workStyle}</p>
        </article>

        <div className="profile-skills-grid">
          <article
            id="competenze"
            className="profile-card profile-card-stack"
            aria-labelledby="stack-title"
          >
            <h3 id="stack-title">Stack principale</h3>

            {skillCategories.map((category) => (
              <div className="skill-category" key={category}>
                <h4>{category}</h4>

                <div className="skill-buttons">
                  {skills
                    .filter((skill) => skill.category === category)
                    .map((skill) => (
                      <button
                        key={skill.id}
                        type="button"
                        className={
                          skill.id === selectedSkillId
                            ? "skill-button skill-button-selected"
                            : "skill-button"
                        }
                        aria-pressed={skill.id === selectedSkillId}
                        onClick={() => setSelectedSkillId(skill.id)}
                      >
                        {skill.name}
                      </button>
                    ))}
                </div>
              </div>
            ))}

            <div className="selected-skill" aria-live="polite">
              <h4>{selectedSkill.name}</h4>
              <p>{selectedSkill.description}</p>

              <div className="skill-metrics">
                {selectedSkill.metrics.map((metric) => (
                  <div className="skill-metric" key={metric.label}>
                    <div className="skill-metric-heading">
                      <span>{metric.label}</span>
                      <span>{metric.value}%</span>
                    </div>

                    <div
                      className="skill-metric-bar"
                      role="progressbar"
                      aria-label={`${selectedSkill.name}, ${metric.label}`}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={metric.value}
                    >
                      <span style={{ width: `${metric.value}%` }} />
                    </div>
                  </div>
                ))}
              </div>

              <p className="metrics-note">{profileData.metricsNote}</p>
            </div>
          </article>

          <article className="profile-card profile-card-education">
            <h3>{profileData.education.title}</h3>
            <p className="profile-card-highlight">
              {profileData.education.program}
            </p>
            <p>{profileData.education.period}</p>
            <p>{profileData.education.description}</p>
          </article>

          <article className="profile-card profile-card-availability">
            <h3>{profileData.availability.title}</h3>

            <dl className="availability-list">
              <div className="availability-row">
                <dt>Da</dt>
                <dd>{profileData.availability.start}</dd>
              </div>

              <div className="availability-row">
                <dt>Ruoli</dt>
                <dd>{profileData.availability.roles}</dd>
              </div>

              <div className="availability-row">
                <dt>Modalità</dt>
                <dd>{profileData.availability.location}</dd>
              </div>

              <div className="availability-row">
                <dt>Orario</dt>
                <dd>{profileData.availability.schedule}</dd>
              </div>
            </dl>

            <a
              className="curriculum-button"
              href={`${import.meta.env.BASE_URL}curriculum-louis-pagliaro.pdf`}
              download
            >
              Scarica il mio curriculum
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}