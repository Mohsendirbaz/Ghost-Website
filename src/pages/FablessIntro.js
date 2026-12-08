import { copy } from '../data/copy';
import './Home.css';

export default function FablessIntro() {
  const { fablessStatement, fablessDefinition } = copy.en.home.min;

  return (
    <section className="hm-fabless">
      <p className="hm-fabless__statement">{fablessStatement}</p>
      <p className="hm-fabless__definition">
        <strong>Fabless firms</strong> {fablessDefinition}
      </p>
    </section>
  );
}
