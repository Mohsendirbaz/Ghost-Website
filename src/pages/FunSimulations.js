import { useLang } from '../context/LanguageContext';
import { copy } from '../data/copy';
import Breadcrumb from '../components/Breadcrumb';
import { FUN_SIMULATIONS } from '../data/funSimulations';
import './FunSimulations.css';

/**
 * FunTastic Simulations — a dedicated page for the twelve fully vetted,
 * self-contained HTML simulations in public/simulations/.
 *
 * Layout (per the founder's spec): a vertical column of simulations. Each
 * row spans the full viewport width — a caption panel on the left taking
 * one quarter of the width (title, key concepts, description, View and
 * Download actions) and the live simulation filling the remaining three
 * quarters, one full viewport tall so exactly one simulation fills the
 * screen at a time. Iframes carry no sandbox: every feature of each
 * simulation is available, exactly as in the standalone file.
 */
export default function FunSimulations() {
  const { lang } = useLang();

  return (
    <main id="main-content" className="funsim">
      <Breadcrumb
        crumbs={[
          { label: copy[lang].breadcrumb.home, to: `/${lang}` },
          { label: 'FunTastic Simulations' },
        ]}
      />

      <header className="funsim__intro">
        <h1 className="funsim__h1">Enjoy Some FunTastic Simulations!</h1>
        <p className="funsim__lede">
          Twelve interactive simulations, each one a complete world that runs
          entirely in your browser — nothing is sent to a server. Scroll
          through them, press the buttons, drag the sliders: every control
          works. Open any simulation full-screen, or download it and run it
          offline whenever you like.
        </p>
      </header>

      <div className="funsim__column">
        {FUN_SIMULATIONS.map((sim, i) => {
          const src = `/simulations/${sim.file}`;
          return (
            <section className="funsim__row" key={sim.slug} aria-label={sim.title}>
              <aside className="funsim__panel">
                <p className="funsim__num">
                  {String(i + 1).padStart(2, '0')} / {FUN_SIMULATIONS.length}
                </p>
                <h2 className="funsim__title">{sim.title}</h2>
                <h3 className="funsim__concepts">{sim.concepts}</h3>
                <p className="funsim__desc">{sim.description}</p>
                <div className="funsim__actions">
                  <a
                    className="btn btn-primary"
                    href={src}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View full screen ↗
                  </a>
                  <a className="btn" href={src} download={sim.file}>
                    Download
                  </a>
                </div>
              </aside>
              <div className="funsim__stage">
                <iframe
                  src={src}
                  title={sim.title}
                  loading="lazy"
                  allowFullScreen
                />
              </div>
            </section>
          );
        })}
      </div>
    </main>
  );
}
