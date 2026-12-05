---
name: builder-wrapped-video
description: Turn a My Builder Wrapped page into a vertical 9:16 year-in-review video with original, beat-synced music. Use when someone wants a video, Reel or LinkedIn clip made from their Wrapped slides.
---

# Builder Wrapped video

Make a 60–70 second, 1080×1920, 30 fps video from a person's own My Builder Wrapped page, with an original music track written for it. No narration, no added text, no licensed songs.

## Before you start

1. Open the person's `PRIVACY.md` checklist and read their slide text. If anything looks confidential (customer names, internal project names, numbers they may not share), say so and ask before rendering. The video makes the content far more shareable.
2. Check that the page uses the public-safe version of the content. A video of a private draft cannot be taken back once it is posted.
3. Ask one question if it is unclear: should the video be the animated slides with music, or the person on camera with the slides as cutaways? Everything below covers the slides-with-music version. For the on-camera version, you edit footage they record; you cannot film them or create their face or voice.

## Method

### 1. Plan the timeline in bars, not seconds

Pick a tempo (for example 110 BPM) and measure everything in bars (1 bar = 4 beats). Give each slide a whole number of bars, longer for text-heavy slides and the person's biggest build. Aim for roughly 28–32 bars in total. Put every visual event (a card appearing, a wipe, a glow) on a beat, and keep the same list of times for both the music and the visuals so they cannot drift apart.

Plan three special moments:
- an opening beat drop on the cover slide,
- a slower, more dramatic section for the main build,
- a final hold on the closing slide that lets the music ring out.

### 2. Write the music yourself

Synthesize an original track with numpy and scipy (band-limited saw and square waves, noise for hats and claps, a pitched kick, sidechain ducking, whooshes, risers and bell blips on the card reveals). Use a simple four-chord loop. Build it in sections so the energy follows the story: a soft intro bar, a drop, a half-time section for the main build, a full groove, then a ring-out. Do not use or imitate an existing song.

Normalize to about -16 LUFS (`ffmpeg -af loudnorm=I=-16:TP=-1.5:LRA=11`) and check the peak. Fade out over the last 1.5 seconds.

### 3. Render the page frame by frame

Do not use Playwright's `record_video`. At a device scale factor above 1 it places the viewport in the top-left corner of the canvas, so the video comes out small and misplaced.

Instead:
- Open the page in headless Chromium at a 540×960 viewport with `device_scale_factor=2`, which gives true 1080×1920 pixels with the mobile layout.
- Hide the on-screen controls with injected CSS.
- Make the animation deterministic: on each frame call `document.getAnimations()`, pause every animation and set its `currentTime` from the video clock. Drive any scrolling from the same clock.
- Change slides by pressing the right arrow key at the planned times.
- Add effects (flash, punch zoom, slow push-in, stripe wipe, pop-in, glow, sparkles) with the Web Animations API, started at the planned times.
- Take a screenshot per frame (JPEG, quality about 96) and pipe it to ffmpeg with `-f image2pipe -framerate 30`, encoding H.264 with `-crf 16`, `-pix_fmt yuv420p` and bt709 colour tags.

Effects must never cover or distort the person's text. Send sparkles outward from corners and empty areas, not across headings.

### 4. Check it before sending

- Look at frames from every slide, and confirm the picture fills the whole canvas (check all four corners, not only sharpness).
- Confirm no sparkle or glow sits on top of text, and that long slides (such as a scrolling card list) show all their content.
- Confirm the video and music are the same length and the beats line up with the reveals.
- Report anything you could not fix, such as a few stray sparkles, plainly.

### 5. Mux and deliver

Combine video and audio with `-c:v copy -c:a aac -b:a 256k -movflags +faststart`. Export MP4, 1080×1920, 30 fps. For a LinkedIn feed, offer a 4:5 or 1:1 crop as well, since vertical video can be cropped in some views.

## Rules

- Keep the person's wording exactly. Add no captions or text overlays.
- Original music only. Say it was written for the video and that they can use it on any platform.
- Never put a real photo of someone else in the video. Use the photo in the person's own page only.
- If the person wants a real-time review of their year on camera, say plainly that the footage has to come from them; offer to edit it, add captions, cut to the slides, and mix a light music bed.
