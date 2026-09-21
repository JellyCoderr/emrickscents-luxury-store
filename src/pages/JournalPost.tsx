import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft } from 'react-icons/fi';
import { Footer } from '../components/layout/Footer';
import { MarkdownArticle } from '../components/journal/MarkdownArticle';
import { SEO } from '../components/seo/SEO';
import { formatJournalDate, getJournalPost } from '../data/journal';
import NotFound from './NotFound';

export default function JournalPost() {
  const { slug = '' } = useParams();
  const post = getJournalPost(slug);
  if (!post) return <NotFound />;

  return (
    <>
      <SEO title={post.title} description={post.excerpt} path={`/journal/${post.slug}`} image={post.heroImage} type="article" jsonLd={{ '@context': 'https://schema.org', '@type': 'BlogPosting', headline: post.title, description: post.excerpt, datePublished: post.publishedAt, author: { '@type': 'Organization', name: post.author }, image: post.heroImage }} />
      <main>
        <header className="journal-article-header">
          <Link className="journal-back-link" to="/journal"><FiArrowLeft /> All stories</Link>
          <p className="text-label">{post.category}</p>
          <h1>{post.title}</h1>
          <p className="journal-article-meta">By {post.author} · {formatJournalDate(post.publishedAt)}</p>
        </header>
        {post.heroImage && <img className="journal-hero-image" src={post.heroImage} alt="" />}
        <article className="journal-article"><MarkdownArticle content={post.content} /></article>
      </main>
      <Footer variant="full" />
    </>
  );
}
