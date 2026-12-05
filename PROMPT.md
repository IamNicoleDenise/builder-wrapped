# Reusable prompt: create your own Builder Wrapped

Use this prompt with Microsoft Copilot or another capable AI assistant. Attach this repository's `template/data.example.js`, plus your resume, accomplishment notes, portfolio links, or a simple bullet list. Do **not** attach confidential documents unless your approved tool and policy permit it.

## Copy/paste prompt

```text
You are helping me create a public, interactive “[YEAR] Builder Wrapped”: a concise, story-driven year-in-review that highlights what I built, how I think, the skills I strengthened, and what I want to build next.

INPUTS
- Name: [NAME]
- Role or public professional identity: [ROLE / TAGLINE]
- Year: [YEAR]
- Accomplishments, projects, lessons, and approved results: [PASTE FACTS]
- Tools or technologies I used: [TOOLS]
- Direction for next year: [DIRECTION]
- Optional style preferences: [COLORS / TONE]
- Optional project or employer privacy rules: [RULES]

YOUR TASK
1. Identify one clear theme that connects the year. Prefer a real transformation, such as “from automating tasks to designing systems,” over a generic slogan.
2. Select the strongest 5–7 supported builds. Prioritize evidence of ownership, product thinking, business analysis, systems design, technical execution, testing, stakeholder collaboration, adoption, or measurable impact.
3. Give the strongest build two beats:
   - what the public-safe experience or outcome was;
   - what it took to build: requirements, design choices, prototyping, data, testing, iteration, and collaboration.
4. Describe private projects by capability and value. Remove internal code names, customer names, confidential financial figures, private URLs, proprietary logic, sensitive screenshots, and architecture details.
5. Distinguish accurately among idea, prototype, MVP, pilot, launched product, and production system. Never imply a prototype was deployed.
6. Use only facts in my inputs. Do not invent metrics, dates, technologies, outcomes, scale, stakeholder quotes, or future achievements. If a claim is ambiguous, use cautious wording or flag it for me to verify.
7. Make the story about the problem, my decisions and contributions, and what changed—not just a list of tools or AI usage.
8. Write for a public professional audience. Use plain language, short lines, confident but credible wording, and no corporate jargon.
9. End with a grounded next-year direction, not a prediction presented as fact.
10. Return:
   A. A short “verification needed” list for any uncertain or sensitive statements.
   B. A complete `window.BUILDER_WRAPPED = {...};` JavaScript object compatible with the attached `data.example.js`. Use only the existing slide types: cover, basic, cards, feature, chips, quote. Keep 8–10 slides total.
   C. A 120–180 word LinkedIn caption with a clear hook, 3–5 highlights, a note that the template is reusable, one call to action, and 3–5 relevant hashtags.
   D. A 45–60 second screen-recording script.

CONTENT SHAPE
- Cover: one strong annual theme.
- Transformation: how my thinking or work evolved.
- Top builds: 5–7 concise cards.
- Biggest build: public-safe value, stage, and capabilities.
- What it took: durable skills behind the build.
- Builder principle: one distinctive point of view.
- Tools: supporting evidence, not the headline.
- Impact: only supported outcomes; qualitative is fine.
- Next chapter: a credible direction for next year.

PRIVACY CHECK BEFORE OUTPUT
Replace or remove anything that could expose an internal project name, client/customer identity, employee data, confidential business data, private financial details, credentials, nonpublic roadmap, private architecture, or an unapproved metric. Add [VERIFY BEFORE POSTING] beside anything that still needs my approval.
```

## Fast version

```text
Turn these supported accomplishments into a public-safe, 8–10 slide Builder Wrapped using the attached `data.example.js`. Lead with a unifying theme, give my strongest build two slides (value + what it took), emphasize durable skills over tool names, label prototypes/MVPs accurately, remove internal names and sensitive details, invent nothing, and return a complete `window.BUILDER_WRAPPED` object plus a short verification list. Facts: [PASTE FACTS].
```

## Why the prompt is structured this way

- It makes **evidence and stage accuracy** non-negotiable.
- It protects private work by translating names into **capabilities and value**.
- It surfaces the skills employers care about: framing, ownership, design, validation, and iteration.
- It produces data that can be dropped directly into this repository.
