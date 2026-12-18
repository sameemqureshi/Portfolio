const entries = [
  {
    slug: 'multi-provider-gateways',
    title: 'When should an LLM gateway retry a request?',
    description:
      'A streaming response changes the cost of switching providers. The first visible token is a useful boundary.',
    sections: [
      [
        'Before the first token',
        'Imagine an editor asking for a code completion. The primary model returns a rate-limit error before the editor receives any text. Another deployment could still answer in time. First check whether it supports the same tools, meets the same data rules and fits the remaining deadline. A fast fallback that loses a required capability changes the meaning of the request.',
      ],
      [
        'After the first token',
        'Now suppose the editor already displays half a function. Starting another completion from the original prompt can duplicate the signature or change variable names. Mark the stream as interrupted and let the client choose whether to discard the partial completion or show a retry action.',
      ],
      [
        'One request, multiple attempts',
        'Keep a stable request ID and a separate attempt ID for each provider call. Count the interaction once for the user experience, but account for every billed attempt. Otherwise a reliable-looking fallback can hide a rising bill.',
      ],
      [
        'A useful regression test',
        'Inject the same timeout twice, once before any output and once after the first chunk. Assert that only the first case can switch providers automatically. Run a third case with a tool call that already changed state. Even without visible text, that side effect makes replay risky.',
      ],
    ],
  },
  {
    slug: 'mcp-permissions',
    title: 'Who is allowed to call an MCP tool?',
    description:
      'A team spending report illustrates how to enforce permissions at the point where a tool reads data.',
    sections: [
      [
        'Start with a narrow question',
        'A user asks an assistant for last month’s team spend. The model can extract a date range and suggest a team name. The authenticated session identifies the caller. Keeping these inputs separate prevents a guessed user ID in a prompt from becoming authority.',
      ],
      [
        'Scope the query',
        'Resolve the requested team against the caller’s memberships and role at execution time. Apply the permitted team IDs in the database query before calculating totals. Filtering an already aggregated result can leak spending from another team.',
      ],
      [
        'Watch the cache',
        'A report cached only by month can cross team boundaries. Include the authorized scope and policy version in the cache key, and check current permissions before serving a hit. If membership changes often, caching underlying prices may be simpler than caching complete reports.',
      ],
      [
        'Test a change of role',
        'Run the same request as a team lead and a contributor, then remove the lead’s access and retry against a warm cache. Check the returned fields as well as the status code. An error containing another team’s name can still reveal information.',
      ],
    ],
  },
  {
    slug: 'hybrid-code-search',
    title: 'Finding code by symbol and by intent',
    description:
      'Why a repository search for a function name needs a different signal from a search for behavior.',
    sections: [
      [
        'Two queries for one function',
        'Consider a function named refreshSession. A search for that exact identifier should put its definition near the top. A query like “where does the editor renew expired credentials?” may share no terms with the function name. A useful code assistant needs both paths.',
      ],
      [
        'Keep structure with the snippet',
        'A parser such as Tree-sitter can identify function boundaries. Store the enclosing type, file path, symbol and line range beside each snippet. If a function is too long for one chunk, retain its signature with each piece so search results still make sense in isolation.',
      ],
      [
        'Combine ranks',
        'Retrieve candidates from a symbol index and a vector index. In each list, give a result a score of 1 / (60 + rank). An item at rank 1 gets 1/61, while an absent item gets zero. Add the contributions for each snippet. This reciprocal rank fusion approach lets the two indexes disagree about score scales.',
      ],
      [
        'Measure useful context',
        'Create a small set of exact-name and behavior queries with known target functions. Measure how often the right definition appears among the first five snippets in each group. Repeat after renaming a file to catch stale results from incremental indexing.',
      ],
    ],
  },
  {
    slug: 'llm-cost-observability',
    title: 'Why token totals rarely match an LLM invoice',
    description:
      'A small cost ledger makes retries, cache discounts and late usage events easier to reconcile.',
    sections: [
      [
        'A request can cost money twice',
        'Picture a request that times out locally and succeeds on a second provider. The first provider may have processed part of the prompt. A dashboard that records only successful responses will miss that cost. Keep one usage event per provider attempt.',
      ],
      [
        'Separate the counters',
        'Suppose 1,000 input tokens include 800 cached tokens. If the provider reports inclusive input, price 200 ordinary tokens and 800 cached tokens. Charging all 1,000 at the ordinary rate and adding the cached charge counts the same input twice. Confirm each provider’s counter definitions before normalizing.',
      ],
      [
        'Preserve the price version',
        'Record model, region, currency and the price schedule in effect when the call occurred. Keep raw counts alongside estimated cost. When a rate changes, an old invoice should still be reproducible without reverse engineering last month’s configuration.',
      ],
      [
        'Reconcile by day',
        'Compare totals by provider and billing date. A sudden jump in one model suggests a pricing or unit error. A gap that closes the next morning suggests late events. Deduplicate on the provider attempt identifier so rerunning a daily import does not inflate the bill.',
      ],
    ],
  },
];
export const engineeringNotes = entries.map(({ sections, ...entry }) => ({
  ...entry,
  date: '2026-12-17',
  author: 'Sameem Qureshi',
  content: sections.map(([heading, text]) => ({ type: 'section', heading, text })),
}));
