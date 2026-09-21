export interface JournalPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  author: string;
  category: string;
  heroImage?: string;
  draft?: boolean;
  content: string;
}

type Frontmatter = Omit<JournalPost, 'slug' | 'content' | 'draft'> & { draft?: string };

const markdownFiles = import.meta.glob('../content/journal/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

function removeQuotes(value: string) {
  return value.replace(/^['"]|['"]$/g, '').trim();
}

function parseMarkdown(filePath: string, raw: string): JournalPost | null {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return null;

  const values = Object.fromEntries(
    match[1]
      .split(/\r?\n/)
      .map((line) => line.match(/^([\w]+):\s*(.*)$/))
      .filter((entry): entry is RegExpMatchArray => entry !== null)
      .map(([, key, value]) => [key, removeQuotes(value)])
  ) as Partial<Frontmatter>;

  if (!values.title || !values.excerpt || !values.publishedAt || !values.author || !values.category) return null;

  return {
    ...values,
    draft: values.draft === 'true',
    slug: filePath.split('/').pop()?.replace(/\.md$/, '') ?? '',
    content: match[2].trim(),
  } as JournalPost;
}

export const journalPosts = Object.entries(markdownFiles)
  .map(([path, content]) => parseMarkdown(path, content))
  .filter((post): post is JournalPost => post !== null)
  .filter((post) => !post.draft)
  .sort((first, second) => Date.parse(second.publishedAt) - Date.parse(first.publishedAt));

export function getJournalPost(slug: string) {
  return journalPosts.find((post) => post.slug === slug);
}

export function formatJournalDate(date: string) {
  return new Intl.DateTimeFormat('en-NG', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date(`${date}T12:00:00`));
}
