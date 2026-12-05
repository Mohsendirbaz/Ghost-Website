import { useSearchParams } from 'react-router-dom';
import {
  Atom,
  Camera,
  Car,
  Compass,
  Gauge,
  GitBranch,
  Globe,
  Radar,
  ShieldCheck,
  Telescope,
  Thermometer,
  Waves,
} from 'lucide-react';
import { FUN_SIMULATIONS } from '../data/funSimulations';
import './FunSimulations.css';

const SIMULATION_ICONS = [
  Globe,
  Telescope,
  Waves,
  Thermometer,
  ShieldCheck,
  Radar,
  GitBranch,
  Compass,
  Car,
  Camera,
  Gauge,
  Atom,
];

export default function FunSimulations() {
  const [searchParams, setSearchParams] = useSearchParams();
  const selectedSlug = searchParams.get('sim');
  const selectedIndex = FUN_SIMULATIONS.findIndex((simulation) => simulation.slug === selectedSlug);
  const activeIndex = selectedIndex < 0 ? 0 : selectedIndex;
  const activeSimulation = FUN_SIMULATIONS[activeIndex];
  const activeSrc = `/simulations/${activeSimulation.file}`;

  const selectSimulation = (slug) => {
    setSearchParams({ sim: slug });
  };

  return (
    <main id="main-content" className="funsim">
      <header className="funsim__header">
        <div className="funsim__heading">
          <p className="funsim__eyebrow">12 interactive worlds</p>
          <h1 className="funsim__h1">FunTastic Simulations</h1>
        </div>

        <nav className="funsim__ribbon" aria-label="Choose a simulation">
          {FUN_SIMULATIONS.map((simulation, index) => {
            const Icon = SIMULATION_ICONS[index];
            const isActive = index === activeIndex;

            return (
              <button
                key={simulation.slug}
                type="button"
                className={`funsim__ribbon-item${isActive ? ' is-active' : ''}`}
                aria-label={`${index + 1}. ${simulation.title}`}
                aria-current={isActive ? 'true' : undefined}
                aria-pressed={isActive}
                title={simulation.title}
                onClick={() => selectSimulation(simulation.slug)}
              >
                <Icon aria-hidden="true" />
                <span>{String(index + 1).padStart(2, '0')}</span>
              </button>
            );
          })}
        </nav>

        <div className="funsim__details" aria-live="polite">
          <div className="funsim__description">
            <h2 className="funsim__title">{activeSimulation.title}</h2>
            <p className="funsim__concepts">{activeSimulation.concepts}</p>
          </div>
          <div className="funsim__actions">
            <a href={activeSrc} target="_blank" rel="noopener noreferrer">
              Open full screen ↗
            </a>
            <a href={activeSrc} download={activeSimulation.file}>
              Download
            </a>
          </div>
        </div>
      </header>

      <section className="funsim__stage" aria-label={activeSimulation.title}>
        <iframe
          key={activeSimulation.slug}
          src={activeSrc}
          title={activeSimulation.title}
          loading="eager"
          allowFullScreen
        />
      </section>
    </main>
  );
}
