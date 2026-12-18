import Navbar from '../../components/Navbar';
import ProjectDemo from '../../components/ProjectDemo';
import Pipeline from '../../components/Pipeline';

import React from 'react';
import Link from 'next/link';

import { ArrowLeft, Github, ArrowRight, CheckCircle2, AlertTriangle, ShieldCheck } from 'lucide-react';
import { projects } from '../../data';

interface ProjectContentProps {
  project: (typeof projects)[number];
}

export default function ProjectContent({ project }: ProjectContentProps) {
  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <div className="min-h-screen text-neutral-100 selection:bg-cyan-500/30 font-sans relative">
      <Navbar />
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-cyan-950/20 blur-[140px] rounded-full" />
      </div>

      <main
        id="main-content"
        tabIndex={-1}
        className="relative z-10 max-w-4xl mx-auto px-6 py-8 md:py-12"
      >
        {/* Back Link */}
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-neutral-400 hover:text-cyan-400 transition-colors mb-8 group"
        >
          <ArrowLeft className="w-3.5 h-3.5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to projects</span>
        </Link>
        {/* Title Card Hero */}
        <header className="mb-8">
          <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-tight">
            {project.title}
          </h1>

          <p className="text-xl md:text-2xl text-neutral-300 font-light leading-relaxed max-w-3xl">
            {project.desc}
          </p>

          {/* Action Links */}
          <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-neutral-900">
            <a className="demo-button" href="#demo">
              Try demo ↓
            </a>
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white text-neutral-950 font-medium text-sm hover:bg-neutral-200 transition-all"
              >
                <Github className="w-4 h-4" />
                <span>Source code</span>
              </a>
            )}
          </div>
        </header>
        <div className="mb-8 rounded-2xl overflow-hidden">
          <Pipeline project={project} />
        </div>
        <ProjectDemo slug={project.slug} />{' '}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 rounded-full text-xs font-mono bg-neutral-900 border border-neutral-800 text-neutral-300"
            >
              {tag}
            </span>
          ))}
        </div>
        <aside className="mb-12 text-neutral-300">
          <h2 className="text-xl text-white font-semibold mb-2">How to evaluate it</h2>
          {project.evaluation}
        </aside>
        {project.content && (
          <div className="space-y-16 text-neutral-300">
            {/* System Overview */}
            <section className="space-y-4">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 block">
                01 / ARCHITECTURE OVERVIEW
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">How it works</h2>
              <p className="text-lg font-light leading-relaxed text-neutral-300">
                {project.content.overview}
              </p>
            </section>

            {/* Key Features Breakdown */}
            <section className="space-y-6">
              <span className="font-mono text-xs uppercase tracking-widest text-cyan-400 block">
                02 / TECHNICAL HIGHLIGHTS
              </span>
              <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
                Implementation details
              </h2>
              <div className="grid gap-4">
                {project.content.features.map((feature, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-neutral-800/80 bg-neutral-950/60 flex items-start gap-4"
                  >
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <p className="text-sm md:text-base font-light text-neutral-200 leading-relaxed">
                      {feature}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Engineering Challenges & Solutions */}
            <section className="grid md:grid-cols-2 gap-6 pt-4">
              <div className="p-6 md:p-8 rounded-2xl border border-neutral-800/80 bg-neutral-950/60 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4 text-amber-400 font-mono text-xs uppercase tracking-wider">
                    <AlertTriangle className="w-4 h-4" />
                    <span>Challenge</span>
                  </div>
                  <p className="text-sm md:text-base font-light leading-relaxed text-neutral-300">
                    {project.content.challenges}
                  </p>
                </div>
              </div>

              <div className="p-6 md:p-8 rounded-2xl border border-neutral-800/80 bg-neutral-950/60 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-4 text-emerald-400 font-mono text-xs uppercase tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Approach</span>
                  </div>
                  <p className="text-sm md:text-base font-light leading-relaxed text-neutral-300">
                    {project.content.solutions}
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}
        <div className="mt-24 pt-12 border-t border-neutral-900">
          <span className="font-mono text-xs text-neutral-400 uppercase tracking-widest block mb-4">
            Next project
          </span>
          <Link
            href={nextProject.link}
            className="group flex flex-col md:flex-row md:items-center justify-between p-5 sm:p-8 rounded-3xl border border-neutral-800 hover:border-neutral-700 bg-neutral-950/40 hover:bg-neutral-900/40 transition-all"
          >
            <div>
              <h3 className="text-xl md:text-3xl font-bold text-white group-hover:text-cyan-400 transition-colors tracking-tight">
                {nextProject.title}
              </h3>
              <p className="text-sm text-neutral-400 mt-2 font-light">{nextProject.desc}</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-2 text-sm font-mono text-neutral-400 group-hover:text-cyan-400 shrink-0">
              <span>Read case study</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </main>
    </div>
  );
}
