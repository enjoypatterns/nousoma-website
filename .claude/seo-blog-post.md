# Blog profile for seo-blog-post

Read by the `seo-blog-post` skill. Facts here override the skill's general guidance.

## Site
- **What it is:** the website and blog for Nousoma, an app blocker and routine builder for body and mind on iPhone
  (iOS 26+). The app repo is `../gymnie-app` (still named Gymnie in code; the product is Nousoma).
  Product facts: `features.md` and the landing pages here; the app's `docs/PROGRESS.md` is the source of truth.
- **Positioning (from the app's welcome screen, as of 2026-12-13):** "Nousoma helps your phone work for you
  again: less mindless scrolling, more of what keeps your body and mind sharp." ("not against you" was dropped
  from the app on 2026-12-13; the site's own copy still has it.) The goal is a phone that works for
  you; the two main tools are the app locker and the routine builder (the user's call, 2026-12-13), and the
  body, mind and calm tasks are what goes in them. Lead with the goal, not with "coach".
- **Audience:** adults who want to scroll less and move, learn and breathe more. Calm, grown-up tone,
  no mascot, no hype.
- **Never:** health claims ("cures", "reverses brain rot", "boosts IQ"). Say "helps you build better habits".
  Exercise and breathing posts end with a short safety callout.
- **Facts that are easy to get wrong:**
  - Unlock tasks are one body task (squats, push-ups, lunges, jumping jacks, high knees, plank, wall sit),
    one mind task (mental math, memory sequence, Stroop, Schulte, flashcards, chess puzzle, box breathing)
    or an optional routine. The read and quiz is not an unlock task.
  - Reps are counted only by the camera; there is no manual count. Video is never recorded.
  - Emergency unlock exists only on "Unlock with a task" locks; "Fully locked" has none.
  - Setup sorts apps into two groups (since 2026-12-13): **off-limits**, a fixed daily time shared by all of
    them (none by default) that no task, routine or emergency unlock extends; and **in moderation**, a shared
    daily time that a task or a routine tops up.
  - The app sends anonymous usage data (Aptabase, EU), on by default, can be turned off. Don't say "no analytics" about the app.
  - A wake-up alarm runs one task (set up in full: reps, length, difficulty) or a routine (since 2026-12-13).
  - Wake-up alarms (since 2026-12-09): with any exercise in the routine or task, it never snoozes. Stop brings it
    back in 2 s, in the app it rings until every exercise step is done, then the rest runs quietly. Without exercise,
    it rings until the routine is *finished*: stopping it, leaving the app or 2 minutes idle brings it back in 10 s
    (for up to an hour). Either way the only other way out is turning the alarm off. Exercise steps can't be skipped.
  - Routine builder path: Practice › Routines › Manage › + › Build your own (or From a template). Alarms:
    Schedule › Alarms › Add an alarm. "Unlock with" options are shared by all "Unlock with a task" locks.
  - Price: NOT DECIDED (2026-12-13). Pricing is hidden on the site: never mention a price, trial, Lifetime,
    subscription or "free" in posts, and don't link /pricing/ (unpublished).
- **Generator:** Jekyll 3.10 (GitHub Pages). Posts are `_posts/YYYY-MM-DD-slug.md`; URLs `/blog/YYYY/MM/slug/`.
- **Front matter:**
  ```yaml
  title: "..."
  description: >-
    150–160 characters.
  tags: [habits, screen time, body, calm, breathing, research, how-to]   # reuse existing tags
  ```
  Optional `image:` (path, width 1200, height 630, alt) for a post's own social preview; otherwise
  `og-image.png`. `jekyll-seo-tag` makes the meta tags; don't add them by hand.
- **In the app (opt-in):** a post also appears inside the iPhone app only when its front matter has
  `app: true`. The seo-blog-post-humanised skill asks about this every time (step 9), and then asks for the post's
  call to action: one button at the end of the post (and on its card in the Blog tab). Pick the one that matches
  what the reader should do next, or none:
  - `app_task: <task>`: "Try it now: <task>", starts that task. Only when the post is about that task.
  - `app_action: buildRoutine`: "Build a routine", opens the routines and their templates (Morning wake-up,
    Desk break...). For posts about routines and habits.
  - `app_action: limitApps`: "Set a daily time limit", opens Schedule › App locks. For posts about screen time,
    scrolling or particular apps.
  Use one field, not both (`app_task` wins). App versions from before 2026-12-16 ignore `app_action`.
  Task names (exact spelling): body `pushUps`, `squats`, `jumpingJacks`, `plank`, `wallSit`, `lunges`,
  `highKnees`, `steps`, `stretchRoutine`, `intervalTimer`, `comboSquatMath`; mind `readingQuiz`, `mentalMath`,
  `memorySequence`, `stroop`, `schulte`, `flashcards`, `chessPuzzle`, `explainItBack`; calm `breathing`,
  `focusTimer`, `journal`. They're the app's `TaskKind` raw values (`nousoma://task/<task>`).
- **Post links:** to an older post, `[text]({{ site.baseurl }}{% post_url YYYY-MM-DD-slug %})`; to one that
  may not be published yet, `{% include post-link.html slug="slug" text="Link text" %}`; to pages,
  `{{ '/app-blocker/' | relative_url }}`. Link at least one landing page from every post.
- **Scheduling:** future-dated posts go live with the daily 06:15 UTC build. Commit and push only when asked.
- **Build and preview:** see README (Docker, port 4010).
- **Reading time:** `words / 200 + 1`. Keep posts under 1,000 words.
- **Structure:** intro, `## The short version` bullet list, sections, ends with a link to a landing page.
- **Constraints:** no inline styles or JavaScript (CSP). Use the CSS classes `callout`, `card`, `grid`,
  `tint-peach|lavender|mist|butter`.

## Visual style (image prompts)
- **Watercolour, like the app icon** (`../gymnie-app/App/Assets.xcassets/AppIcon.appiconset/AppIcon.png`, also
  `assets/images/watercolour.jpg`): loose wet-on-wet washes, no ink outlines, soft feathered edges with slightly
  darker rims where the pigment dried, visible cold-press paper grain, lots of bare warm-white paper.
- **Two pigments carry it:** honey/ochre gold (body, Soma, about #E8B45A–#F3BA60) and soft blue-violet lavender
  (mind, Nous, about #9C93D3–#B7B0E3). Where they overlap they blend into a muted grey-violet with one small
  deep indigo bloom (#2E2A45). Pale peach (#F8D9A0) and butter (#FBEBCB) for light; paper #F7F5F0.
- People and objects are suggested by a few washes and a faint pencil underdrawing: simple shapes, little fine
  detail, faces barely indicated. No heavy ink outlines.
- **White space (the user's call, 2026-12-13):** a vignette. The painted scene fills about 80% of the width and
  85% of the height, centred, and its edges dissolve into a band of bare paper (about 8–12% of the frame) on
  every side. Not a small motif floating in empty paper, and not painted edge to edge.
  Reference: `assets/blog/morning-push-ups-before-phone.webp` (the first post image the user approved).
- Every prompt: no text, numbers or clock digits, no device brands or app screens, 16:9 with the subject centred.
