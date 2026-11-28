import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLang } from '../context/LanguageContext';
import { copy } from '../data/copy';
import Breadcrumb from '../components/Breadcrumb';
import { GIFT_TOOLS, GIFT_CATEGORIES, giftToolUrl, giftManualUrl, giftRoadmapUrl } from '../data/gifts';
import './Gifts.css';

/**
 * The Library of Productivity Tools — a subpage of A Little Gift
 * (English only). Search + category filters over the 45 tools, a Featured
 * row (Canvas and Surveyor), and a card per tool with Open / Download HTML /
 * Manual (PDF) / Roadmap (PDF) actions.
 */
function ToolCard({ tool, featured }) {
  return (
    <article className={`gift__card${featured ? ' gift__card--featured' : ''}`}>
      <span className="gift__tag">{tool.category}</span>
      <h3>{tool.title}</h3>
      <p>{tool.description}</p>
      <p className="gift__who">For: {tool.forWhom}</p>
      <div className="gift__actions">
        <Link className="btn btn-primary" to={`/en/gifts/library/${tool.slug}`}>
          Open
        </Link>
        <a className="btn btn-outline" href={giftToolUrl(tool)} download={tool.file}>
          Download HTML
        </a>
        {tool.hasManual && (
          <a className="gift__mini" href={giftManualUrl(tool)} download>
            Manual (PDF)
          </a>
        )}
        {tool.hasRoadmap && (
          <a className="gift__mini" href={giftRoadmapUrl(tool)} download>
            Roadmap (PDF)
          </a>
        )}
      </div>
    </article>
  );
}

export default function GiftsLibrary() {
  const { lang } = useLang();
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();
  const visible = GIFT_TOOLS.filter(
    (tool) =>
      (category === 'All' || tool.category === category) &&
      (!q ||
        `${tool.title} ${tool.description} ${tool.forWhom}`
          .toLowerCase()
          .includes(q))
  );
  const featured = GIFT_TOOLS.filter(
    (tool) => tool.slug === 'canvas' || tool.slug === 'surveyor'
  );

  return (
    <main id="main-content">
      <div className="gift">
        <Breadcrumb
          crumbs={[
            { label: copy[lang].breadcrumb.home, to: `/${lang}` },
            { label: 'A Little Gift', to: '/en/gifts' },
            { label: 'The Library' },
          ]}
        />

        <header className="gift__intro">
          <p className="gift__eyebrow">A Little Gift · Subpage</p>
          <h1 className="gift__h1">The Library of Productivity Tools</h1>
          <p className="gift__lede">
            Forty-five tools, each one free. Open it here, or download it —
            the HTML file to run, and its instruction manual as a PDF.
          </p>
        </header>
      </div>

      <div className="gift__filterbar">
        <div className="gift__filterbar-inner">
          <input
            className="gift__search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search tools — try ‘listing’, ‘clinic’, ‘garden’…"
            aria-label="Search tools"
          />
          {GIFT_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className="gift__pill"
              aria-pressed={category === cat}
              onClick={() => setCategory(cat)}
            >
              {cat === 'All' ? 'All' : cat === 'Practice' ? 'Your Practice' : cat}
            </button>
          ))}
          <span className="gift__count">
            {visible.length} of {GIFT_TOOLS.length} tools
          </span>
        </div>
      </div>

      <div className="gift">
        <h2 className="gift__h2">Featured</h2>
        <p className="gift__sub">Where the collection began — the canvas that started it.</p>
        <div className="gift__featured">
          {featured.map((tool) => (
            <ToolCard key={tool.slug} tool={tool} featured />
          ))}
        </div>

        <h2 className="gift__h2">The library</h2>
        <p className="gift__sub">
          Every application downloads as HTML, with its PDF manual.
        </p>
        {visible.length === 0 ? (
          <div className="gift__empty">
            No tools match that search. Try a different word, or clear the filter.
          </div>
        ) : (
          <div className="gift__grid">
            {visible.map((tool) => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        )}

        <p className="gift__note">
          <Link to="/en/gifts">← Back to A Little Gift</Link>
        </p>
      </div>
    </main>
  );
}
