import { metadataFor } from '../../site';
import React from 'react';
import { notFound } from 'next/navigation';
import { projects } from '../../data';
import ProjectContent from './ProjectContent';
import { Metadata } from 'next';

// Generate static params for all project slugs
export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

// Generate metadata for each project page
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return metadataFor('/projects/' + slug + '/', project.title + ' | Sameem Qureshi', project.desc);
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return notFound();
  }

  return <ProjectContent project={project} />;
}
