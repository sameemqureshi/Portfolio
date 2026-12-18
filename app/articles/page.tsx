import { metadataFor } from '../site';
import { articles } from '../data';
import Navbar from '../components/Navbar';
import ArticleIndex from '../components/ArticleIndex';

export const metadata = metadataFor(
  '/articles/',
  'Engineering notes | Sameem Qureshi',
  'Notes on machine learning, retrieval and developer tools.',
);

export default function ArticlesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="max-w-4xl mx-auto px-6 pt-14 md:pt-20 pb-24">
        <header className="mb-9">
          <p className="eyebrow mb-4">Writing</p>
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight mb-4">Engineering notes</h1>
          <p className="text-lg text-slate-300 max-w-xl">
            How I think about AI infrastructure, information retrieval and the tools developers use every
            day.
          </p>
        </header>
        <ArticleIndex
          notes={articles.map(({ title, slug, date, description, topic, minutes }) => ({
            title,
            slug,
            date,
            description,
            topic,
            minutes,
          }))}
        />
      </main>
    </>
  );
}
