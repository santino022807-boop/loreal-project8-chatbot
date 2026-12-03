# Project 8 - Written Answers (draft for your course submission)

**IMPORTANT:** The assignment requires your actual PUBLIC GitHub Pages website URL, not the GitHub code repository URL. Replace the placeholder after you deploy and personally test the live AI response. Review the first-person drafts below to ensure they reflect the work you performed and can explain.

## 1. Paste your project's URL here

`https://YOUR-GITHUB-USERNAME.github.io/loreal-project8-chatbot/`

*Replace YOUR-GITHUB-USERNAME with your exact GitHub username. Open the link in a private browser tab and check that it works.*

## 1B. Did you do any of the LevelUps?

Yes. I implemented all three LevelUp features (25 possible bonus points): **Maintain Conversation History (10 pts)** - the chatbot remembers earlier turns and preferences during the session; **Display User Question (5 pts)** - the latest user question appears immediately above the conversation and updates with each new question; and **Chat Conversation UI (10 pts)** - user and assistant messages appear in clearly distinct, accessible bubbles.

## 2. Reflection: effort, problem-solving, and surprises (10 pts)

The most demanding part of this project was connecting the chat interface to AI while keeping the API key private. I separated the application into a public GitHub Pages website and a Cloudflare Worker that calls OpenAI's Chat Completions API on the server. The key is stored as a Cloudflare secret rather than in browser JavaScript. I also handled browser origin permissions, input validation, loading and error messages, and conversation history so follow-up questions could use earlier context. I tested the Worker logic with simulated OpenAI responses and checked the interface at desktop and mobile sizes. What surprised me most was how much goes into a trustworthy AI interface beyond generating text: protecting credentials, setting the assistant's scope, designing a clear interface, and responding gracefully when services are unavailable. I would use these lessons again in any customer-facing AI project.

## 3. Recruiter/networking talking points (10 pts)

- I built a responsive, L'Oréal-inspired beauty advisor using HTML, CSS, and JavaScript.
- The chatbot helps users explore skincare, makeup, haircare and fragrance, and offers tailored beauty routines.
- I integrated OpenAI through a Cloudflare Worker so private API credentials are never exposed in the browser.
- I added multi-turn memory, a latest-question display, and conversation-style chat bubbles for a better user experience.
- I tested both the visual layout and the API integration logic, balancing creativity, accessibility, reliability, and security.

## 4. What I would highlight to a L'Oréal recruiter (10 pts)

I would highlight how the chatbot combines L'Oréal's beauty focus with practical, customer-first technology. The design uses a refined black, cream, and champagne palette, strong typography, and a clean editorial layout, creating a premium beauty experience. Four discovery categories - skincare, makeup, haircare, and fragrance - make the chatbot approachable even for someone who is not sure what to ask. Technically, I built a responsive interface, connected it to AI through a secure Cloudflare Worker, added conversational context, and guided the assistant to stay focused on beauty-related questions. The project demonstrates that I can translate a brand's identity into a useful digital experience while considering privacy, usability, and real-world technical limitations. I would explain how I designed it, tested it, and what I would improve next, such as integrating an official live product catalog.

## Before you submit

- [ ] Replace the placeholder URL with your LIVE public website link.
- [ ] Confirm AI responds after the Worker key and URL are configured; the site should NOT show SETUP REQUIRED.
- [ ] Ask your chatbot a follow-up memory question and an unrelated question.
- [ ] Open the site in a private/incognito window and a mobile-sized browser.
- [ ] Edit these first-person reflections so they accurately reflect the steps you completed.
- [ ] Download the filled assignment as a PDF and upload that PDF to your course, not just a repo URL.
