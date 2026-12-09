import { copy } from '../data/copy';
import './Home.css';

export default function FablessIntro() {
  const {
    fablessStatement,
    theoreticalFrameworkStatement,
    commercialPotentialStatement,
    fablessDefinition,
  } = copy.en.home.min;
  const [statementLead, statementTail] = fablessStatement.split('Fabless firm');

  return (
    <section className="hm-fabless">
      <p className="hm-fabless__statement">
        {statementLead}Fabless<sup>*</sup> firm{statementTail}
      </p>
      <p className="hm-fabless__body">{theoreticalFrameworkStatement}</p>
      <p className="hm-fabless__body">{commercialPotentialStatement}</p>
      <p className="hm-fabless__definition">
        <sup>*</sup><strong>Fabless firms</strong> {fablessDefinition}
      </p>
    </section>
  );
}
