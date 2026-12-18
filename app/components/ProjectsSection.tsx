import Link from 'next/link';
import { ArrowUpRight, Github, PlayCircle } from 'lucide-react';
import { projects } from '../data';
import ProjectPreview from './ProjectPreview';

export default function ProjectsSection() {
  return (
    <section id="projects" className="block-section">
      <div className="section-heading">
        <h2>Selected projects</h2>
        <a href="https://github.com/sameemqureshi">
          <Github size={17} /> GitHub <ArrowUpRight size={16} />
        </a>
      </div>
      <div className="work-grid">
        {projects.map((p, i) => (
          <article key={p.slug} className={'case-card ' + (i < 2 ? 'feature' : 'compact')}>
            <Link href={p.link} className="work" aria-label={p.name + ' case study'}>
              <ProjectPreview slug={p.slug} />
              <div className="work-copy">
                <h3>
                  {p.name}
                  <ArrowUpRight size={20} />
                </h3>
                <p>{p.summary}</p>
                <strong>{p.result}</strong>
              </div>
            </Link>
            <div className="project-actions">
              <Link href={p.link + '/#demo'} aria-label={'Try demo for ' + p.name}>
                <PlayCircle size={16} />
                Try demo
              </Link>
              <a href={p.github} aria-label={p.name + ' source on GitHub'}>
                <Github size={15} />
                Source
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
