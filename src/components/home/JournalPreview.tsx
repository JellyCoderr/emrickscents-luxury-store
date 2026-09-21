import { Link } from 'react-router-dom';
import { JournalCard } from '../journal/JournalCard';
import { journalPosts } from '../../data/journal';

export function JournalPreview() {
  const latestPosts = journalPosts.slice(0, 3);
  if (!latestPosts.length) return null;

  return (
    <section className="journal-preview-section">
      <div className="container-content">
        <div className="journal-preview-heading">
          <div>
            <p className="text-label">FROM THE JOURNAL</p>
            <h2>Stories worth <em>wearing.</em></h2>
          </div>
          <Link to="/journal" className="journal-read-link">View all stories</Link>
        </div>
        <div className="home-journal-grid">
          {latestPosts.map((post) => <JournalCard key={post.slug} post={post} />)}
        </div>
      </div>
    </section>
  );
}
