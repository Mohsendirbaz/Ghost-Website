import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { copy } from '../data/copy';
import Breadcrumb from '../components/Breadcrumb';
import './Gifts.css';
import './FunSimulations.css';

/**
 * The Manuscript Tuner — a subpage of A Little Gift (English only).
 *
 * The working Tonal Flow Meter React app is embedded here: its production
 * build lives in public/gifts/manuscript-tuner/ (index.html + assets, built
 * with a relative base so it serves from that subpath) and runs in the
 * stage on the right, exactly as the FunTastic Simulations are served —
 * iframe with no sandbox, so every feature of the tuner works. The three
 * inputs live inside the tuner itself: the visitor's LLM key (stored only
 * in their own browser, sent only to their LLM provider), the manuscript
 * (Markdown or plain text, read locally), and the one statement whose
 * effects propagate across every section. The tuner's metrics are the
 * mechanism: they propagate the effect across the hierarchy and enforce
 * the new equilibrium, with agents revising section by section until the
 * five convergence criteria below hold.
 */
const TUNER_SRC = '/gifts/manuscript-tuner/index.html';

const CONVERGENCE = [
  {
    name: 'Stability',
    text: 'the largest tone-vector move across affected sections is under 0.02 between rounds, and word-count change under 1%.',
  },
  {
    name: 'Invariants',
    text: 'the I1–I6 budgets all sit inside their bands.',
  },
  {
    name: 'Flow',
    text: 'surface tension γ ≤ 0.6 and tortuosity τ ≤ 1.5 on affected boundaries, no worse than before the statement.',
  },
  {
    name: 'Conservation',
    text: 'total word-count change essentially zero, and no section below the 30-word floor.',
  },
  {
    name: 'Nullification stability',
    text: 'the set of affected seats is unchanged for two consecutive rounds, with no new role-displacing change beyond the statement itself.',
  },
];

export default function ManuscriptTuner() {
  const { lang } = useLang();

  return (
    <main id="main-content" className="gift">
      <Breadcrumb
        crumbs={[
          { label: copy[lang].breadcrumb.home, to: `/${lang}` },
          { label: 'A Little Gift', to: '/en/gifts' },
          { label: 'Manuscript Tuner' },
        ]}
      />

      <header className="gift__intro">
        <p className="gift__eyebrow">A Little Gift · Subpage</p>
        <h1 className="gift__h1">The Manuscript Tuner</h1>
        <p className="gift__lede">
          Change your mind about one thing, and let it ripple through the
          whole manuscript. The tuner&rsquo;s metrics are the mechanism: they
          propagate the effect across the hierarchy and enforce the new
          equilibrium, with agents revising section by section until the
          convergence criteria hold.
        </p>
        <div className="gift__chips">
          <span className="gift__chip">
            You supply: <b>LLM key</b> · <b>manuscript</b> · <b>one statement</b>
          </span>
          <span className="gift__chip">Key stays in your browser</span>
          <span className="gift__chip">Runs entirely in your browser</span>
        </div>
      </header>

      <section className="funsim__row" aria-label="The Manuscript Tuner">
        <aside className="funsim__panel">
          <p className="funsim__num">A LITTLE GIFT · TUNER</p>
          <h2 className="funsim__title">The Manuscript Tuner</h2>
          <h3 className="funsim__concepts">One statement, every section</h3>
          <p className="funsim__desc">
            Inside the tuner you supply three things and nothing else: your
            LLM key (OpenAI-compatible, kept only in your browser and sent
            only to your LLM provider), your manuscript (Markdown or plain
            text, read locally), and the one statement whose effects should
            propagate across every section. The tuner then revises the
            affected sections, recomputes the whole manuscript, and repeats
            until the new equilibrium holds — or reports non-converged with
            the outstanding residuals, rather than claiming it landed.
          </p>
          <div className="funsim__actions">
            <a
              className="btn btn-primary"
              href={TUNER_SRC}
              target="_blank"
              rel="noopener noreferrer"
            >
              View full screen ↗
            </a>
          </div>
        </aside>
        <div className="funsim__stage">
          <iframe
            src={TUNER_SRC}
            title="The Manuscript Tuner"
            loading="lazy"
            allowFullScreen
          />
        </div>
      </section>

      <h2 className="gift__h2">How it knows when it has landed</h2>
      <p className="gift__sub">
        A pre-specified dynamic model, not the LLM&rsquo;s judgement. All five
        must hold.
      </p>
      {CONVERGENCE.map((c) => (
        <div className="gift__crit" key={c.name}>
          <b>{c.name}</b> — {c.text}
        </div>
      ))}
      <p className="gift__sub">
        It stops when all five hold, or after six rounds, or when the token
        budget runs out — and then it reports non-converged with the
        outstanding residuals, rather than claiming it landed.
      </p>

      <p className="gift__note">
        <Link to="/en/gifts">← Back to A Little Gift</Link>
      </p>
    </main>
  );
}
