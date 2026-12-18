import Link from 'next/link';
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  MapPin,
  BrainCircuit,
  Server,
  Cloud,
  Workflow,
  Code2,
  Terminal,
  GraduationCap,
  Award,
} from 'lucide-react';
import { articles, certifications, education, experience, skills, socialLinks } from './data';
import { email, site } from './site';
import Navbar from './components/Navbar';
import { Impact, CopyEmail } from './components/Interactions';
import Signal from './components/Signal';
import ProjectsSection from './components/ProjectsSection';

const areas = [
  [BrainCircuit, 'Generative AI', skills.genai],
  [Server, 'Backend', skills.backend.filter((t) => !['React', 'Tree-sitter'].includes(t))],
  [Cloud, 'Cloud', skills.cloud],
  [Workflow, 'MLOps', skills.mlops],
  [
    Terminal,
    'Developer tools',
    ['VS Code extensions', 'Tree-sitter', 'LanceDB', 'React', 'GitHub Actions'],
  ],
  [Code2, 'Languages', skills.languages],
] as const;

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="wrap">
        <header id="about" className="intro">
          <div className="bio">
            <p className="eyebrow">
              <i /> AI/ML Engineer at Logitech
            </p>
            <h1>
              Sameem
              <br />
              Qureshi<span>.</span>
            </h1>
            <p className="summary">
              I build AI gateways and code search tools at Logitech. I like making complex systems easier
              for developers to use, debug and trust.
            </p>
            <div className="actions">
              <a className="primary" href="#projects">
                View projects <ArrowDown size={17} />
              </a>
              <a
                href={new URL(site).pathname.replace(/\/$/, '') + '/Sameem-Qureshi-Resume.pdf'}
                download
              >
                <Download size={17} /> Résumé
              </a>
            </div>
            <div className="socials">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a key={label} aria-label={label} href={href} title={label}>
                  <Icon size={19} />
                </a>
              ))}
              <span>
                <MapPin size={14} /> Pune, India
              </span>
            </div>
          </div>
          <Signal />
        </header>
        <Impact />
        <ProjectsSection />
        <section id="experience" className="block-section">
          <h2>Experience</h2>
          {experience.map((job) => (
            <article key={job.role} className="job">
              <div>
                <h3>{job.company}</h3>
                <p>{job.period}</p>
              </div>
              <div>
                <h3>{job.role}</h3>
                <p>{job.overview}</p>
                <ul className="tags">
                  {job.focus.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <details>
                  <summary>
                    Engineering contributions<span className="sr-only"> as {job.role}</span>
                  </summary>
                  {job.highlights.map(({ title, text }) => (
                    <p key={title}>
                      <strong>{title}</strong> {text}
                    </p>
                  ))}
                  <p className="stack">{job.stack.join(' · ')}</p>
                </details>
              </div>
            </article>
          ))}
        </section>
        <section id="skills" className="block-section">
          <h2>Technical skills</h2>
          <div className="tool-grid">
            {areas.map(([Icon, name, tools]) => (
              <article key={name}>
                <h3>
                  <Icon size={22} />
                  {name}
                </h3>
                <ul className="tags">
                  {tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <div id="education">
            <h2>Education</h2>
            <div className="schools">
              {education.slice(0, 2).map((e) => (
                <article key={e.degree}>
                  <h3>
                    <GraduationCap size={24} />
                    {e.institute}
                  </h3>
                  <p>{e.degree}</p>
                  <small>
                    {e.period} · {e.note}
                  </small>
                </article>
              ))}
            </div>
            <details>
              <summary>Certifications &amp; earlier education</summary>
              <div className="credentials">
                {certifications.map((c) => (
                  <div key={c}>
                    <Award size={18} />
                    {c}
                  </div>
                ))}
              </div>
              {education.slice(2).map((e) => (
                <p key={e.degree}>
                  {e.institute} · {e.degree} · {e.period} · {e.note}
                </p>
              ))}
            </details>
          </div>
        </section>
        <section id="articles" className="block-section">
          <div className="section-heading">
            <h2>Writing</h2>
            <Link href="/articles">
              All articles <ArrowUpRight size={17} />
            </Link>
          </div>
          {articles.slice(0, 3).map((a) => (
            <Link className="note" key={a.slug} href={'/articles/' + a.slug}>
              <span className="note-topic">{a.topic}</span>
              <h3>{a.title}</h3>
              <ArrowUpRight />
            </Link>
          ))}
        </section>
        <footer id="contact">
          <p className="eyebrow">Contact</p>
          <h2>Let’s talk.</h2>
          <a href={'mailto:' + email}>
            {email} <ArrowUpRight />
          </a>
          <CopyEmail />
          <p>© {new Date().getFullYear()} Sameem Qureshi</p>
        </footer>
      </main>
    </>
  );
}
