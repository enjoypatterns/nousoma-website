# Blog profile for seo-blog-post

Read by the `seo-blog-post` skill. Facts here override the skill's general guidance.

## Site
- **What it is:** the website and blog for Nousoma, an app blocker and routine builder for body and mind on iPhone
  (iOS 26+). The app repo is `../gymnie-app` (still named Gymnie in code; the product is Nousoma).
  Product facts: `features.md` and the landing pages here; the app's `docs/PROGRESS.md` is the source of truth.
- **Positioning (from the app's welcome screen):** "Nousoma helps your phone work for you again, not against
  you: less mindless scrolling, more of what keeps your body and mind sharp." The goal is a phone that works for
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
  - The app sends anonymous usage data (Aptabase, EU), on by default, can be turned off. Don't say "no analytics" about the app.
  - Price: 7-day free trial, then Lifetime one-off. No subscription. No free tier: after the trial the app is view-only and locks pause.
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
- **Post links:** to an older post, `[text]({{ site.baseurl }}{% post_url YYYY-MM-DD-slug %})`; to one that
  may not be published yet, `{% include post-link.html slug="slug" text="Link text" %}`; to pages,
  `{{ '/app-blocker/' | relative_url }}`. Link at least one landing page from every post.
- **Scheduling:** future-dated posts go live with the daily 06:15 UTC build. Commit and push only when asked.
- **Build and preview:** see README (Docker, port 4010).
- **Reading time:** `words / 200 + 1`. Keep posts under 1,000 words.
- **Structure:** intro, `## The short version` bullet list, sections, ends with a link to a landing page.
- **Constraints:** no inline styles or JavaScript (CSP). Use the CSS classes `callout`, `card`, `grid`,
  `tint-peach|lavender|mist|butter`.
