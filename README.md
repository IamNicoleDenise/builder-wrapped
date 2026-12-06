# 🎧 My Builder Wrapped

**Your year. Your projects. Your story.**

My Builder Wrapped is a reusable, interactive year-in-review for people who build: developers, analysts, designers, operators, researchers, founders, educators, and makers. It turns a list of accomplishments into a short, swipeable story while keeping privacy, accuracy, and project maturity visible.

![My Builder Wrapped fictional demo](assets/demo-preview.png)

▶️ **Watch the walkthrough:** [My 2026 Builder Wrapped on YouTube](https://youtu.be/NrxpVzUayZ0)

## Live demo

Open `index.html` locally or publish the repository with GitHub Pages. The included **Jordan Lee** experience is fictional and exists only to demonstrate the format.

### Controls

- Next/Back buttons
- Left/Right arrow keys, Page Up/Page Down, Home/End
- Swipe on touch screens
- Deep-link to a slide with `#1`, `#2`, and so on
- Reduced-motion support follows the operating-system setting

## Create yours in five steps

1. **Fork or download** this repository.
2. Copy `template/data.example.js` over `data.js`.
3. Put a public-safe image in `assets/` and update `person.photo`.
4. Edit the story manually or use the reusable prompt in [`PROMPT.md`](PROMPT.md).
5. Run the privacy checklist in [`PRIVACY.md`](PRIVACY.md), then publish.

No build system or dependencies are required.

## Preview locally

From the repository folder:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Publish with GitHub Pages

1. Push the files to a GitHub repository.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select your main branch and `/ (root)`, then save.
5. Add the generated Pages URL to the repository’s **About** section.

If your organization restricts public repositories or Pages, publish only in an approved location.

## Customize

The content lives in `data.js`; the interaction lives in `app.js`; the visual system lives in `styles.css`.

Supported slide types:

| Type | Best for |
|---|---|
| `cover` | Name, annual theme, image, professional identity |
| `basic` | Transformation or single idea |
| `cards` | Projects, builds, or impact patterns |
| `feature` | A major build and its capabilities |
| `chips` | Skills, tools, methods, or themes |
| `quote` | A builder principle or closing statement |

See [`CUSTOMIZE.md`](CUSTOMIZE.md) for the data model and practical editing guidance.

## Make a video of it

Want to share your Wrapped as a vertical video with original music, or record yourself talking through it? See [`docs/MAKE-A-VIDEO.md`](docs/MAKE-A-VIDEO.md). There is also a Claude skill in [`skills/builder-wrapped-video`](skills/builder-wrapped-video/SKILL.md) that makes the video for you.

## Responsible sharing

A strong public story does not require exposing private work. Describe a confidential project by its problem, your contribution, capability, maturity, and approved impact—not its internal name or sensitive implementation details. See [`PRIVACY.md`](PRIVACY.md).

## Repository map

```text
.
├── index.html                 # App shell
├── data.js                    # Fictional demo content
├── app.js                     # Rendering + navigation
├── styles.css                 # Visual system + responsive styles
├── PROMPT.md                  # Reusable AI prompt
├── CUSTOMIZE.md               # Data and design guide
├── PRIVACY.md                 # Public-sharing checklist
├── LICENSE
├── docs/
│   └── MAKE-A-VIDEO.md        # Two ways to turn your Wrapped into a video
├── skills/
│   └── builder-wrapped-video/
│       └── SKILL.md           # Claude skill: slides + original music → 9:16 video
├── assets/
│   ├── avatar.svg             # Fictional placeholder
│   ├── demo-preview.png       # Screenshot used in this README
│   └── social-preview.svg     # Repository/social preview
└── template/
    └── data.example.js        # Copy this to start your own
```

## Credits and naming

This is an independent open template inspired by the broad “year wrapped” storytelling format. It is not affiliated with or endorsed by Spotify.

## License

MIT — see [`LICENSE`](LICENSE). Your personal content and photos remain yours.
