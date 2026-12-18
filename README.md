# Sameem Qureshi’s portfolio

Use Node 22 and npm. Run `npm ci`, then `npm run dev`. Run `npm run lint && npm run build && npm test` to validate the static export in `out/`. After a build, `npm start` serves that export at [the local preview](http://127.0.0.1:4173/). Set `PORT` to choose another local port.

GitHub Pages publishes pushes to main. The default production URL is https://sameemqureshi.github.io/Portfolio/. To use a custom domain, configure Pages and set the repository variable `SITE_URL` to the full public URL before building. This controls the base path, social URLs, canonical URLs, sitemap and robots file.

## Portfolio assistant

The default assistant matches common questions locally. No credentials or service are required. For optional generative answers, deploy the Cloudflare Worker separately.

1. Set `PORTFOLIO_ORIGIN` in `worker/wrangler.toml` to the website origin without a path. Use a unique rate limit namespace for this worker in your account. The default cap is six requests per minute per IP per Cloudflare location. Configure provider spending limits too.
2. From `worker/`, run `npx wrangler deploy`, then use `npx wrangler secret put GROQ_API_KEY` with a fresh key. Keep credentials out of public variables and client code. The worker rejects requests until configured.
3. Set the GitHub Actions repository variable `NEXT_PUBLIC_CHAT_URL` to the deployed HTTPS worker endpoint and rebuild. Each submitted question and its matching project slug go to the worker and Groq without chat history. The assistant falls back to local answers if the service is unavailable.

Edit project and experience data in `app/data.ts`. Keep assistant facts in `worker/chat.mjs` and `app/assistant.mjs` in sync with public profile changes.
