import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { getPortfolio, Locale, PageCopy, whatsappUrl } from "../../content/pageup";

const generatedHero = "/manus-storage/public/async-images/PCP4qGnCu4BlydfKUfVv7w/image-1.webp";

type Props = { locale: Locale; copy: PageCopy };

export default function Hero({ locale, copy }: Props) {
  const featuredProject = getPortfolio(locale)[0];

  return (
    <section className="hero-section" id="inicio" aria-labelledby="hero-title">
      <div className="hero-section__inner">
        <div className="hero-copy" data-reveal>
          <div className="eyebrow"><span className="eyebrow__dot" />{copy.hero.eyebrow}</div>
          <h1 id="hero-title">{copy.hero.titleStart}<br /><em>{copy.hero.titleEmphasis}</em></h1>
          <p className="hero-copy__description">{copy.hero.description}</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#projetos">{copy.hero.primaryCta}<ArrowRight size={17} aria-hidden="true" /></a>
            <a className="button button--text" href={whatsappUrl(copy.contact.shortMessage)} target="_blank" rel="noreferrer">{copy.hero.secondaryCta}<ArrowUpRight size={17} aria-hidden="true" /></a>
          </div>
          <a className="hero-scroll" href="#projetos"><span className="hero-scroll__icon"><ArrowDown size={15} aria-hidden="true" /></span><span>Role para explorar</span></a>
        </div>

        <div className="hero-visual" data-reveal>
          <img className="hero-visual__image" src={generatedHero} alt={copy.hero.alt} fetchPriority="high" />
          <div className="hero-visual__wash" aria-hidden="true" />
          <div className="hero-visual__index"><Sparkles size={14} aria-hidden="true" /><span>PAGEUP® · 2026</span><b>01 / 12</b></div>
          <a className="hero-project-card" href={featuredProject.url} target="_blank" rel="noreferrer" aria-label={`${copy.hero.featuredLabel}: ${featuredProject.name}`}>
            <img src={`/portfolio/${featuredProject.image}`} alt="" />
            <span className="hero-project-card__text"><small>{copy.hero.featuredLabel}</small><strong>{featuredProject.name}</strong><em>{featuredProject.category[locale]}</em></span>
            <span className="hero-project-card__arrow"><ArrowUpRight size={16} aria-hidden="true" /></span>
          </a>
        </div>
      </div>
      <div className="hero-bottomline" aria-hidden="true"><span>Design digital</span><span>Experiência digital</span><span>Websites responsivos</span></div>
    </section>
  );
}
