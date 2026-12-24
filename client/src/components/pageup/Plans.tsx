import { ArrowUpRight, Check, Cloud, Code2, ShieldCheck } from "lucide-react";
import { Locale, PageCopy, whatsappUrl } from "../../content/pageup";

type Props = { locale: Locale; copy: PageCopy };
const benefitIcons = [ShieldCheck, Cloud, Code2];

export default function Plans({ locale, copy }: Props) {
  return (
    <section className="section plans-section" id="solucoes" aria-labelledby="plans-title">
      <div className="section__inner">
        <div className="section-heading section-heading--center" data-reveal>
          <div className="eyebrow"><span className="eyebrow__dot" />{copy.plans.eyebrow}</div>
          <h2 id="plans-title">{copy.plans.title}</h2>
          <p>{copy.plans.description}</p>
        </div>

        <div className="plans-grid">
          {copy.plansData.map((plan, index) => (
            <article className={`plan-card${plan.featured ? " plan-card--featured" : ""}`} key={plan.name} data-reveal>
              <div className="plan-card__topline"><span>{plan.label}</span><span>{String(index + 1).padStart(2, "0")}</span></div>
              <h3>{plan.name}</h3>
              <p className="plan-card__description">{plan.description}</p>
              <div className="plan-card__price"><span>{copy.plans.currency}</span><strong>{plan.price}</strong></div>
              <p className="plan-card__caption">{copy.plans.priceCaption}</p>
              <ul>{plan.features.map((feature) => <li key={feature}><Check size={15} aria-hidden="true" />{feature}</li>)}</ul>
              <a className={plan.featured ? "button button--primary plan-card__cta" : "button button--outline plan-card__cta"} href={whatsappUrl(plan.message)} target="_blank" rel="noreferrer">{copy.plans.choosePlan}<ArrowUpRight size={16} aria-hidden="true" /></a>
              <p className="plan-card__fineprint">{locale === "br" ? "Sem cobrança antes da entrega do serviço." : "Sem compromisso nesta primeira conversa."}</p>
            </article>
          ))}
        </div>

        <div className="included-panel" data-reveal>
          <div className="included-panel__intro">
            <div className="eyebrow"><span className="eyebrow__dot" />{copy.plans.includedEyebrow}</div>
            <h3>{copy.plans.includedTitle}</h3>
            <p>{copy.plans.includedDescription}</p>
          </div>
          <div className="included-panel__list">
            {copy.plans.included.map((item, index) => {
              const Icon = benefitIcons[index];
              return <div className="included-item" key={item}><span className="included-item__icon"><Icon size={19} aria-hidden="true" /></span><span>{item}</span></div>;
            })}
          </div>
          <p className="included-panel__note">{copy.plans.note}</p>
        </div>
      </div>
    </section>
  );
}
