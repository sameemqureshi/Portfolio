import type { Metadata } from 'next';

export const site = process.env.NEXT_PUBLIC_SITE!;
export const email = 'qureshisameem01@gmail.com';

export function metadataFor(
  path: string,
  title: string,
  description: string,
  article = false,
): Metadata {
  const url = site + path;
  const images = [
    {
      url: site + '/share.png',
      width: 1200,
      height: 630,
      alt: 'Sameem Qureshi · AI infrastructure and developer tools',
    },
  ];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      siteName: 'Sameem Qureshi',
      title,
      description,
      url,
      images,
      type: article ? 'article' : 'website',
    },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
