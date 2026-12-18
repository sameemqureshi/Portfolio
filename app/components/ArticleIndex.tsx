'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';

interface Summary {
  title: string;
  slug: string;
  description: string;
  topic: string;
  date: string;
  minutes: number;
}

export default function ArticleIndex({ notes }: { notes: Summary[] }) {
  const [query, setQuery] = useState('');
  const [topic, setTopic] = useState('All');
  const terms = query.toLowerCase().trim().split(/\s+/);
  const filtered = notes.filter((note) => {
    const haystack = [note.topic, note.title, note.description, note.slug].join(' ').toLowerCase();
    return (topic === 'All' || topic === note.topic) && terms.every((word) => haystack.includes(word));
  });
  return (
    <>
      <div className="reading-search">
        <Search size={18} aria-hidden="true" />
        <input
          aria-label="Search articles"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by title, topic or keyword"
        />
        {query && (
          <button aria-label="Clear search" onClick={() => setQuery('')}>
            <X size={18} />
          </button>
        )}
      </div>
      <div role="group" aria-label="Filter articles by topic" className="choices">
        {['All', ...new Set(notes.map((n) => n.topic))].map((t) => (
          <button key={t} aria-pressed={t === topic} onClick={() => setTopic(t)}>
            {t}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {filtered.length} articles found
      </p>
      {filtered.map((article) => (
        <Link key={article.slug} href={'/articles/' + article.slug} className="reading-item">
          <div>
            <span>{article.topic}</span> · {article.minutes} min read ·{' '}
            <time dateTime={article.date}>{article.date}</time>
          </div>
          <h2>
            {article.title}
            <ArrowUpRight size={21} />
          </h2>
          <p>{article.description}</p>
        </Link>
      ))}
      {!filtered.length && (
        <div className="py-12">
          <h2 className="text-2xl mb-5">No articles match this search.</h2>
          <button
            className="demo-button"
            onClick={() => {
              setTopic('All');
              setQuery('');
            }}
          >
            Show all articles
          </button>
        </div>
      )}
    </>
  );
}
