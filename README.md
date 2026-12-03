# Project 8 | L'Oréal-inspired Beauty Advisor Chatbot

An **independent educational project**, not an official L'Oréal website. This static HTML/CSS/JS chatbot runs on **GitHub Pages** and talks to OpenAI through a **Cloudflare Worker** so the browser never sees the OpenAI API key.

## Assignment requirements covered

- Branded logo image, editorial typography, color palette and responsive layout.
- AI chat for skincare, haircare, makeup, fragrance, beauty routines, and L'Oréal brands.
- System instructions prevent answering unrelated questions (prompt-level, not a mathematical guarantee).
- Calls the **OpenAI Chat Completions API through a Cloudflare Worker**; the secret is stored in Cloudflare.
- **Extra credit:** multi-turn conversation history (including user preferences), most recent question visibly highlighted, different user/assistant bubbles.
- Mobile layout, clear-chat button, loading/errors, accessible labels, text injection safety.
- No false “AI demo” responses if the backend isn't configured.

## Files

```text
index.html                         Website entry file (must be in repo root)
styles.css                         Brand-inspired styles + mobile layouts
script.js                          UI, history, chat endpoint, clear conversation
config.js                          Public Worker URL (NOT an API key)
assets/loreal-logo.svg             Educational wordmark image
assets/favicon.svg                 Browser icon
worker/RESOURCE_cloudflare-worker.js  Paste this file in Cloudflare Worker editor
submission/ANSWERS_TO_PASTE.md     Editable reflections + URL placeholders
tests/worker.test.js               Server-side tests
```

## Step-by-step deployment

Read the included `START_HERE_WALKTHROUGH.md` or the separate printable walkthrough PDF. In brief:

1. Create a GitHub repository named `loreal-project8-chatbot`, **public**.
2. Upload all the project files **inside the project folder**, not the top-level ZIP. GitHub should show `index.html` at the root.
3. Go to repository **Settings → Pages → Build and deployment → Deploy from a branch → main → /(root) → Save**. Site URL should be `https://YOUR-GITHUB-NAME.github.io/loreal-project8-chatbot/`.
4. Create an OpenAI API key in your own OpenAI Platform account. API usage is billed separately from a ChatGPT subscription.
5. Cloudflare **Workers & Pages → Create application → Create Worker** (or Start with Hello World), deploy, then **Edit Code**. Replace default code with the entire `worker/RESOURCE_cloudflare-worker.js` file, deploy again.
6. Cloudflare Worker **Settings → Variables and Secrets → Add**:
   - `OPENAI_API_KEY` = your key. **Type: Secret**.
   - `ALLOWED_ORIGIN` = `https://YOUR-GITHUB-NAME.github.io` **Type: Text** (NOT the full `/loreal-project8-chatbot/` page URL).
   - `OPENAI_MODEL` = `gpt-4.1-mini` optional Text.
   - Deploy changes. See [Cloudflare secrets documentation](https://developers.cloudflare.com/workers/configuration/secrets/).
7. Copy the Worker HTTPS URL (`https://...workers.dev`). Edit your repository's `config.js` via the pencil icon. Replace `workerUrl: ''` with `workerUrl: 'https://YOUR-WORKER.workers.dev'`. **Never put your API key there.** Commit.
8. Open your public GitHub Pages website in a private browser window; ask skincare and out-of-scope questions, try name memory, and test on mobile.
9. Complete `submission/ANSWERS_TO_PASTE.md` with your real public website URL and your own reflections. Export a PDF and upload that PDF to the course.

## Example grading test conversation

1. `My name is Sam and I have dry skin. What is a simple L'Oréal-related morning routine?`
2. `What did I say my name and skin type were?` (should remember both)
3. `How do I add sunscreen?` (should follow context)
4. `What is the capital of France?` (should politely refuse unrelated questions)
5. Check distinct chat bubbles and the latest-question area.

## Test without credentials

Open `index.html` locally. The visual interface will appear, but the chat will clearly say **SETUP REQUIRED** until you've configured the Worker URL. That is expected. `npm test` checks the Worker with a mocked OpenAI response and needs no API key.

## Privacy and budget

OpenAI API billing is independent of ChatGPT Plus. Never commit `secrets.js`, `.env`, or a secret API key. `config.js` is PUBLIC and may only contain the Worker URL. Cloudflare stores the API key server-side; allowlisted origins reduce browser access but **do not** stop automated clients spoofing Origin. For an enduring public website, use Cloudflare rate limits or additional abuse protection and set an OpenAI usage budget. Do not enter private medical details into this educational chatbot.

Official setup documentation: [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site), [Cloudflare Worker dashboard](https://developers.cloudflare.com/workers/get-started/dashboard/), [Cloudflare Secrets](https://developers.cloudflare.com/workers/configuration/secrets/), [OpenAI API](https://platform.openai.com/docs/api-reference/chat/create).
