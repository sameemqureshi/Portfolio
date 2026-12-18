const instructions = `Answer only questions about Sameem Qureshi in 80 words or less. Use only these facts. If unknown, refer to his email.
Sameem is an AI/ML engineer at Logitech in Pune since June 2025, previously a Logitech intern from March 2024. He built 20+ model integrations for a platform serving 5,000+ users across AWS, Azure and Google Cloud, MCP tools, usage dashboards, and code search for a VS Code assistant. He uses Python, TypeScript, Go, FastAPI, LangGraph, Kubernetes and Redis. His projects include DocuVision RAG for visual PDF search via ColPali and FastAPI, YODOQ for recoverable jobs in Go using worker leases, retries after lease expiry and optional write-ahead logging (0 of 200 jobs lost and 90.5% duplication at 50% faults in the published sweep), a GKE classifier for heart disease, speech data processing and movie review sentiment analysis. He studied at IIT Madras and DYPIEMR. Email qureshisameem01@gmail.com.`;

const worker = {
  async fetch(request, env) {
    const origin = env.PORTFOLIO_ORIGIN;
    if (!origin || request.headers.get('Origin') !== origin) return new Response(null, { status: 403 });
    const headers = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST',
      'Access-Control-Allow-Headers': 'Content-Type',
      'Cache-Control': 'no-store',
    };
    const fail = (status) => new Response(null, { status, headers });
    if (request.method === 'OPTIONS') return fail(204);
    if (request.method !== 'POST') return fail(405);
    if (!env.GROQ_API_KEY || !env.LIMITER) return fail(503);
    if (!/^application\/json(?:\s*;|$)/i.test(request.headers.get('Content-Type') || ''))
      return fail(415);
    try {
      const { success } = await env.LIMITER.limit({
        key: request.headers.get('CF-Connecting-IP') || 'unknown',
      });
      if (!success) return fail(429);
    } catch {
      return fail(503);
    }

    // Streaming requests can omit Content-Length. Enforce the byte limit as we read.
    if (Number(request.headers.get('Content-Length')) > 4096) return fail(413);
    const reader = request.body?.getReader();
    if (!reader) return fail(400);
    const buffer = new Uint8Array(4096);
    let size = 0;
    let input;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (size + value.byteLength > buffer.length) {
          await reader.cancel();
          return fail(413);
        }
        buffer.set(value, size);
        size += value.byteLength;
      }
      input = JSON.parse(new TextDecoder().decode(buffer.subarray(0, size)));
    } catch {
      return fail(400);
    }
    if (typeof input?.question !== 'string' || !input.question.trim() || input.question.length > 500)
      return fail(400);
    const known = [
      'yodoq-job-queue',
      'docuvision-rag',
      'heart-disease-prediction-mlops',
      'speech-to-text-pipeline',
      'sentiment-movie-reviews',
    ];
    const context = known.includes(input.project) ? ' Current project: ' + input.project + '.' : '';
    try {
      const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
        method: 'POST',
        headers: { Authorization: 'Bearer ' + env.GROQ_API_KEY, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: env.GROQ_MODEL || 'qwen/qwen3-32b',
          max_tokens: Math.min(20000, Math.max(1, Math.trunc(Number(env.GROQ_MAX_TOKENS)) || 512)),
          reasoning_format: 'hidden',
          messages: [
            { role: 'system', content: instructions + context },
            { role: 'user', content: input.question },
          ],
        }),
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) return fail(502);
      const reply = (await response.json()).choices?.[0]?.message?.content;
      return typeof reply === 'string' && reply.trim()
        ? Response.json({ reply: reply.trim() }, { headers })
        : fail(502);
    } catch {
      return fail(502);
    }
  },
};

export default worker;
