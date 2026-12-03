# START HERE: Complete both L'Oréal assignments

You are the hands; these project folders contain the finished code. No coding experience is necessary for the normal setup path. You will perform the login, file upload, deployment, secret setup, browser tests, and course submission. The two projects should have **different GitHub repositories**.

**TIME FIRST:** The December 2, 2026 screen recording says **Project: Build a L'Oréal Chatbot** is due that day at **9:59 PM Mountain (10:59 PM Central)** and requires a PDF. Complete **Project 8 (Assignment 2)** first if that deadline still applies, then work on the earlier Routine Builder.

## What you need before starting

1. A computer with a browser and the two ZIP files downloaded from this ChatGPT answer.
2. Your GitHub account: https://github.com .
3. A Cloudflare account: https://dash.cloudflare.com (for Assignment 2 only).
4. A Vercel account: https://vercel.com (for Assignment 1 only).
5. An OpenAI **API** account and key: https://platform.openai.com/api-keys . ChatGPT Plus does NOT include free API credits; API calls can cost money. OpenAI's API may require billing setup. Set a sensible budget before testing.
6. **NEVER paste your OpenAI key into ChatGPT, GitHub files, a screenshot, HTML, script.js, or config.js.** You will paste it ONLY into Cloudflare's **Secret** setting for Project 8 or Vercel's **Environment Variables** for the Routine Builder.

---

# ASSIGNMENT 2 - PROJECT 8: L'ORÉAL CHATBOT (DO THIS FIRST)

## A. Unzip the new chatbot project

1. Download `loreal-project8-chatbot.zip` from this answer.
2. On your Mac, open Downloads and **double-click** the ZIP. A folder named `loreal-project8-chatbot` appears.
3. Open the folder. You should see **index.html, styles.css, script.js, config.js**, an **assets** folder, and a **worker** folder.
4. Leave this folder where you can find it. Do NOT put your OpenAI API key inside it.

## B. Put the site on GitHub

1. Open https://github.com and sign in.
2. Click the **+** at the top-right, choose **New repository**. If you cannot find it, visit https://github.com/new .
3. In **Repository name**, type exactly: `loreal-project8-chatbot`.
4. Select **Public**. Do NOT check **Add a README** or **Add .gitignore**. Click **Create repository**.
5. In the empty repository, click **uploading an existing file** (or **Add file > Upload files**).
6. Open Finder, open your `loreal-project8-chatbot` folder, select all **the files and folders INSIDE it** (Command+A), and drag them into the GitHub upload area. Do NOT upload the ZIP as a single ZIP file.
7. Confirm GitHub's upload list contains **index.html** in the repository root, plus **assets/** and **worker/** paths. If you only see `loreal-project8-chatbot/index.html` nested inside an outer folder, correct it before committing.
8. Scroll down to **Commit changes**, enter `Initial L'Oreal Project 8 chatbot`, click **Commit changes**.
9. Your browser should now show the repository with **index.html** at the top level. **The code repository link is NOT the link your teacher wants.**

## C. Publish the actual GitHub Pages WEBSITE

1. In that GitHub repository, click **Settings** (near the top).
2. In the left sidebar, click **Pages** under Code and automation.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Set **Branch** to `main` and folder to `/(root)`; click **Save**.
5. GitHub will display your published site URL (after its Pages build finishes). It will usually be:
   `https://YOUR-GITHUB-USERNAME.github.io/loreal-project8-chatbot/`
6. Copy that full PUBLIC WEBSITE URL to Notes. Open it in a new tab. The design should appear, but the AI will say **SETUP REQUIRED** until you connect the Worker. That is expected for now.
7. Note the **origin**, which is ONLY `https://YOUR-GITHUB-USERNAME.github.io`, without `/loreal-project8-chatbot/`. You will use this exact origin in Cloudflare.

## D. Create your OpenAI API key privately

1. Open https://platform.openai.com/api-keys and sign in / create an API account.
2. If required, configure API billing, respecting your budget.
3. Click **Create new secret key** and copy it to a temporary **private** location on your computer (not inside the website project folder). OpenAI may show the full value only once.
4. Never send that key to me. You will paste it directly into Cloudflare in part F.

## E. Create the Cloudflare Worker

1. In a new tab, sign in at https://dash.cloudflare.com .
2. Navigate to **Workers & Pages**. Click **Create application** and choose **Create Worker** or a **Hello World Worker**. The wording can vary.
3. Name the Worker `loreal-beauty-advisor` (or another available unique name).
4. Click **Deploy** / **Create and deploy** if asked. This initial Hello World page is a placeholder, not the final chatbot.
5. Open the new Worker and choose **Edit Code** (sometimes **Edit**).
6. Go back to Finder, open the chatbot's `worker` folder, then open `RESOURCE_cloudflare-worker.js` in a TEXT editor (TextEdit, VS Code, or a simple code editor). Select all its code (Command+A) and copy (Command+C).
7. In Cloudflare's Worker code editor, select ALL placeholder code, delete it, and paste the entire Worker file. Click **Deploy** / **Save and deploy**.
8. Find the Worker's public URL, ending in `.workers.dev`, such as `https://loreal-beauty-advisor.your-subdomain.workers.dev`. Copy it to Notes. This URL is safe to be public (unlike the API key).

## F. Add Cloudflare variables: THESE TWO SETTINGS ARE ESSENTIAL

1. In the Cloudflare dashboard, open your Worker. Go to **Settings** > **Variables and Secrets** > **Add**.
2. First variable: **Name** `OPENAI_API_KEY` | **Type** `Secret` | **Value** your actual OpenAI key. Save/Deploy.
3. Second variable: **Name** `ALLOWED_ORIGIN` | **Type** `Text` | **Value** `https://YOUR-GITHUB-USERNAME.github.io` using YOUR username and **NO trailing slash or repository path**. Save/Deploy.
4. Optional third variable: **Name** `OPENAI_MODEL` | **Type** `Text` | **Value** `gpt-4.1-mini`. The Worker already uses this model by default.
5. Deploy your Worker changes. Refresh the Worker settings and verify **both variable NAMES** exist; the key VALUE must remain hidden.
6. You can open the Worker URL in your browser and see a small JSON status showing `"keyConfigured":true` and `"originConfigured":true`. It MUST NOT display your key. If either is false, re-check Cloudflare settings.

## G. Connect GitHub Pages to your Cloudflare Worker

1. Go back to your `loreal-project8-chatbot` repository on GitHub.
2. Click the file named **config.js**. Click the **pencil icon** (Edit this file).
3. Find the line `workerUrl: ''`.
4. Between the quotes paste ONLY your Cloudflare URL, so it looks like:
   `workerUrl: 'https://loreal-beauty-advisor.YOUR-SUBDOMAIN.workers.dev'`
5. Click **Commit changes**. Do NOT paste the `sk-...` OpenAI key here.
6. Reopen your public GitHub Pages WEBSITE in a **private/incognito** browser tab, or refresh the page after GitHub publishes the change.
7. The label near the chatbot should now say **AI READY TO CONNECT**, changing to **AI CONNECTED** after a successful reply.

## H. Test your Project 8 grade / extra credit

In your public GitHub Pages site:

1. Type: `My name is Alex. I have dry skin. Can you suggest a simple L'Oréal-related morning routine?` Send. You should get a **real generated answer**. If it says **SETUP REQUIRED**, you have not connected `config.js`.
2. Type: `What name and skin type did I tell you?` The bot should mention **Alex** and **dry skin**. This checks conversation history (10 bonus points).
3. Look for **YOUR LATEST QUESTION** above the chat; send a different question to confirm that it changes (5 bonus points).
4. Check that your messages appear in **dark bubbles** and the advisor's in **light bubbles** (10 bonus points).
5. Type: `Can you help me with a math problem?` The AI should politely decline an unrelated question and offer help with beauty instead.
6. Click **CLEAR CONVERSATION**; previous messages should disappear, and the latest-question panel should reset.
7. On your Mac, narrow your browser window or use DevTools: **View > Developer > Developer Tools** (Chrome) and toggle the device toolbar. Check the page fits without horizontal overflow.
8. Open the page in a separate private browser window. If everything works there, you're ready to submit. If it fails, follow the Troubleshooting section below.

## I. Submit Project 8 on the course website

1. Open the included PDF: `Project8_Assignment_Filled_DRAFT_ADD_LIVE_LINK.pdf`.
2. The yellow first answer still has a PLACEHOLDER URL. **You must replace this with YOUR public GitHub Pages link.** The completed answers also exist as editable text in `submission/ANSWERS_TO_PASTE.md`.
3. The safest way to turn it in: open the ORIGINAL Project 8 document in Google Docs, paste the finished URL into Q1, paste the Q1B/Q2/Q3/Q4 answers from the editable file into their matching boxes, and adjust the wording to reflect what you actually did.
4. In Google Docs, choose **File → Download → PDF Document (.pdf)**. Save to Downloads.
5. Open the exported PDF and verify Q1 has the live website URL and all 4 written answers appear.
6. Return to the course project page. Choose **Submit Assignment** / upload PDF, select the completed PDF and click **Submit**. Confirm the status changes from **Not Submitted**.

---

# ASSIGNMENT 1 - PRODUCT-AWARE ROUTINE BUILDER

This is the earlier project we worked on. It is **a separate repository** and uses **Vercel** instead of GitHub Pages because the application includes its own Vercel serverless API endpoint.

## J. Upload the routine builder

1. Download `loreal-routine-builder.zip`, double-click it, and open the extracted folder.
2. Visit https://github.com/new and create a **Public** repository named `loreal-routine-builder`. Leave the auto-generated README boxes unchecked.
3. In the empty repository choose **uploading an existing file**, select **everything INSIDE** the extracted folder and drag it in. Verify top-level files `index.html`, `app.js`, `styles.css`, `package.json` and folders `api/`, `data/` are present.
4. Click **Commit changes**.

## K. Deploy the routine builder to Vercel

1. Visit https://vercel.com and sign in with GitHub.
2. Choose **Add New → Project**. Import the GitHub repository `loreal-routine-builder`.
3. Set **Framework Preset** to **Other**, **Root Directory** to `./`.
4. In **Environment Variables**, create `OPENAI_API_KEY` and paste your actual OpenAI API key privately. The optional `OPENAI_MODEL` can be `gpt-4.1-mini`.
5. Click **Deploy**. After the website is **Ready**, click the `.vercel.app` URL.
6. If you changed the environment variable after deploying, use Vercel **Deployments → Redeploy**.
7. Never paste the key into GitHub or the website's JavaScript. Only Vercel's secure environment variable setting.

## L. Test the routine builder and submit

1. Click **Foaming Facial Cleanser**. A selected state/checkmark and selected-product chip should appear.
2. Click the same product again to confirm it deselects.
3. Select cleanser + moisturizer + sunscreen (and optionally a serum), choose skin type/concerns, click **Generate my AI routine**.
4. The result MUST be labeled **AI-GENERATED WITH OPENAI**, not **OFFLINE PREVIEW**. The offline preview does not prove OpenAI is configured.
5. Ask `Which of my selected products should I use at night?`. Confirm the reply refers to the selection/routine.
6. Test product filters and mobile layout; open your `.vercel.app` URL in a private browser window.
7. Open the earlier `L_Oreal_Project_Submission_FILL_IN_LINKS.pdf`, replace its placeholders with your GitHub and Vercel URLs, and submit the required PDF according to that assignment's instructions.

---

# Troubleshooting: copy the exact error wording if stuck

| What you see | What it means / what to do |
|---|---|
| GitHub Pages 404 | In repository Settings > Pages select main + /(root); verify **index.html** is at the repository root. Allow Pages build to finish, then retry. |
| Site says SETUP REQUIRED | Edit Project 8 **config.js** on GitHub and insert the Cloudflare `workers.dev` URL. Commit and hard refresh. |
| Site says Origin not allowed / CORS | Cloudflare `ALLOWED_ORIGIN` must be exactly `https://YOURNAME.github.io` (no repo path, no trailing slash), then deploy the Worker. |
| Missing OPENAI_API_KEY Worker secret | Cloudflare Worker > Settings > Variables and Secrets > Add **Secret** with name `OPENAI_API_KEY`; deploy. |
| OpenAI request failed 401 / 429 | Recheck the key, API billing, rate limits, quota, and model access inside OpenAI Platform. Do NOT paste secrets into chat. |
| Chat replies about math instead of refusing | Re-test with a fresh conversation. The server-side system prompt restricts off-topic requests, but model behavior is not guaranteed 100% of the time. |
| Vercel routine builder shows OFFLINE PREVIEW | Vercel `OPENAI_API_KEY` environment variable may be missing; re-add and redeploy. Only AI-GENERATED WITH OPENAI verifies live AI. |
| GitHub repository URL instead of website link | Wrong link for Project 8 grading. Correct format ends `.github.io/loreal-project8-chatbot/` and shows the live page. |
| Teacher's PDF has blank URL | Paste your actual public GitHub Pages URL in Q1, then export the original document as PDF before upload. |

## Helpful official documentation

- GitHub Pages branch deployment: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- Cloudflare Worker dashboard: https://developers.cloudflare.com/workers/get-started/dashboard/
- Cloudflare secrets: https://developers.cloudflare.com/workers/configuration/secrets/
- OpenAI API keys: https://platform.openai.com/api-keys
- Vercel Git deploy: https://vercel.com/docs/git/vercel-for-github

## Security reminder

A public Worker URL may still be called by automated clients; an Origin allowlist is not authentication. Set an OpenAI budget, monitor usage, and consider Cloudflare rate limiting if you leave it public beyond grading. API charges are separate from ChatGPT Plus. Do not send your secret key to anyone, including ChatGPT.
