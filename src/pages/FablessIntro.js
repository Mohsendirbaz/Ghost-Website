import { copy } from '../data/copy';
import './Home.css';

export default function FablessIntro() {
  const { fablessTitle, fablessStatement, fablessDefinitionLead, fablessDefinition } =
    copy.en.home.min;

  return (
    <section className="hm-fabless" aria-labelledby="hm-fabless-title">
      <h2 className="hm-fabless__title" id="hm-fabless-title">{fablessTitle}</h2>
      <p className="hm-fabless__statement">{fablessStatement}</p>
      <p className="hm-fabless__definition">
        <strong>{fablessDefinitionLead}</strong>{fablessDefinition}
      </p>
    </section>
  );
}
