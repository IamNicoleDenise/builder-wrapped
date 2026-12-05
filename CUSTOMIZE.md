# Customize the experience

## 1. Edit `data.js`

The app reads a single global object:

```js
window.BUILDER_WRAPPED = {
  year: 2026,
  person: { name: "Your Name", tagline: "Skill · Skill · Skill", photo: "assets/photo.jpg" },
  theme: { violet: "#6d28d9", lime: "#d9ff5a", coral: "#ff6f61", pink: "#ff72c6", navy: "#160d32", sky: "#71d9ff" },
  slides: [ /* 8–10 slide objects */ ]
};
```

Use `\n` in a title to force a line break. All text is escaped before rendering.

## 2. Choose the right slide type

- **Cover:** `title`, `body`; automatically uses the person name, image, year, and tagline.
- **Basic:** `eyebrow`, `title`, `body`.
- **Cards:** `items: [{title, text, style}]`; optional styles are `lime`, `pink`, and `dark`.
- **Feature:** `body`, `badge`, `items: ["..."]`.
- **Chips:** `items: ["..."]`, optional `note`.
- **Quote:** one large point of view in `title`, supporting line in `body`.

Every slide also accepts `theme`: `hero`, `cream`, `lime`, `coral`, `violet`, `dark`, `sky`, or `pink`.

## 3. Tell a story, not a tool inventory

A useful order is:

1. One annual theme
2. How your work or thinking evolved
3. Selected builds
4. Strongest build: value and maturity
5. Strongest build: work and skills behind it
6. Builder principle
7. Tools as evidence
8. Supported impact
9. Next chapter

## 4. Improve the skill signal

For each major build, answer:

- What problem did I recognize?
- What did I personally own or contribute?
- What choices or tradeoffs did I make?
- How did I validate or improve it?
- What changed or became possible?
- What is its honest maturity: concept, prototype, MVP, pilot, launched, or production?

## 5. Image guidance

- Use an image you own or are allowed to publish.
- A square crop works best.
- Compress large photos before committing them.
- Never use a screenshot containing private company data.
- Update `assets/social-preview.svg` with your own name or theme if desired.

## 6. Accessibility and readability

- Keep one main message per slide.
- Prefer 5–7 cards rather than dense paragraphs.
- Keep card descriptions to one or two short sentences.
- Check color contrast after changing the theme.
- Test keyboard, touch, and reduced-motion behavior.
