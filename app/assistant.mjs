/** @type {Array<[string, RegExp, string, string]>} */
const topics = [
  [
    'Contact',
    /\b(contact|email|hire|reach|location|pune|resume|cv|based(?! on)|touch|located)\b/,
    'Sameem is based in Pune, India. You can contact him at qureshisameem01@gmail.com.',
    '/#contact',
  ],
  [
    'Education',
    /\b(education|degree|college|iit|university|(?<!case )study|studied|certifications?|qualifications?)\b/,
    'Sameem studied Data Science and Applications at IIT Madras and Computer Science at DYPIEMR, Pune.',
    '/#education',
  ],
  [
    'Writing',
    /\b(articles?|writing|blog|notes?|wrote|written|write(?![- ]ahead)|posts?)\b/,
    'Read Sameem’s engineering notes on gateways, access control, code search and model costs.',
    '/articles',
  ],
  [
    'Projects',
    /\b(projects?|portfolio|demos?|simulations?|built(?! at))\b/,
    'Explore visual document search, a fault-tolerant Go queue, MLOps, speech processing and movie sentiment. Each project has a simulation.',
    '/#projects',
  ],
  [
    'Skills',
    /\b(skills?|stack|tech|languages?|python|cloud|models?|technologies|tools|typescript|fastapi|kubernetes)\b/,
    'Sameem works with Python, TypeScript, Go, FastAPI, LangGraph, MCP and Kubernetes across AWS, Azure and Google Cloud.',
    '/#skills',
  ],
  [
    'Experience',
    /\b(experience|logitech|career|intern(ship)?|job|work(s|ed)?|who|about|qbits|mcp|gateway|agents?|employer)\b/,
    'Sameem builds LLM gateways, AI agents and developer tools at Logitech. He previously worked on the QBits VS Code assistant.',
    '/#experience',
  ],
];
const aliases = {
  'yodoq-job-queue': /\b(yodoq|worker crash(es)?|leases?|queue)\b/,
  'docuvision-rag': /\b(docuvision|rag|pdfs?|colpali)\b/,
  'heart-disease-prediction-mlops': /\b(heart|mlops|gke)\b/,
  'speech-to-text-pipeline': /\b(speech|audio|transcripts?|transcription|asr)\b/,
  'sentiment-movie-reviews': /\b(movies?|sentiment|film reviews?)\b/,
};
const sourceRequest = /\b(github|repos?|repository|source code)\b/;
const projectFollowUp =
  /\b(it|that|this|its|stack|results?|metrics?|technologies|tools|more|evaluation|demo|simulation|tested|built with|benchmark)\b/;
const homeSuggestions = ['Projects', 'Skills', 'Contact'];

/**
 * @param {string} question
 * @param {Array<{slug:string, name:string, tags:string[], desc:string, evaluation:string, link:string, github?:string}>} projects
 * @param {string | undefined} lastSlug
 */
export function answerFor(question, projects, lastSlug) {
  const query = question.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  const match = topics.find(([, pattern]) => pattern.test(query));
  const topic = match?.[0];
  const resume = /\b(resume|cv)\b/.test(query);
  const general = {
    text:
      match?.[2] ??
      'I can help with Sameem’s projects, experience, skills or education. Choose a topic below.',
    slug: '',
    href: match?.[3] ?? '/#projects',
    label: topic ?? 'Explore projects',
    suggestions:
      topic === 'Projects'
        ? projects.map((p) => p.name)
        : homeSuggestions.filter((item) => item !== topic),
  };
  // Explicit navigation intent takes precedence over words like PDF, RAG or MLOps.
  if (resume) return { ...general, download: true, text: 'Download Sameem’s résumé as a PDF.' };
  if (topic === 'Writing' || topic === 'Education' || topic === 'Contact') return general;

  const named = projects.filter(
    (p) => aliases[p.slug]?.test(query) || query.includes(p.name.toLowerCase()),
  );
  if (named.length > 1) {
    return {
      text: named.map((p) => p.name + ' — ' + p.desc).join('\n\n'),
      slug: '',
      href: '/#projects',
      label: 'Compare projects',
      suggestions: named.map((p) => p.name),
    };
  }
  const source = sourceRequest.test(query);
  const follow =
    (projectFollowUp.test(query) || source) &&
    (!/\b(sameem|his|your|you|logitech|projects)\b/.test(query) ||
      /\b(it|its|this project)\b/.test(query));
  const project = named[0] ?? (follow ? projects.find((p) => p.slug === lastSlug) : undefined);

  if (project) {
    const tools =
      /\b(stack|tech|tools|technologies|built with|build (?:it|this) with|languages?)\b/.test(query);
    const assess = /\b(evaluation|evaluate|tested|measure|benchmark)\b/.test(query);
    const demo = /\b(demo|simulate|simulation|try|play)\b/.test(query);
    const result = {
      text: project.desc,
      slug: project.slug,
      href: project.link,
      label: project.name,
      suggestions: ['What stack does it use?', 'How to evaluate it?', 'Try its demo'],
    };
    if (source && project.github)
      return {
        ...result,
        href: project.github,
        label: 'GitHub repository',
        text: 'Explore the source code for ' + project.name + ' on GitHub.',
      };
    if (demo)
      return {
        ...result,
        text: 'Try the interactive simulation for ' + project.name + '.',
        href: project.link + '#demo',
        label: 'Open simulation',
        suggestions: result.suggestions.slice(0, 2),
      };
    if (tools)
      return {
        ...result,
        text: project.name + ' uses ' + project.tags.join(', ') + '.',
        suggestions: ['How does it work?', 'How to evaluate it?', 'Try its demo'],
      };
    if (assess)
      return {
        ...result,
        text: project.evaluation,
        suggestions: ['What stack does it use?', 'How does it work?', 'Try its demo'],
      };
    return result;
  }
  if (source)
    return {
      ...general,
      text: 'Browse Sameem’s repositories on GitHub.',
      href: 'https://github.com/sameemqureshi',
      label: 'GitHub',
    };
  if (/\blinkedin\b/.test(query))
    return {
      ...general,
      text: 'Connect with Sameem on LinkedIn.',
      href: 'https://www.linkedin.com/in/sameemqureshi/',
      label: 'LinkedIn',
    };
  return general;
}
