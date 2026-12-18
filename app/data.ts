import { engineeringNotes } from './notes';
import { Github, Linkedin, Mail } from 'lucide-react';

export const socialLinks = [
  { icon: Github, href: 'https://github.com/sameemqureshi', label: 'GitHub' },
  { icon: Linkedin, href: 'https://www.linkedin.com/in/sameemqureshi/', label: 'LinkedIn' },
  { icon: Mail, href: 'mailto:qureshisameem01@gmail.com', label: 'Email' },
];

export const projects = [
  {
    title: 'DocuVision RAG: AI-Driven Visual Knowledge Extraction',
    name: 'DocuVision RAG',
    summary: 'Searching diagrams, tables and scanned PDFs with answers linked to source pages.',
    result: 'Visual retrieval with ColPali',
    flow: ['PDF layout', 'ColPali', 'Cited answer'],
    tint: 'cyan',
    slug: 'docuvision-rag',
    evaluation:
      'Use the same PDF questions for both visual and text-only search. Label the correct page for each question, then compare how often each method retrieves it in the first five results. Score charts and plain paragraphs separately.',
    desc: 'DocuVision uses ColPali to retrieve PDF pages by visual content. A vision model can then answer questions about a diagram or table in its original context.',
    tags: ['RAG', 'Vision Language Models', 'PyTorch', 'FastAPI', 'ColPali', 'Python'],
    link: '/projects/docuvision-rag',
    github: 'https://github.com/sameemqureshi/DocuVision-RAG-AI-Driven-Visual-Knowledge-Extraction',
    content: {
      overview:
        'A table can put a value several columns away from its label. DocuVision treats each page as an image so retrieval can use the position of text, diagrams and numbers together.',
      features: [
        'Render PDF pages as images and preserve their page numbers.',
        'Encode page images and natural-language queries with ColPali.',
        'ColPali compares query embeddings with visual patches from PDF pages.',
        'Serve the retrieval and question-answering workflow through FastAPI.',
      ],
      challenges:
        'Extracting text alone can separate captions from figures or scramble the reading order in a multi-column report.',
      solutions:
        'Rank the original page images and pass a relevant page to a vision model. The reader can compare the answer with that page.',
    },
  },
  {
    title: 'YODOQ: Fault-Tolerant In-Memory Job Queue',
    name: 'YODOQ',
    summary: 'A Go job queue that recovers unfinished work when a worker crashes.',
    result: '0 jobs lost · 90.5% duplication at 50% faults',
    flow: ['Enqueue', 'Lease', 'Acknowledge'],
    tint: 'violet',
    slug: 'yodoq-job-queue',
    evaluation:
      'Count submitted job IDs that never finish, then count executions beyond the first completion separately. The published stress sweep above shows why delivery and duplicate execution need separate metrics.',
    desc: 'A Go queue that retries unfinished jobs when leases expire. In a 200-job stress test with a 50% failure rate, no jobs were lost and the duplication rate reached 90.5%.',
    tags: ['Go', 'Concurrency', 'Distributed Systems', 'Write-Ahead Logging', 'Fault Tolerance'],
    link: '/projects/yodoq-job-queue',
    github: 'https://github.com/sameemqureshi/YODOQ',
    content: {
      overview:
        'When a worker takes a job, the queue gives it a time-limited lease. If the worker disappears, the queue can offer the job to another worker. The original worker might already have completed the task.',
      features: [
        'Lease-based worker execution with automatic heartbeat checks and expired lease reclamation.',
        'Optional write-ahead logging for recovery after a process restart.',
        'Priority scheduling with bounded exponential-backoff retries and stale acknowledgment rejection.',
        'Go channels and synchronization primitives coordinate concurrent workers.',
        'The stress test injects both worker crashes and lost acknowledgements at seven failure rates.',
      ],
      challenges:
        'A timeout alone cannot tell the queue whether a worker crashed before processing or lost its acknowledgement after finishing.',
      solutions:
        'A new lease lets another worker retry. Lease identifiers let the queue reject a stale acknowledgement. A job that changes external state still needs an idempotency key to avoid repeated side effects.',
    },
  },
  {
    title: 'Heart Disease Prediction: Production MLOps Pipeline on GCP',
    name: 'Heart disease prediction',
    summary: 'Deploying and monitoring a risk classifier on Google Kubernetes Engine.',
    result: 'FastAPI on GKE',
    flow: ['Training', 'GKE', 'Monitoring'],
    tint: 'rose',
    slug: 'heart-disease-prediction-mlops',
    evaluation:
      'Measure ROC AUC on held-out examples. Test deployment latency separately by reporting the request mix, concurrency, error rate and 95th percentile response time.',
    desc: 'A containerized risk classifier with automated deployment to Google Kubernetes Engine and monitoring through Prometheus.',
    tags: [
      'MLOps',
      'GCP',
      'GKE',
      'Kubernetes',
      'FastAPI',
      'Docker',
      'GitHub Actions',
      'Prometheus',
      'SHAP',
      'Fairlearn',
      'Evidently',
    ],
    link: '/projects/heart-disease-prediction-mlops',
    github: 'https://github.com/sameemqureshi/21f1000868_IITMBS_MLOPS_OPPE2',
    content: {
      overview:
        'This project follows a model from training to a versioned API deployment. The service exposes operational metrics separately from model evaluation. It is a demonstration of the deployment workflow.',
      features: [
        'Containerized FastAPI inference service deployed on Google Kubernetes Engine (GKE) with Horizontal Pod Autoscaling and load balancing.',
        'GitHub Actions runs checks, pushes the container image to Artifact Registry and rolls out the deployment on GKE.',
        'Comprehensive telemetry and observability with Prometheus metrics, structured JSON logging, and latency dashboards.',
        'Model governance suite incorporating SHAP for explainable predictions, Fairlearn for demographic bias auditing, and Evidently for continuous feature drift monitoring.',
        'Load testing with wrk to observe endpoint behavior as request concurrency increases.',
      ],
      challenges:
        'A new container can start responding to traffic before the model is ready. A healthy HTTP endpoint can also hide changes in the data reaching it.',
      solutions:
        'Readiness checks gate traffic during the rollout. Monitoring request latency and feature drift separately helps distinguish serving problems from data changes.',
    },
  },
  {
    title: 'End-to-End Speech-to-Text Data Pipeline',
    name: 'Speech-to-text pipeline',
    summary: 'Preparing clean, aligned speech datasets with automated audio segmentation.',
    result: 'FFmpeg · NVIDIA NeMo',
    flow: ['Audio', 'Filtering', 'Alignment'],
    tint: 'amber',
    slug: 'speech-to-text-pipeline',
    evaluation:
      'Manually check a sample of clip boundaries and transcript alignments. Compare retained speech duration and processing time on the same inputs before and after filtering.',
    desc: 'A pipeline for preparing speech datasets by normalizing recordings, removing silence and aligning speech segments with transcripts.',
    tags: ['ASR', 'Audio Processing', 'NVIDIA NeMo', 'ffmpeg', 'Python', 'Web Scraping'],
    link: '/projects/speech-to-text-pipeline',
    github: 'https://github.com/sameemqureshi/Speech-To-Text',
    content: {
      overview:
        'A speech training example needs a recording, a transcript and a reliable mapping between them. The pipeline creates consistent audio files and an associated training manifest.',
      features: [
        'Parallelized audio scraping and extraction pipeline powered by yt-dlp and multiprocessing workers.',
        'Automated audio normalization, dynamic range compression, and silence trimming using ffmpeg pipelines.',
        'Acoustic segmentation and pseudo-transcription alignment utilizing NVIDIA NeMo toolkit.',
        'Automated signal-to-noise ratio (SNR) filtering to eliminate degraded or clipped audio samples.',
      ],
      challenges:
        'Recordings arrive at different volumes and sample rates. Trimming too aggressively can cut off the first or last word in a clip.',
      solutions:
        'Convert recordings to 16 kHz mono WAV files, trim silence and preserve the association between each clip and its transcript.',
    },
  },
  {
    title: 'Sentiment Prediction on Movie Reviews',
    name: 'Movie review sentiment',
    summary: 'Using words and two-word phrases to classify movie reviews.',
    result: 'TF-IDF · Logistic regression',
    flow: ['Reviews', 'TF-IDF', 'Classifier'],
    tint: 'blue',
    slug: 'sentiment-movie-reviews',
    evaluation:
      'Hold out reviews before fitting the vocabulary. Compare word-only features with word pairs on the same split, then examine errors on negation and sarcasm.',
    desc: 'A review classifier that uses TF-IDF to represent words and adjacent word pairs, then applies logistic regression.',
    tags: ['NLP', 'Machine Learning', 'Python', 'Scikit-learn', 'Text Analytics'],
    link: '/projects/sentiment-movie-reviews',
    github: 'https://github.com/sameemqureshi/Sentiment-Analysis',
    content: {
      overview:
        'A movie review can contain praise and criticism in the same sentence. Word pairs can preserve some of that context in a linear model.',
      features: [
        'Represent individual words and two-word sequences with TF-IDF.',
        'Transform review text and movie identifiers in separate feature columns.',
        'Fit a logistic regression classifier to the sparse features.',
        'Apply the fitted vocabulary to new reviews so feature indices remain consistent.',
      ],
      challenges:
        'A review can call a movie “not bad” or praise the acting while criticizing the story. Isolated word counts miss those distinctions.',
      solutions:
        'Word pairs preserve short phrases like “not bad”. Mixed opinions and sarcasm still need a closer look during error analysis.',
    },
  },
];

export const experience = [
  {
    company: 'Logitech',
    role: 'AI/ML/GenAI Engineer',
    period: 'Jun 2025 – Present',
    focus: ['LLM routing', 'MCP integrations', 'Usage analytics'],
    overview:
      'I integrated more than 20 models into an LLM gateway that serves over 5,000 people across AWS, Google Cloud and Azure.',
    highlights: [
      {
        title: 'Model routing',
        text: 'I added model metadata and pricing APIs, cached lookups with Redis, and enforced role-based routing and per-model limits in the FastAPI gateway.',
      },
      {
        title: 'AI workflows',
        text: 'I connected search and document retrieval tools to a LangGraph assistant through MCP. Streaming lets users start reading while the model is still generating.',
      },
      {
        title: 'Cost visibility',
        text: 'I built usage APIs and extended the daily billing pipeline to account for tokens, cache hits and tool calls across three clouds.',
      },
      {
        title: 'Access control',
        text: 'I built MCP tools that check permissions before returning model prices, budgets and team spending.',
      },
    ],
    stack: [
      'Python',
      'FastAPI',
      'LangChain',
      'LangGraph',
      'Model Context Protocol (MCP)',
      'PostgreSQL',
      'SQLAlchemy',
      'Redis',
      'React',
      'TypeScript',
      'AWS Bedrock',
      'AWS AgentCore',
      'Vertex AI',
      'Azure',
      'Opik',
      'Go',
    ],
  },
  {
    company: 'Logitech',
    role: 'AI/ML/LLM Intern',
    period: 'Mar 2024 – Jun 2025',
    focus: ['QBits for VS Code', 'Hybrid retrieval', 'Tree-sitter indexing'],
    overview:
      'I built code search, inline suggestions and automated reviews for QBits, a VS Code assistant.',
    highlights: [
      {
        title: 'Editor workflows',
        text: 'I added inline suggestions, test generation, documentation and automated reviews to a VS Code assistant.',
      },
      {
        title: 'Code search',
        text: 'I combined Tree-sitter parsing, SQLite symbol lookups and LanceDB vector search. Content hashes let the indexer skip unchanged snippets.',
      },
      {
        title: 'Developer setup',
        text: 'I automated environment setup and profile selection for Codex CLI and Claude Code.',
      },
    ],
    stack: [
      'Python',
      'FastAPI',
      'AWS Serverless',
      'Tree-sitter',
      'SQLite',
      'LanceDB',
      'Azure',
      'OpenAI',
      'Bedrock',
      'VS Code Extensions',
      'RAG',
      'Next.js',
      'Redis',
    ],
  },
];

export const education = [
  {
    period: '2020 – 2026',
    degree: "Bachelor's in Data Science and Applications",
    institute: 'IIT Madras',
    note: 'CGPA: 7.88',
  },
  {
    period: '2020 – 2024',
    degree: "Bachelor's in Computer Science",
    institute: 'DYPIEMR, Pune',
    note: 'CGPA: 8.70',
  },
  {
    period: '2018 – 2020',
    degree: 'Class 12th HSC (Science)',
    institute: 'Maulana Azad College, Aurangabad',
    note: '86.00%',
  },
  {
    period: '2017 – 2018',
    degree: 'Class 10th SSC',
    institute: 'Saint Francis De Sales High School, Aurangabad',
    note: '91.00%',
  },
];

export const skills = {
  genai: [
    'LangChain',
    'LangGraph',
    'Model Context Protocol (MCP)',
    'RAG',
    'Vision Language Models (VLMs)',
    'Embeddings',
    'PyTorch',
    'Scikit-learn',
    'LanceDB',
    'ChromaDB',
  ],
  backend: [
    'FastAPI',
    'Flask',
    'React',
    'REST APIs',
    'PostgreSQL',
    'SQLAlchemy',
    'Redis',
    'SQLite',
    'Tree-sitter',
    'Concurrency',
    'Write-Ahead Logging (WAL)',
  ],
  cloud: [
    'AWS (Bedrock, AgentCore, Lambda, EventBridge, Firehose, S3)',
    'GCP (Vertex AI, GKE)',
    'Microsoft Azure',
  ],
  mlops: [
    'Docker',
    'Kubernetes',
    'CI/CD (GitHub Actions)',
    'Prometheus',
    'Opik',
    'Evidently',
    'SHAP',
    'Fairlearn',
  ],
  languages: ['Python', 'TypeScript', 'JavaScript', 'SQL', 'Java', 'Go'],
};

export const certifications = [
  'Foundation Level Certificate – IITM BS',
  'Diploma Level Certificate – IITM BS',
  'Python – Programming for Everybody (Coursera)',
  'Computer Networks – NPTEL',
  'Social Networks – NPTEL',
  'SQL – HackerRank',
];

const notes = [
  {
    title: 'End-to-End MLOps on GCP: From Training to Deployment',
    slug: 'mlops-on-gcp',
    date: '2024-02-01',
    author: 'Sameem Qureshi',
    description:
      'A comprehensive guide to building production-ready MLOps pipelines on Google Cloud Platform, covering containerization, Kubernetes deployment, and automated CI/CD with GitHub Actions.',
    content: [
      {
        type: 'intro',
        text: 'A notebook can tell you how a model scored. Running the same model behind an API adds three questions. Which version answered a request? How long did it take? Did the incoming data change?',
      },
      {
        type: 'section',
        heading: 'Why MLOps Matters',
        text: 'A model trained once and deployed without monitoring is a liability. Data distributions shift, dependencies break, and model performance degrades silently. MLOps is the practice of applying DevOps principles — automation, observability, and reproducibility — to the machine learning lifecycle. The goal is to make every step from data ingestion to deployment auditable, automated, and recoverable.',
      },
      {
        type: 'section',
        heading: 'Pipeline Architecture on GCP',
        text: 'Train and version the model alongside the preprocessing code. Have GitHub Actions test the service, build the image and push it to Artifact Registry. Deploy a pinned image digest on GKE and wait for readiness checks before directing requests to the new pods. Track latency and errors through Prometheus and Grafana.',
      },
      {
        type: 'section',
        heading: 'Model Governance: Explainability and Fairness',
        text: 'SHAP can help explain which features influenced a prediction. Compare performance across subgroups with Fairlearn and report the sample size for each group. Small samples can hide disparities. Use drift reports to flag changes for investigation before deciding whether to retrain.',
      },
      {
        type: 'section',
        heading: 'Key Takeaways',
        text: 'Consider a field that changes from a percentage to a decimal. Every request could still return HTTP 200 while predictions shift. A useful alert pairs input distribution changes with a model version and a deployment timestamp. That gives the operator a place to start investigating.',
      },
    ],
  },
  {
    title: 'Building Serverless Analytics Pipelines with AWS EventBridge & Lambda',
    slug: 'aws-serverless-analytics',
    date: '2024-02-15',
    author: 'Sameem Qureshi',
    description:
      'Learn how to design and implement scalable, serverless telemetry pipelines using AWS EventBridge, Lambda, Kinesis, and S3 for real-time application usage analytics.',
    content: [
      {
        type: 'intro',
        text: 'Suppose a desktop app needs to count feature activations across regions. A client emits a small event, a routing rule selects a processor and a delivery stream batches the output for analysis in S3. The steps below show how they fit together.',
      },
      {
        type: 'section',
        heading: 'The Problem with Traditional Analytics Setups',
        text: 'Most teams start with a simple approach: write events to a database. That works until you have multiple applications, multiple regions, or events that need conditional routing — then it becomes a maintenance burden. A serverless event-driven architecture separates concerns cleanly: producers emit events, a routing layer decides what to do with them, and consumers process and store the data. Each component scales independently and you pay only for what you use.',
      },
      {
        type: 'section',
        heading: 'Pipeline Design: EventBridge → Lambda → Firehose → S3',
        text: 'Application clients publish structured JSON events to an EventBridge custom event bus. EventBridge rules pattern-match on event fields to route events to the appropriate Lambda processor. Each Lambda function enriches the event — adding server-side timestamps, user segment metadata, and geolocation — before writing to a Kinesis Data Firehose delivery stream. Firehose buffers events and delivers them to S3 in Parquet format, partitioned by date and event type.',
      },
      {
        type: 'section',
        heading: 'Trigger Detection and Structured Logging',
        text: 'Not every interaction is analytically interesting. The Lambda enrichment layer implements trigger detection logic — identifying meaningful user actions like feature activations, session starts, and error states — and annotates events accordingly. Structured logging with consistent field names across all Lambda functions makes downstream querying predictable. Every log line is a JSON object with a fixed schema, which means CloudWatch Insights queries are fast and reliable.',
      },
      {
        type: 'section',
        heading: 'Operational Lessons',
        text: 'Dead-letter queues are essential. Events that fail processing do not disappear — they land in an SQS DLQ where they can be inspected and reprocessed once the bug is fixed. Idempotency matters too: Lambda can occasionally invoke a function more than once for the same event, so the enrichment logic must be safe to run twice on the same input. Finally, keep Lambda functions small and focused. A function that does one thing is easier to test, debug, and replace.',
      },
    ],
  },
  {
    title: 'Mastering RAG: Building Context-Aware LLM Applications',
    slug: 'mastering-rag',
    date: '2023-11-01',
    author: 'Sameem Qureshi',
    description:
      'A deep dive into Retrieval Augmented Generation (RAG) and how to build LLM applications that provide grounded, context-aware responses, leveraging techniques for efficient information retrieval.',
    content: [
      {
        type: 'intro',
        text: 'Large language models are impressive general reasoners, but they have a fundamental limitation: their knowledge is frozen at training time. Retrieval Augmented Generation (RAG) solves this by giving the model access to a dynamic, up-to-date knowledge base at inference time. Instead of relying on parametric memory, the model retrieves relevant documents and reasons over them to produce grounded, citable answers. This article explains how RAG works, where it fails, and how to build systems that actually perform well in production.',
      },
      {
        type: 'section',
        heading: 'The Core RAG Loop',
        text: 'A RAG system has three stages. First, ingestion: documents are split into chunks, each chunk is converted to a dense vector embedding, and the vectors are stored in a vector database alongside the original text. Second, retrieval: when a user submits a query, the query is embedded using the same model, and the vector database returns the top-k most similar chunks by cosine similarity. Third, generation: the retrieved chunks are injected into the LLM prompt as context, and the model generates a response grounded in that context.',
      },
      {
        type: 'section',
        heading: 'Chunking Strategy Is Everything',
        text: 'The single biggest lever on RAG quality is how you split documents. Fixed-size chunking is a reasonable baseline, but it frequently splits sentences mid-thought. Recursive character splitting respects paragraph and sentence boundaries, producing more coherent chunks. For structured content like code or markdown, specialised splitters that understand document syntax produce dramatically better results.',
      },
      {
        type: 'section',
        heading: 'Evaluating Retrieval Quality',
        text: 'A RAG system can fail at two independent points: retrieval and generation. If the right chunks are not retrieved, no amount of prompting will produce a correct answer. Measure retrieval quality separately using hit rate and mean reciprocal rank (MRR) against a golden dataset of query–answer pairs.',
      },
      {
        type: 'section',
        heading: 'Production Considerations',
        text: 'In production, latency and cost are real constraints. Caching embeddings for frequently seen queries reduces both. Hybrid retrieval — combining dense vector search with sparse BM25 keyword search — often outperforms either approach alone, especially for queries containing rare terms or proper nouns.',
      },
    ],
  },
  {
    title: 'Developing VS Code Extensions with AI: Code Intelligence & Privacy',
    slug: 'vscode-ai-extension',
    date: '2023-11-15',
    author: 'Sameem Qureshi',
    description:
      'Architectural patterns and implementation details of AI-powered developer tooling, structured AST code indexing, hybrid vector-symbol storage, and privacy-preserving LLM integrations.',
    content: [
      {
        type: 'intro',
        text: 'Building an AI-powered VS Code extension that genuinely understands a repository — not just the file open in the active editor — requires solving several hard engineering problems at once: how do you index a large repository efficiently, how do you retrieve the most relevant context for a query, and how do you do all of this without sending proprietary code to third-party endpoints?',
      },
      {
        type: 'section',
        heading: 'Parsing Code with Tree-sitter',
        text: 'Text-level chunking works for prose documents, but code has syntax and scope that matter. A function definition, its docstring, and its call sites are related in ways line-based splitting cannot capture. Tree-sitter provides a language-aware parser producing a concrete syntax tree. By walking the AST, the indexer extracts semantically meaningful units — functions, classes, interfaces — storing them with their symbol signature, file path, and line range.',
      },
      {
        type: 'section',
        heading: 'Hybrid Storage: SQLite + LanceDB',
        text: 'The indexer maintains two parallel stores: SQLite holds structural metadata (symbol names, types, file paths, raw syntax ranges) enabling instant keyword search and exact symbol lookups. LanceDB holds vector embeddings of the same code chunks for conceptual semantic queries. When a developer asks a question, the extension runs both and re-ranks the candidate context.',
      },
      {
        type: 'section',
        heading: 'Incremental Indexing & Privacy',
        text: 'Watch file saves and update only changed chunks in both indexes. Also remove stale records on rename or deletion. Restrict indexing to approved paths and review what leaves the editor. A short snippet can still contain sensitive information.',
      },
    ],
  },
];

const topics: Record<string, string> = {
  'multi-provider-gateways': 'AI platforms',
  'mcp-permissions': 'Developer tools',
  'hybrid-code-search': 'Search & retrieval',
  'llm-cost-observability': 'AI platforms',
  'mlops-on-gcp': 'Cloud & MLOps',
  'aws-serverless-analytics': 'Cloud & MLOps',
  'mastering-rag': 'Search & retrieval',
  'vscode-ai-extension': 'Developer tools',
};
export const articles = [...engineeringNotes, ...notes]
  .sort((a, b) => b.date.localeCompare(a.date))
  .map((article) => ({
    ...article,
    topic: topics[article.slug] ?? 'Engineering',
    minutes: Math.max(
      1,
      Math.ceil(
        article.content
          .map((block) => block.text)
          .join(' ')
          .trim()
          .split(/\s+/).length / 220,
      ),
    ),
  }));
