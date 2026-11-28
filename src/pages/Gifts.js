import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { copy } from '../data/copy';
import Breadcrumb from '../components/Breadcrumb';
import './Gifts.css';

/**
 * A Little Gift for Ghost Visitors — the hub page (English only).
 * One button on the home page leads here; from here each free thing has
 * its own subpage: the Library of Productivity Tools and the Manuscript
 * Tuner, with room for more free things to join the shelf later.
 */
export default function Gifts() {
  const { lang } = useLang();

  return (
    <main id="main-content" className="gift">
      <Breadcrumb
        crumbs={[
          { label: copy[lang].breadcrumb.home, to: `/${lang}` },
          { label: 'A Little Gift' },
        ]}
      />

      <header className="gift__intro">
        <p className="gift__eyebrow">Keystone by Ghost · Free, forever</p>
        <h1 className="gift__h1">A Little Gift for Ghost Visitors</h1>
        <p className="gift__lede">
          A shelf of free things from Ghost. Take what helps, keep it, and
          come back for more — no account, no sign-up, nothing sent to a
          server.
        </p>
        <div className="gift__chips">
          <span className="gift__chip"><b>45</b> free tools in the library</span>
          <span className="gift__chip"><b>Manuscript Tuner</b> — tune a whole manuscript from one sentence</span>
          <span className="gift__chip"><b>No account</b> · no sign-up</span>
          <span className="gift__chip">More free things to come</span>
        </div>
      </header>

      <h2 className="gift__h2">What&rsquo;s on the shelf</h2>
      <p className="gift__sub">
        Each one is its own place, under this roof. Pick one and it opens as
        a full page of its own.
      </p>

      <div className="gift__assort">
        <article className="gift__acard gift__acard--live">
          <span className="gift__tag">Subpage · /gifts/library</span>
          <h3>The Library of Productivity Tools</h3>
          <p>
            Forty-five small tools that run in your browser — for selling a
            home, running a practice, doing your work, living your life.
            Every application downloads as its HTML file, with its
            instruction manual as a PDF.
          </p>
          <p className="gift__meta">45 tools · HTML + PDF manual each</p>
          <div className="gift__actions">
            <Link className="btn btn-primary" to="/en/gifts/library">
              Browse the library →
            </Link>
          </div>
        </article>

        <article className="gift__acard gift__acard--live">
          <span className="gift__tag">Subpage · /gifts/manuscript-tuner</span>
          <h3>The Manuscript Tuner</h3>
          <p>
            Change your mind about one thing, and let it ripple through the
            whole manuscript. You supply the manuscript and one sentence; the
            tuner propagates its effects across every section, with agents
            revising until the new equilibrium holds.
          </p>
          <p className="gift__meta">
            Needs only your LLM key, your manuscript, one statement
          </p>
          <div className="gift__actions">
            <Link className="btn btn-primary" to="/en/gifts/manuscript-tuner">
              Open the tuner →
            </Link>
          </div>
        </article>

        <article className="gift__acard gift__acard--soon">
          <span className="gift__tag">Coming</span>
          <h3>More free things</h3>
          <p>
            This shelf grows. New free things from Ghost will appear here as
            their own subpages — same rule every time: free, no account,
            yours to keep.
          </p>
          <p className="gift__meta">Suggest one? Tell us what would help.</p>
        </article>
      </div>

      <div className="gift__steps">
        <div className="gift__step">
          <b>1 · Arrive from the home page</b>
          <span>One button — “A Little Gift” — brings you here.</span>
        </div>
        <div className="gift__step">
          <b>2 · Choose a subpage</b>
          <span>The library, the tuner, or whatever joins the shelf next.</span>
        </div>
        <div className="gift__step">
          <b>3 · Take it with you</b>
          <span>Download a tool, or tune a manuscript, and keep the result.</span>
        </div>
      </div>

      <section className="gift__band">
        <h2 className="gift__h2">Why free?</h2>
        <p className="gift__motto">One percent better, every day.</p>
        <p>
          A small gain, kept every day, compounds into a different life and a
          different business. These tools are Ghost&rsquo;s way of handing that
          first percent to anyone who visits — no account, no price, no catch.
        </p>
      </section>

      <h2 className="gift__h2">Questions, answered</h2>
      <details className="gift__faq" open>
        <summary>Is it really free?</summary>
        <p>
          Yes. Everything on this shelf is free, with no account and no
          payment step.
        </p>
      </details>
      <details className="gift__faq">
        <summary>Where does my data go?</summary>
        <p>
          Nowhere. The tools run in your browser and keep your entries on
          your own device. The tuner sends your manuscript only to the LLM
          provider you choose, with your own key.
        </p>
      </details>
      <details className="gift__faq">
        <summary>Can I use a tool offline?</summary>
        <p>
          Yes — download the tool&rsquo;s HTML file and open it in any browser,
          no connection needed.
        </p>
      </details>
    </main>
  );
}
