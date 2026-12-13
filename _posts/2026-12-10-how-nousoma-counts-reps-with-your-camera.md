---
title: "How the camera rep counter counts push-ups and squats"
description: >-
  How Nousoma's camera rep counter works: on-device body-pose detection that
  records nothing, where to put your phone, and which reps count.
tags: [body, how it works, privacy]
app: true
app_task: squats
image:
  path: /assets/blog/push-ups-counted-by-phone-camera-social.jpg
  width: 1200
  height: 630
  alt: "Watercolour illustration of a man doing a push-up on a rug in his living room, facing a phone propped against a mug, with soft dots of colour marking his joints."
---

Every app that lets you unlock your phone with exercise has the same weak spot: if you can type "10" and tap Done, the squats are optional. So Nousoma doesn't have a "count it myself" button. Reps and holds are counted by the camera, or not at all.

That only works if the counting is fair, private and forgiving of small rooms.

<figure>
  <img src="{{ '/assets/blog/push-ups-counted-by-phone-camera.webp' | relative_url }}" width="1344" height="756" alt="Watercolour illustration of a man doing a push-up on a rug in his living room, facing a phone propped against a mug on the floor. Soft lavender dots mark his shoulder, elbow, wrist, hip and knee, the joints the camera follows.">
</figure>

## The short version

- Apple's **Vision** framework finds your joints in each camera frame, **on your iPhone**.
- Nousoma measures angles and heights, like how far your knees bend, and counts a rep each time you go **down and back up**.
- Frames are processed **in memory and thrown away**. Nothing is recorded, saved or uploaded.
- It counts **in good faith**: reps a little short of full depth count; barely moving doesn't.

## How the camera finds your body

When you start a camera exercise, Nousoma asks iOS for live video and hands each frame to Vision's body-pose detector. Vision returns the positions of your joints, such as shoulders, elbows, hips, knees and ankles, each with a confidence score.

Nousoma ignores joints Vision isn't sure about and smooths the rest, so one shaky frame can't add or lose a rep. If a joint it needs is out of view, it tells you, for example that it can't see your knees.

All of this happens on your iPhone. There's no server to send video to, and the frames are gone as soon as they're measured.

## How a rep is counted

A rep is a journey: down, then back up. Each exercise has a small set of rules, a *state machine*, describing that journey.

For a **squat**, Nousoma watches your knee angle and how far your hips drop. When your knees bend far enough, you're "down". When you stand back up, the rep counts.

For a **push-up**, it watches your elbows and how close your shoulders come to the floor. If you face the phone, where elbows are hard to see, it watches your shoulders drop instead, and checks they drop much further than your hands. That way, a squat in front of the phone can't pass as a push-up.

**Planks and wall sits** are timed rather than counted: the clock runs while your body stays straight, or your thighs stay level, and pauses if you drop out of position.

## Which reps count

Early versions were strict, and it showed. People with little floor space, or doing reps close to the phone, lost reps they had honestly done.

So the counter now counts in good faith. It was tuned against real recordings:

- Reps **a little short of full depth** count. A squat doesn't need to reach parallel.
- Reps **facing the phone** and **close to it** count, even with your feet out of view.
- **Knee push-ups** count.
- **Barely moving, nodding, arm curls and standing up straight** don't, and neither do reps too fast to be real.

If you did the work, you should get the rep.

## Where to put your phone

1. **Lean it against something** on the floor or a low shelf, screen facing you.
2. **Step back** a couple of metres, so your whole body fits in the picture.
3. **Side-on is best** for push-ups and squats; facing the phone works too.
4. **Light from the front or side** helps. A bright window behind you makes you a silhouette.

Every camera exercise opens with a short looping figure showing the movement, while the camera warms up behind it. Tap *I'm ready*, wait for the 3-2-1, and go. Each rep plays a soft pop, and the rep that reaches your target plays a chime.

<div class="callout"><p><strong>Look after yourself.</strong> Stop if anything hurts or you feel dizzy, and leave space around you. If you have a health condition, check with a doctor before you start.</p></div>

## Why no manual count

It's tempting to add a button for when the camera can't see you. We tried it, and it turned every workout into a tap. If your phone is locking Instagram behind ten squats, the squats have to be real for it to mean anything.

If you'd rather not use the camera at all, that's fine: mind tasks like [mental math or a chess puzzle]({{ '/brain-training/' | relative_url }}), and [box breathing]({{ '/breathing-and-focus/' | relative_url }}), can open locks too.

## What happens to the reps

Your reps fill the **Soma** meter, earn XP and keep your streak going. Verified reps go to a Game Center leaderboard, and, if you turn on Apple Health, each session is saved there as a workout.

See the full list of exercises on the [rep counter page]({{ '/camera-rep-counter/' | relative_url }}), or read [how app locks work]({{ '/app-blocker/' | relative_url }}).
