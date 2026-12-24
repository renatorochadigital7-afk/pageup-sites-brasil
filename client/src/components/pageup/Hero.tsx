import { ArrowDown, ArrowRight, ArrowUpRight, LockKeyhole, Sparkles } from "lucide-react";
import { getPortfolio, Locale, PageCopy, whatsappUrl } from "../../content/pageup";

type Props = { locale: Locale; copy: PageCopy };

export default function Hero({ locale, copy }: Props) {
  const featuredProject = getPortfolio(locale)[0];
  const projectDomain = new URL(featuredProject.url).hostname.replace(/^www\./, "");
  const startingPrice = `${copy.plans.currency} ${copy.plansData[0].price}`;

  return (
    <section className="hero-section" id="inicio" aria-labelledby="hero-title">
      <div className="hero-section__inner">
        <div className="hero-copy" data-reveal>
          <div className="eyebrow"><span className="eyebrow__dot" />{copy.hero.eyebrow}</div>
          <h1 id="hero-title">{copy.hero.titleStart}<br /><em>{copy.hero.titleEmphasis}</em></h1>
          <p className="hero-copy__description">{copy.hero.description}</p>
          <div className="hero-copy__price">
            <span className="hero-copy__price-icon"><Sparkles size={15} aria-hidden="true" /></span>
            <span className="hero-copy__price-label">{copy.hero.priceLabel}</span>
            <strong>{startingPrice}</strong>
            <span className="hero-copy__price-plan">{copy.plansData[0].name}</span>
          </div>
          <div className="hero-actions">
            <a className="button button--primary" href="#projetos">{copy.hero.primaryCta}<ArrowRight size={17} aria-hidden="true" /></a>
            <a className="button button--text" href={whatsappUrl(copy.contact.shortMessage)} target="_blank" rel="noreferrer">{copy.hero.secondaryCta}<ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <a className="hero-scroll" href="#projetos"><span className="hero-scroll__icon"><ArrowDown size={15} aria-hidden="true" /></span><span>{copy.hero.scrollHint}</span></a>
        </div>

        <div className="hero-stage" data-reveal role="group" aria-label={`${copy.hero.featuredLabel}: ${featuredProject.name}`}>
          <div className="hero-stage__halo" aria-hidden="true" />
          <div className="hero-stage__orbit" aria-hidden="true"><span /><span /><span /></div>
          <a className="hero-browser" href={featuredProject.url} target="_blank" rel="noreferrer" aria-label={`Abrir o website ${featuredProject.name}`}>
            <div className="hero-browser__bar" aria-hidden="true">
              <span className="hero-browser__dots"><i /><i /><i /></span>
              <span className="hero-browser__address"><LockKeyhole size={11} /><span>{projectDomain}</span></span>
              <span className="hero-browser__external"><ArrowUpRight size={14} /></span>
            </div>
            <div className="hero-browser__screen">
              <img src={`/portfolio/${featuredProject.image}`} alt={`${copy.hero.alt} ${featuredProject.name}.`} fetchPriority="high" decoding="async" />
            </div>
            <div className="hero-browser__footline" aria-hidden="true">
              <span><i />{copy.hero.featuredLabel}</span><span>PAGEUP® · 2026</span>
            </div>
          </a>
          <a className="hero-project-card" href={featuredProject.url} target="_blank" rel="noreferrer">
            <span className="hero-project-card__index">01 / 12</span>
            <span className="hero-project-card__text">
              <small>{copy.hero.featuredLabel}</small>
              <strong>{featuredProject.name}</strong>
              <em>{featuredProject.category[locale]}</em>
            </span>
            <span className="hero-project-card__arrow"><ArrowUpRight size={17} aria-hidden="true" /></span>
          </a>
          <div className="hero-stage__count" aria-label={`12 ${copy.hero.projectCountLabel}`}>
            <strong>12</strong><span>{copy.hero.projectCountLabel}</span>
          </div>
          <span className="hero-stage__spark" aria-hidden="true"><Sparkles size={18} /></span>
        </div>
      </div>
      <div className="hero-bottomline" aria-hidden="true"><span>Design digital</span><span>Experiência digital</span><span>Websites responsivos</span></div>
    </section>
  );
}
