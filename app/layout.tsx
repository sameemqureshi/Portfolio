import { projects } from './data';
import ChatWidget from './components/ChatWidget';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import './globals.css';
import { site, metadataFor } from './site';

export const viewport = { themeColor: '#070a0e' };
export const metadata = metadataFor(
  '/',
  'Sameem Qureshi | AI/ML Engineer at Logitech',
  'AI infrastructure, retrieval systems and developer tools. Explore Sameem Qureshi’s projects, engineering notes and experience at Logitech.',
);

const profile = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Sameem Qureshi',
  jobTitle: 'AI/ML/GenAI Engineer',
  worksFor: { '@type': 'Organization', name: 'Logitech' },
  url: site + '/',
  sameAs: ['https://github.com/sameemqureshi', 'https://www.linkedin.com/in/sameemqureshi/'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={GeistSans.variable + ' ' + GeistMono.variable}>
      <body className="font-sans antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profile) }}
        />
        {children}
        <ChatWidget
          projects={projects.map(({ slug, name, link, tags, desc, evaluation, github }) => ({
            slug,
            name,
            link,
            tags,
            desc,
            evaluation,
            github,
          }))}
        />
      </body>
    </html>
  );
}
