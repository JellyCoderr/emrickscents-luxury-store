import { useSearchParams } from 'react-router-dom';
import { Footer } from '../components/layout/Footer';
import { JournalCard } from '../components/journal/JournalCard';
import { SEO } from '../components/seo/SEO';
import { journalPosts } from '../data/journal';

export default function Journal() {
  const postsPerPage = 7;
  const [searchParams, setSearchParams] = useSearchParams();
  const totalPages = Math.max(1, Math.ceil(journalPosts.length / postsPerPage));
  const requestedPage = Number(searchParams.get('page')) || 1;
  const currentPage = Math.min(Math.max(requestedPage, 1), totalPages);
  const posts = journalPosts.slice((currentPage - 1) * postsPerPage, currentPage * postsPerPage);

  const changePage = (page: number) => {
    setSearchParams(page === 1 ? {} : { page: String(page) });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <SEO title="Journal" description="Fragrance notes, considered recommendations, and scent rituals from Emrickscents." path="/journal" />
      <header className="journal-header">
        <p className="text-label">EMRICKSCENTS JOURNAL</p>
        <h1>Stories of <em>scent.</em></h1>
        <p>Thoughtful guides, new discoveries, and inspiration for every fragrance wardrobe.</p>
      </header>
      <main className="container-content journal-grid">
        {posts.map((post) => <JournalCard key={post.slug} post={post} />)}
      </main>
      {totalPages > 1 && (
        <nav className="journal-pagination" aria-label="Journal pages">
          <button disabled={currentPage === 1} onClick={() => changePage(currentPage - 1)}>Previous</button>
          {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
            <button key={page} className={page === currentPage ? 'active' : ''} onClick={() => changePage(page)} aria-current={page === currentPage ? 'page' : undefined}>{page}</button>
          ))}
          <button disabled={currentPage === totalPages} onClick={() => changePage(currentPage + 1)}>Next</button>
        </nav>
      )}
      <Footer variant="full" />
    </>
  );
}
