import { Link, useParams } from 'react-router-dom';
import { GIFT_TOOLS, giftToolUrl, giftManualUrl, giftRoadmapUrl } from '../data/gifts';
import NotFound from './NotFound';
import './Gifts.css';

/**
 * One tool, opened live — a subpage of A Little Gift (English only).
 * Follows the FunTastic Simulations layout: a caption panel on the left
 * (one quarter of the width) and the live tool filling the remaining three
 * quarters, one full viewport tall. The iframe carries no sandbox, so every
 * feature of the tool works exactly as in the standalone file.
 */
export default function GiftViewer() {
  const { slug } = useParams();
  const index = GIFT_TOOLS.findIndex((tool) => tool.slug === slug);
  const tool = GIFT_TOOLS[index];

  if (!tool) {
    return <NotFound />;
  }

  const src = giftToolUrl(tool);

  return (
    <main id="main-content">
      <section className="giftview__row" aria-label={tool.title}>
        <aside className="giftview__panel">
          <p className="giftview__num">
            {String(index + 1).padStart(2, '0')} / {GIFT_TOOLS.length}
          </p>
          <h2 className="giftview__title">{tool.title}</h2>
          <h3 className="giftview__concepts">{tool.category}</h3>
          <p className="giftview__desc">{tool.description}</p>
          <p className="giftview__desc">For: {tool.forWhom}</p>
          <div className="giftview__actions">
            <a
              className="btn btn-primary"
              href={src}
              target="_blank"
              rel="noopener noreferrer"
            >
              View full screen ↗
            </a>
            <a className="btn" href={src} download={tool.file}>
              Download HTML
            </a>
            {tool.hasManual && (
              <a className="btn" href={giftManualUrl(tool)} download>
                Manual (PDF)
              </a>
            )}
            {tool.hasRoadmap && (
              <a className="btn" href={giftRoadmapUrl(tool)} download>
                Roadmap (PDF)
              </a>
            )}
            <Link className="btn btn-outline" to="/en/gifts/library">
              ← Back to the library
            </Link>
          </div>
        </aside>
        <div className="giftview__stage">
          <iframe src={src} title={tool.title} loading="lazy" allowFullScreen />
        </div>
      </section>
    </main>
  );
}
