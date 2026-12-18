# Three projects for an AI platform engineering portfolio

These are proposed builds. All example failures, requests and data should be synthetic or drawn from public materials.

## 1. Streaming gateway failure lab

**What a visitor sees**

The same prompt streams through two retry policies. A slider interrupts the primary provider before or after the first visible token. The visitor sees which tokens reached the client, whether the backup ran and how many attempts were billed.

**Smallest useful release**

1. Implement two deterministic streaming providers using FastAPI and server-sent events. Save the timings, chunks and injected failure in a small JSON fixture.
2. Compare an unconditional retry with a policy that considers output already delivered, time remaining, model permissions and previous tool side effects.
3. Make the side effect visible with a fake ticket-creation tool. Show why an idempotency key matters if the first request creates a ticket and then times out.
4. Build a browser replay that reads exported traces. Visitors can reproduce a failure without credentials or a running provider.

**Tests worth publishing**

| Scenario | Expected behavior |
| --- | --- |
| Rate limit before any output | Retry a permitted fallback if time remains |
| Disconnect after visible tokens | Mark the stream interrupted and offer an explicit restart |
| Tool completed but the response timed out | Check the recorded result before replaying the operation |
| No authorized fallback | Return a clear error without making another provider call |
| Client cancellation | Cancel outstanding work and record the final usage state |

Run identical seeded cases for both policies. Report successful completions, duplicate effects, time to first token, elapsed time and estimated cost per completed request. Label simulated prices and timings. Include failed requests in the cost numerator and report refusals separately.

**Why start here**

This ties the gateway retry article to the queue project. It demonstrates a decision that matters in production and gives a visitor a failure they can reproduce in one click.

## 2. MCP permissions regression suite

Build a mock spending dashboard with two teams and three user roles. Repeat the same tool request after revoking a role, switching tenants and warming the cache. Show an expected-versus-actual access matrix alongside a redacted decision trace.

Use Python, a small MCP server, SQLite and parameterized tests. Resolve identity from a trusted test session. Include permitted requests, denied requests and stale cache hits. Publish counts for unauthorized responses, incorrect denials and unexpected fields in otherwise valid results. A blanket deny policy should fail the suite.

## 3. Code search benchmark

Index a public repository at a pinned commit. Let visitors compare exact symbol search, embeddings and reciprocal rank fusion side by side. Start with 30 human-labeled queries split between identifiers, natural-language tasks and renamed symbols. Use a separate set for tuning.

Try Tree-sitter, SQLite FTS5 and local embeddings. Report the fraction of queries with a correct result in the first five, mean reciprocal rank, p95 query latency and incremental reindex time. Show a case where keyword search wins and one where vector retrieval wins. Include the machine specification, index version and ground-truth labels so others can rerun the comparison.
