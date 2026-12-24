import { ArrowRight, Sparkles } from "lucide-react";
import { PageCopy } from "../../content/pageup";

type Props = { copy: PageCopy };

export default function Process({ copy }: Props) {
  return (
    <section className="section process-section" id="processo" aria-labelledby="process-title">
      <div className="section__inner process-layout">
        <div className="process-copy" data-reveal>
          <div className="eyebrow"><span className="eyebrow__dot" />{copy.process.eyebrow}</div>
          <h2 id="process-title">{copy.process.title.split("\n").map((line, index) => <span key={line}>{index === 1 ? <em>{line}</em> : line}<br /></span>)}</h2>
          <p className="process-copy__intro">{copy.process.description}</p>
          <div className="process-steps">
            {copy.process.steps.map((step, index) => (
              <div className="process-step" key={step.number}>
                <span className="process-step__number">{step.number}</span>
                <div><h3>{step.title}</h3><p>{step.description}</p></div>
                {index < copy.process.steps.length - 1 && <ArrowRight className="process-step__arrow" size={18} aria-hidden="true" />}
              </div>
            ))}
          </div>
        </div>
        <figure className="process-visual" data-reveal role="img" aria-label={copy.process.imageAlt}>
          <div className="process-visual__panel" aria-hidden="true">
            <div className="process-visual__header">
              <span className="process-visual__brand"><b>P.</b><span>PAGEUP<br /><small>WEB STUDIO</small></span></span>
              <span className="process-visual__status"><i />{copy.process.steps.length} etapas</span>
            </div>
            <div className="process-visual__rule" />
            <div className="process-visual__intro">
              <span><Sparkles size={13} /> PAGEUP SITES</span>
              <strong>{copy.process.steps[0].title}</strong>
              <i /><i /><i />
            </div>
            <div className="process-visual__timeline">
              {copy.process.steps.map((step, index) => (
                <div className={`process-visual__phase${index === copy.process.steps.length - 1 ? " process-visual__phase--complete" : ""}`} key={step.number}>
                  <span className="process-visual__phase-number">{step.number}</span>
                  <strong>{step.title}</strong>
                  <span className="process-visual__phase-mark">{index === copy.process.steps.length - 1 ? "✓" : "↗"}</span>
                </div>
              ))}
            </div>
          </div>
          <figcaption><span className="process-visual__mark"><Sparkles size={14} aria-hidden="true" /></span>{copy.process.imageCaption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
