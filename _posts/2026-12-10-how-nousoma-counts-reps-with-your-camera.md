---
title: "How Nousoma counts push-ups and squats with your iPhone camera"
description: >-
  Nousoma counts reps with on-device body-pose detection and records nothing.
  Here's how it works, where to put your phone, and why it counts in good faith.
tags: [body, how it works, privacy]
---

Every app that lets you unlock your phone with exercise has the same weak spot: if you can type "10" and tap Done, the squats are optional. So Nousoma doesn't have a "count it myself" button. Reps and holds are counted by the camera, or not at all.

That only works if the counting is fair, private and forgiving of real rooms. Here's how it works.

## The short version

- Apple's **Vision** framework finds your joints in each camera frame, **on your iPhone**.
- Nousoma measures angles and heights, like how far your knees bend, and counts a rep each time you go **down and back up**.
- Frames are processed **in memory and thrown away**. Nothing is recorded, saved or uploaded.
- It counts **in good faith**: reps a little short of full depth count; barely moving doesn't.

## From pixels to a skeleton

When you start a camera exercise, Nousoma asks iOS for live video and hands each frame to Vision's body-pose detector. Vision returns the positions of your joints, such as shoulders, elbows, hips, knees and ankles, each with a confidence score.

Nousoma ignores joints Vision isn't sure about and smooths the rest, so one shaky frame can't add or lose a rep. If a joint it needs is out of view, it tells you, for example that it can't see your knees.

All of this happens on your iPhone. There's no server to send video to, and the frames are gone as soon as they're measured.

## From a skeleton to a rep

A rep is a journey: down, then back up. Each exercise has a small set of rules, a *state machine*, describing that journey.

For a **squat**, Nousoma watches your knee angle and how far your hips drop. When your knees bend far enough, you're "down". When you stand back up, the rep counts.

For a **push-up**, it watches your elbows and how close your shoulders come to the floor. If you face the phone, where elbows are hard to see, it watches your shoulders drop instead, and checks they drop much further than your hands. That way, a squat in front of the phone can't pass as a push-up.

**Planks and wall sits** are timed rather than counted: the clock runs while your body stays straight, or your thighs stay level, and pauses if you drop out of position.

## Built for real rooms

Early versions were strict, and it showed. People with little floor space, or doing reps close to the phone, lost reps they had honestly done.

So the counter now counts in good faith. It was tuned against real recordings:

- Reps **a little short of full depth** count. A squat doesn't need to reach parallel.
- Reps **facing the phone** and **close to it** count, even with your feet out of view.
- **Knee push-ups** count.
- **Barely moving, nodding, arm curls and standing up straight** don't, and neither do reps too fast to be real.

It's a coach, not a judge at a competition. The aim is that if you did the work, you get the rep.

## Where to put your phone

1. **Lean it against something** on the floor or a low shelf, screen facing you.
2. **Step back** a couple of metres, so your whole body fits in the picture.
3. **Side-on is best** for push-ups and squats; facing the phone works too.
4. **Light from the front or side** helps. A bright window behind you makes you a silhouette.

Every camera exercise opens with a short looping figure showing the movement, while the camera warms up behind it. Tap *I'm ready*, wait for the 3-2-1, and go. Each rep plays a soft pop, and the rep that reaches your target plays a chime.

<div class="callout"><p><strong>Look after yourself.</strong> Stop if anything hurts or you feel dizzy, and leave space around you. If you have a health condition, check with a doctor before you start.</p></div>

## Why no manual count

It's tempting to add a button for when the camera can't see you. We tried it, and it turned every workout into a tap. If your phone is locking Instagram behind ten squats, the squats have to be real for it to mean anything.

If you'd rather not use the camera at all, that's fine: mind tasks like mental math or a chess puzzle, and box breathing, can open locks too.

## What happens to the reps

Your reps fill the **Soma** meter, earn XP and keep your streak going. Verified reps go to a Game Center leaderboard, and, if you turn on Apple Health, each session is saved there as a workout. The video never is.

See the full list of exercises on the [rep counter page]({{ '/camera-rep-counter/' | relative_url }}), or read [how app locks work]({{ '/app-blocker/' | relative_url }}).
