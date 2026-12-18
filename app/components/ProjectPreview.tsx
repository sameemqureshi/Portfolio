import { FileSearch, Check, CornerDownRight, Server } from 'lucide-react';

function DocumentPreview() {
  return (
    <div className="paper-scene">
      <div className="paper">
        <div className="paper-title">Regional orders</div>
        <div className="paper-bars">
          {[38, 54, 41, 64, 50, 94, 78, 89].map((height, i) => (
            <i key={i} style={{ height: height + '%' }} />
          ))}
        </div>
        <div>
          North <span>1,190</span>
        </div>
        <div className="matched">
          South <span>1,610</span>
        </div>
        <div className="scan-beam" />
      </div>
      <div className="source-bubble">
        <FileSearch size={18} /> Page 2 <span>·</span> Q2
      </div>
    </div>
  );
}

function QueuePreview() {
  return (
    <div className="queue-scene">
      <div className="job-source">
        <span>JOB QUEUE</span>
        {[42, 43, 44].map((n) => (
          <div key={n}>
            <i />
            Job #{n}
          </div>
        ))}
      </div>
      <svg viewBox="0 0 110 92" preserveAspectRatio="none" fill="none">
        <path d="M0 14H110 M0 14H38Q50 14 50 26V66Q50 78 62 78H110" stroke="currentColor" opacity=".4" />
        <path
          className="retry-route"
          d="M0 14H38Q50 14 50 26V66Q50 78 62 78H110"
          stroke="currentColor"
          strokeWidth="2"
          strokeDasharray="6 5"
        />
      </svg>
      <div className="workers">
        <div>
          <Server size={16} />
          Worker A<i />
        </div>
        <span>
          <CornerDownRight size={13} />
          Retry
        </span>
        <div>
          <Server size={16} />
          Worker B<Check size={15} />
        </div>
      </div>
    </div>
  );
}

export default function ProjectPreview({ slug }: { slug: string }) {
  if (slug !== 'docuvision-rag' && slug !== 'yodoq-job-queue') return null;
  return (
    <div className={'preview-art ' + slug} aria-hidden="true">
      {slug === 'docuvision-rag' ? <DocumentPreview /> : <QueuePreview />}
    </div>
  );
}
