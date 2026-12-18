'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Cpu,
  GitBranch,
  ChartNoAxesCombined,
  MessageSquare,
  ShieldCheck,
} from 'lucide-react';
import { email } from '../site';

const steps = [
  [
    MessageSquare,
    'Request',
    'An app sends a prompt with a model preference and a limit on output tokens.',
  ],
  [
    ShieldCheck,
    'Gateway',
    'The gateway checks who is calling, which models they may use and whether they have quota left.',
  ],
  [
    GitBranch,
    'Routing',
    'The router filters providers by access and availability, then selects an eligible deployment.',
  ],
  [
    Cpu,
    'Inference',
    'A provider adapter translates the request and streams response tokens back in a common format.',
  ],
  [
    ChartNoAxesCombined,
    'Telemetry',
    'The gateway records latency, token counts and errors so operators can compare deployments.',
  ],
] as const;
export function RequestFlow() {
  const [index, setIndex] = useState(0);
  const [provider, setProvider] = useState('OpenAI');
  return (
    <div className="trace">
      <div className="eyebrow">Example request · 0{index + 1} / 05</div>
      <div className="stages">
        {steps.map(([Icon, label], i) => (
          <button key={label} aria-pressed={index === i} onClick={() => setIndex(i)}>
            <Icon size={19} />
            {label}
          </button>
        ))}
      </div>
      <div className="trace-line" aria-hidden="true">
        <i style={{ width: index * 25 + '%' }} />
      </div>
      <div className="choices" aria-label="Example provider" role="group">
        {['OpenAI', 'Anthropic', 'Gemini'].map((name) => (
          <button
            key={name}
            aria-pressed={name === provider}
            onClick={() => {
              setIndex(3);
              setProvider(name);
            }}
          >
            {name}
          </button>
        ))}
      </div>
      <p aria-live="polite" aria-atomic="true">
        <strong>{index === 3 ? provider : steps[index][1]}</strong> {steps[index][2]}
        <code>
          {
            [
              'POST /chat · “Summarize this report”',
              'access: allowed · quota: available',
              'route → ' + provider,
              provider === 'OpenAI'
                ? 'Responses API → text delta'
                : provider === 'Anthropic'
                  ? 'Messages API → content block delta'
                  : 'generateContent stream → candidate text',
              'log → ' + provider + ' · usage · duration',
            ][index]
          }
        </code>
      </p>
      <button className="next-step" onClick={() => setIndex((index + 1) % steps.length)}>
        {index === 4 ? 'Restart' : 'Next step →'}
      </button>
    </div>
  );
}

export function CopyEmail() {
  const [status, setStatus] = useState('');
  return (
    <button
      className="copy"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(email);
          setStatus('Copied');
        } catch {
          setStatus('Select the address to copy it manually');
        }
      }}
    >
      {status === 'Copied' ? <Check size={16} /> : <Copy size={16} />}{' '}
      <span aria-live="polite">{status || 'Copy email'}</span>
    </button>
  );
}

const figures = [5000, 20, 3];
export function Impact() {
  const block = useRef<HTMLDListElement>(null);
  const [progress, setProgress] = useState(1);
  useEffect(() => {
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    if (reduced.matches) return;
    let id = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function update(now: number) {
        const t = reduced.matches ? 1 : Math.min(1, Math.max(0, (now - start) / 850));
        setProgress(1 - (1 - t) ** 3);
        if (t < 1) id = requestAnimationFrame(update);
      }
      id = requestAnimationFrame(update);
    });
    observer.observe(block.current!);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(id);
    };
  }, []);
  return (
    <dl ref={block} className="impact">
      {['Platform users', 'Model integrations', 'Cloud providers'].map((label, i) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>
            <span className="sr-only">
              {figures[i]}
              {i < 2 ? 'plus' : ''}
            </span>
            <b aria-hidden="true">
              {Math.round(progress * figures[i]).toLocaleString('en-US')}
              {i < 2 && <span>+</span>}
            </b>
          </dd>
        </div>
      ))}
    </dl>
  );
}
