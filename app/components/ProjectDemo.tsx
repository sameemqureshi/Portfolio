'use client';

import { useRef, useState } from 'react';

function DocumentDemo() {
  const [selected, setSelected] = useState(0);
  const rows = [
    ['Which region led in Q1?', 1, 'North', '1,420', '980'],
    ['Which region led in Q2?', 2, 'South', '1,190', '1,610'],
  ];
  const [, page, region, north, south] = rows[selected];
  return (
    <>
      <h2>Find an answer in a sample report</h2>
      <div className="choices">
        {rows.map(([question], i) => (
          <button key={question} aria-pressed={i === selected} onClick={() => setSelected(i)}>
            {question}
          </button>
        ))}
      </div>
      <div className="report" key={selected}>
        <small>Sample PDF · Orders · Page {page} of 2</small>
        {['North', 'South'].map((name, i) => (
          <div key={name} data-cited={region === name}>
            <span>{name}</span>
            <meter
              aria-label={name + ' orders'}
              max={2000}
              value={Number(String(i ? south : north).replace(',', ''))}
            />
            {i ? south : north}
          </div>
        ))}
      </div>
      <p aria-live="polite">
        {region} led with {selected ? south : north} orders. The highlighted row on page {page} is the
        source.
      </p>
      <small>Two preset questions illustrate page retrieval. No document is uploaded.</small>
    </>
  );
}
const sweep = [
  [0.1, 0],
  [1, 0.5],
  [5, 3],
  [10, 11],
  [20, 22.5],
  [30, 38.5],
  [50, 90.5],
];
function QueueDemo() {
  const advance = useRef<HTMLButtonElement>(null);
  const [index, setIndex] = useState(6);
  const [step, setStep] = useState(0);
  const [crash, setCrash] = useState(false);
  const [failure, duplicates] = sweep[index];
  const events = [
    'Worker A leases job 42.',
    crash
      ? 'Worker A crashes before it can finish job 42.'
      : 'Worker A finishes, but its acknowledgement is lost.',
    'The lease expires. Worker B receives job 42 again.',
    crash
      ? 'Worker B finishes the recovered job. One completion, two attempts.'
      : 'Worker B confirms completion. One job ran twice.',
  ];
  return (
    <>
      <h2>What happens when a worker fails?</h2>
      <div className="queue-steps">
        {['Leased', crash ? 'Crashed' : 'ACK lost', 'Retried', 'Complete'].map((s, i) => (
          <span key={s} data-on={i <= step}>
            {s}
          </span>
        ))}
      </div>
      <p aria-live="polite">{events[step]}</p>
      <div className="choices">
        {step === 0 && (
          <button
            onClick={() => {
              advance.current?.focus();
              setCrash(true);
              setStep(1);
            }}
          >
            Crash worker A
          </button>
        )}
        <button
          ref={advance}
          className="demo-button"
          onClick={() => {
            if (step === 0 || step === 3) setCrash(false);
            setStep((step + 1) % 4);
          }}
        >
          {['Drop acknowledgement', 'Expire lease', 'Confirm retry', 'Reset job'][step]}
        </button>
      </div>
      <hr />
      <label>
        Published stress test · {failure}% failure rate
        <input
          aria-valuetext={failure + '%'}
          type="range"
          min="0"
          max={sweep.length - 1}
          value={index}
          onChange={(e) => setIndex(Number(e.target.value))}
        />
      </label>
      <div className="readings" aria-live="polite">
        <b>0 / 200 lost</b>
        <b>{duplicates}% duplication</b>
      </div>
      <p>
        Each run injected crashes and dropped acknowledgements across 200 jobs. Retries preserved
        delivery, but a worker could repeat a completed side effect. Use an idempotency key when that
        matters.
      </p>
      <a href="https://github.com/sameemqureshi/YODOQ#readme">See the Level 3 results ↗</a>
    </>
  );
}
function DeploymentDemo() {
  const [load, setLoad] = useState(120);
  const [stage, setStage] = useState(0);
  const stages = ['Build', 'Test', 'Deploy', 'Monitor'];
  const pods = Math.ceil(load / 80);
  return (
    <>
      <h2>Scale a model endpoint</h2>
      <div className="queue-steps">
        {stages.map((s, i) => (
          <span key={s} data-on={i <= stage}>
            {s}
          </span>
        ))}
      </div>
      <p aria-live="polite">
        {
          [
            'Package the model and API in a container.',
            'Run a sample prediction and check its schema.',
            'Roll out healthy replicas before retiring old ones.',
            'Watch traffic, errors and latency during the rollout.',
          ][stage]
        }
      </p>
      <button className="demo-button" onClick={() => setStage((stage + 1) % 4)}>
        {stage === 3 ? 'Restart rollout' : 'Next · ' + stages[stage + 1]}
      </button>
      <hr />
      <label>
        Traffic · {load} requests/second
        <input
          type="range"
          min={20}
          max={640}
          step={20}
          value={load}
          onChange={(e) => setLoad(Number(e.target.value))}
        />
      </label>
      <div className="replicas" aria-hidden="true">
        {Array.from({ length: 8 }, (_, i) => (
          <i key={i} data-on={i < pods} />
        ))}
      </div>
      <p aria-live="polite">
        {pods} target {pods === 1 ? 'replica' : 'replicas'} at an illustrative capacity of 80 requests
        per second each.
      </p>
      <small>Synthetic traffic only. This demonstration does not perform medical inference.</small>
    </>
  );
}
function SpeechDemo() {
  const [stage, setStage] = useState(0);
  const labels = ['Raw signal', 'Trim silence', 'Normalize', 'Segment'];
  return (
    <>
      <h2>Prepare a speech dataset</h2>
      <div className="choices">
        {labels.map((s, i) => (
          <button key={s} aria-pressed={stage === i} onClick={() => setStage(i)}>
            {s}
          </button>
        ))}
      </div>
      <div className="wave" aria-hidden="true">
        {Array.from({ length: 80 }, (_, i) => {
          const quiet = i < 9 || i > 70;
          const amplitude = quiet ? 4 : Math.abs(Math.sin(i * 0.48) * Math.cos(i * 0.13)) * 60 + 5;
          return (
            <i
              key={i}
              style={{
                height: amplitude * (stage >= 2 ? 1.5 : 1) + '%',
                opacity: quiet && stage > 0 ? 0 : 1,
                background: stage === 3 && i >= 40 ? '#b7a6ff' : 'currentColor',
              }}
            />
          );
        })}
      </div>
      <p aria-live="polite">
        {
          [
            'A synthetic waveform includes quiet space at both ends.',
            'Discard the quiet edges while preserving pauses inside the clip.',
            'Bring the loudest peak close to the target level.',
            'Split at a low-energy boundary and keep timestamps for each segment.',
          ][stage]
        }
      </p>
    </>
  );
}
const good = new Set(
  'great brilliant good funny loved love beautiful moving engaging excellent clever amazing fantastic wonderful entertaining enjoyed best'.split(
    ' ',
  ),
);
const bad = new Set(
  'boring dull bad awful terrible slow hated hate worst weak confusing predictable poor disappointing'.split(
    ' ',
  ),
);
function SentimentDemo() {
  const [review, setReview] = useState('Great acting but a predictable ending.');
  const tokens = review.toLowerCase().match(/[a-z']+/g) ?? [];
  const matches = tokens.flatMap((word, i) => {
    const score = good.has(word) ? 1 : bad.has(word) ? -1 : 0;
    const invert = ['not', 'never', "wasn't"].includes(tokens[i - 1]);
    return score
      ? [{ key: i, text: invert ? tokens[i - 1] + ' ' + word : word, score: invert ? -score : score }]
      : [];
  });
  const sum = matches.reduce((n, t) => n + t.score, 0);
  return (
    <>
      <h2>Try a movie review</h2>
      <label>
        Review
        <textarea rows={2} maxLength={300} value={review} onChange={(e) => setReview(e.target.value)} />
      </label>
      <div aria-live="polite">
        <div className="choices">
          {matches.map((m) => (
            <span key={m.key} data-negative={m.score < 0}>
              {m.text} {m.score > 0 ? '+1' : '−1'}
            </span>
          ))}
        </div>
        <p>
          {!matches.length
            ? 'No recognized sentiment words'
            : sum > 0
              ? 'Positive'
              : sum < 0
                ? 'Negative'
                : 'Mixed'}{' '}
          · Score {sum}
        </p>
      </div>
      <small>
        This local example adds word scores and handles simple negation. The project uses TF-IDF and a
        trained classifier.
      </small>
    </>
  );
}
const demos: Record<string, React.ComponentType> = {
  'docuvision-rag': DocumentDemo,
  'yodoq-job-queue': QueueDemo,
  'heart-disease-prediction-mlops': DeploymentDemo,
  'speech-to-text-pipeline': SpeechDemo,
  'sentiment-movie-reviews': SentimentDemo,
};
export default function ProjectDemo({ slug }: { slug: string }) {
  const Demo = demos[slug];
  return Demo ? (
    <section className="lab" id="demo" tabIndex={-1}>
      <div className="eyebrow">Interactive simulation</div>
      <Demo />
    </section>
  ) : null;
}
