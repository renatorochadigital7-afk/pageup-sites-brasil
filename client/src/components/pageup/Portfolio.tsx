import { ArrowUpRight, LockKeyhole } from "lucide-react";
import { getPortfolio, Locale, PageCopy } from "../../content/pageup";

type Props = { locale: Locale; copy: PageCopy };

export default function Portfolio({ locale, copy }: Props) {
  const projects = getPortfolio(locale);

  return (
    <section className="section portfolio-section" id="projetos" aria-labelledby="portfolio-title">
      <div className="section__inner">
        <div className="section-heading section-heading--split" data-reveal>
          <div>
            <div className="eyebrow"><span className="eyebrow__dot" />{copy.portfolio.eyebrow}</div>
            <h2 id="portfolio-title">{copy.portfolio.title.split("\n").map((line, index) => <span key={line}>{index === 1 ? <em>{line}</em> : line}<br /></span>)}</h2>
          </div>
          <p>{copy.portfolio.description}</p>
        </div>

        <div className="project-grid">
          {projects.map((project, index) => {
            const isPhoto = project.imageKind === "photo";
            const projectDomain = new URL(project.url).hostname.replace(/^www\./, "");

            return (
              <a className={`project-card${index === 0 ? " project-card--feature" : ""}`} href={project.url} target="_blank" rel="noreferrer" key={project.name} data-reveal aria-label={`${project.name} — ${copy.portfolio.cardAction}`}>
                <div className={`project-card__image-wrap${isPhoto ? " project-card__image-wrap--photo" : " project-card__image-wrap--site"}`}>
                  {!isPhoto && (
                    <div className="project-card__chrome" aria-hidden="true">
                      <span className="project-card__chrome-dots"><i /><i /><i /></span>
                      <span className="project-card__chrome-url"><LockKeyhole size={10} />{projectDomain}</span>
                      <ArrowUpRight className="project-card__chrome-arrow" size={13} />
                    </div>
                  )}
                  <img src={`/portfolio/${project.image}`} alt={isPhoto ? `Imagem de projeto da ${project.name}` : `Captura do website ${project.name}`} loading={index < 2 ? "eager" : "lazy"} decoding="async" />
                  <span className="project-card__number">{String(index + 1).padStart(2, "0")} <i>/ 12</i></span>
                  <span className="project-card__open" aria-hidden="true"><ArrowUpRight size={19} /></span>
                </div>
                <div className="project-card__details">
                  <div><h3>{project.name}</h3><p>{project.category[locale]}</p></div>
                  <span className="project-card__action">{copy.portfolio.cardAction}<ArrowUpRight size={14} aria-hidden="true" /></span>
                </div>
              </a>
            );
          })}
        </div>

        <div className="portfolio-closer" data-reveal>
          <span>{copy.portfolio.closing}</span>
          <a href="#contato">{copy.portfolio.contactAction}<ArrowUpRight size={17} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  );
}
