import { ArrowDown, ArrowRight, ArrowUpRight, LockKeyhole, Sparkles } from "lucide-react";
import { PageCopy, whatsappUrl } from "../../content/pageup";

type Props = { copy: PageCopy };

export default function Hero({ copy }: Props) {
  const startingPrice = `${copy.plans.currency} ${copy.plansData[0].price}`;

  return (
    <section className="hero-section" id="inicio" aria-labelledby="hero-title">
      <div className="hero-section__inner">
        <div className="hero-copy" data-reveal>
          <div className="hero-copy__eyebrow"><span className="eyebrow__dot" /><span>{copy.hero.eyebrow}</span><b>01 — BRASIL</b></div>
          <h1 id="hero-title"><span>{copy.hero.titleStart}</span><em>{copy.hero.titleEmphasis}</em></h1>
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

        <div className="hero-stage" data-reveal role="group" aria-label={copy.hero.alt}>
          <div className="hero-stage__halo" aria-hidden="true" />
          <div className="hero-stage__orbit" aria-hidden="true"><span /><span /><span /></div>
          <div className="hero-stage__label" aria-hidden="true"><i />{copy.hero.featuredLabel}</div>
          <div className="hero-browser" aria-hidden="true">
            <div className="hero-browser__bar">
              <span className="hero-browser__dots"><i /><i /><i /></span>
              <span className="hero-browser__address"><LockKeyhole size={11} /><span>www.pageupsites.com</span></span>
              <span className="hero-browser__external"><ArrowUpRight size={14} /></span>
            </div>
            <div className="hero-browser__screen">
              <div className="hero-studio-preview">
                <div className="hero-studio-preview__nav">
                  <span className="hero-studio-preview__brand"><img src="/brand/pageup-sites-mark.svg" alt="" /><strong>PageUp <small>SITES</small></strong></span>
                  <span className="hero-studio-preview__links"><i>Planos</i><i>Projetos</i><i>Contato</i></span>
                  <span className="hero-studio-preview__contact">Fale conosco <ArrowUpRight size={11} /></span>
                </div>
                <div className="hero-studio-preview__body">
                  <div className="hero-studio-preview__copy">
                  <span className="hero-studio-preview__eyebrow">Presença digital · Brasil</span>
                  <h2>Sites e landing pages para marcas reais.</h2>
                  <span className="hero-studio-preview__description">Design profissional para apresentar o valor do seu negócio.</span>
                  <span className="hero-studio-preview__button">Conheça os planos <ArrowRight size={12} /></span>
                  </div>
                  <div className="hero-studio-preview__visual">
                    <small>PAGEUP® · SITES</small>
                    <strong>Sites</strong>
                    <em>&amp; landing pages</em>
                    <span>Profissionais. Responsivos.</span>
                  </div>
                </div>
                <div className="hero-studio-preview__services">
                  <div><small>01</small><strong>Landing pages</strong></div>
                  <div><small>02</small><strong>Sites profissionais</strong></div>
                  <div><small>03</small><strong>Design responsivo</strong></div>
                </div>
              </div>
            </div>
            <div className="hero-browser__footline"><span><i />PageUp Sites</span><span>Criação digital · Brasil</span></div>
          </div>
          <a className="hero-project-card" href="#solucoes" aria-label="Ver planos e preços em reais">
            <span className="hero-project-card__index" aria-hidden="true">R$</span>
            <span className="hero-project-card__text">
              <small>Planos PageUp</small>
              <strong>Veja os planos</strong>
              <em>Opções e preços em reais</em>
            </span>
            <span className="hero-project-card__arrow"><ArrowUpRight size={17} aria-hidden="true" /></span>
          </a>
          <div className="hero-stage__count" aria-label={`12 ${copy.hero.projectCountLabel}`}>
            <strong>12</strong><span>{copy.hero.projectCountLabel}</span>
          </div>
          <span className="hero-stage__spark" aria-hidden="true"><Sparkles size={18} /></span>
        </div>
      </div>
      <div className="hero-bottomline" aria-hidden="true"><span>Estratégia &amp; design</span><span>Sites para marcas reais</span><span>Feito pela PageUp</span></div>
    </section>
  );
}
