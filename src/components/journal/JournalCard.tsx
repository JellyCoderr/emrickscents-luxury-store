import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import type { JournalPost } from '../../data/journal';
import { formatJournalDate } from '../../data/journal';

export function JournalCard({ post }: { post: JournalPost }) {
  return (
    <article className="journal-card">
      <Link to={`/journal/${post.slug}`} aria-label={`Read ${post.title}`}>
        <div className="journal-card-image">
          {post.heroImage && <img src={post.heroImage} alt="" />}
        </div>
      </Link>
      <div className="journal-card-copy">
        <p className="text-label">{post.category} · {formatJournalDate(post.publishedAt)}</p>
        <h2><Link to={`/journal/${post.slug}`}>{post.title}</Link></h2>
        <p>{post.excerpt}</p>
        <Link className="journal-read-link" to={`/journal/${post.slug}`}>Read the story <FiArrowUpRight aria-hidden="true" /></Link>
      </div>
    </article>
  );
}
