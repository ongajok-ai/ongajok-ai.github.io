---
title: Why do AI photo edits change your face?
description: We edited a photo ten times. Here’s what happened, and how to go back to the original and ask for everything at once
date: 2027-01-02
category: trends
topic: Using AI
cover: /assets/images/en/photo-edit-drift.jpg
image: /assets/images/en/photo-edit-drift-share.jpg
minutes: 8
sources:
  - text: Zhao et al. (KAUST and Krea AI), On-Policy Self-Distillation for Multi-Turn Image Editing, preprint, September 2026
    link: See the ten-times experiment
    url: https://arxiv.org/abs/2609.35611
  - text: Lee et al., ForceEdit, preprint, December 2026
    link: See why errors pile up
    url: https://arxiv.org/abs/2612.16323
  - text: Almog et al., REED-VAE, April 2025
    link: See the image conversion study
    url: https://arxiv.org/abs/2504.18989
  - text: Wang et al., Why Do DiT Editors Drift?, preprint, May 2026
    link: See the study on the drawing step
    url: https://arxiv.org/abs/2605.08250
  - text: Qwen, Qwen-Image-3.5 announcement, December 30, 2026
    link: See the company’s announcement
    url: https://qwen.ai/blog?id=qwen-image-3.5
  - text: OpenAI, image prompting guide
    link: See how to say what to keep
    url: https://developers.openai.com/cookbook/examples/multimodal/image-gen-models-prompting-guide
  - text: OpenAI, image generation guide
    link: See the notes on editing in several turns
    url: https://developers.openai.com/api/docs/guides/image-generation
  - text: Google, Gemini image generation guide
    link: See the one-change template
    url: https://ai.google.dev/gemini-api/docs/image-generation
---

{% include photo-edit/start.html %}

{% include talk.html who="Sunny" mood="ask" text="I changed the shirt, then the background, then added glasses, and now the face is all blotchy!" %}

{% include talk.html who="Snappy" mood="wink" right=true text="I only changed what you asked for! ...Probably?" %}

Short answer: **many AI tools redraw the whole picture every time you ask for an edit.** One edit may look fine. But when you edit an edited photo, tiny mistakes pile up. If the face looks off, don’t keep going from there. **Go back to the original photo and ask for all your changes at once.**

## I only asked for a new shirt

We picture the AI cutting out the old shirt and pasting in a new one. But many AI photo editors look at the photo and draw it again from scratch on a blank page.

{% include photo-edit/redraw.html %}

So the face and the wall get redrawn, too, even though you never asked. The AI copies them very well, but not perfectly.

## Why do mistakes pile up?

When you put an edited photo back in, the AI treats it as the new original. It’s like making a copy of a copy.

{% include photo-edit/stack.html %}

Researchers at KAUST and Krea AI ran a real experiment like this. They took a photo of stuffed toys and bread and told the AI only “don’t change anything,” ten times. In both models they tested (Qwen Image Edit and OmniGen2), colors smeared and patterns appeared. These are the results for those two models. They don’t mean every AI out today does this.

## We tried it with a newer AI

{% include talk.html who="Curio" mood="ask" text="Do the newer AIs do that, too?" %}

We gave Nano Banana 3 a photo of a made-up person created by AI. Then we asked, “Give me the same photo back. Don’t change anything,” ten times. Each time, we put the new photo back in.

{% include photo-edit/cheek.html %}

It did much better than the pictures in the paper. Even after ten times, the eyes, nose, mouth, and moles are almost the same, so **it looks like the same person.** But when you zoom in on the cheek, it gets a little redder and thin stripes appear. Over the ten rounds, the color difference kept growing and never once went down.

## So go back to the original

{% include talk.html who="Steady" right=true text="If the face has changed, don’t keep editing from there." %}

There are two ways to make the same three changes.

{% include photo-edit/paths.html %}

We tested whether that’s really true. First, we made ten changes to a photo one after another, like the shirt, the wall, glasses, and a jacket. Then we went back to the original and described the final look all at once. We did that three times.

{% include photo-edit/three.html %}

The numbers tell a similar story.

{% include photo-edit/result.html %}

The three photos we edited all at once were closer to the original skin color, and we didn’t see any thin stripes.

## How to write your request

The guides from Google and OpenAI say similar things. Name exactly what to change, and say what to keep, too. OpenAI says to ask for one change at a time and to repeat what to keep every time.

1. **Ask for just one change.** You can tell right away what’s different.
2. **Say what to keep, too.** Face, hairstyle, pose, background, lighting.
3. **Say it again every time you edit.**
4. **If the face changes, go back to the original photo.** List everything you’ve changed so far, all at once.

The fourth tip is Whole Family AI’s own suggestion, based on the papers, the guides, and our test. Pick from the choices below to build your own request.

{% include photo-edit/ask.html %}

## What you leave out comes back

This is the easiest thing to miss when you go back to the original photo.

{% include photo-edit/omit.html %}

The ForceEdit paper points this out, too. If you start from the original every time, the drift stops, but things you removed come back. So check these before you paste.

- Did you list the things you removed?
- Did you list the new background and lighting?
- Did you list small things you added later, like glasses or a pin?

Put the new photo next to the original and compare the eyes, nose, mouth, and any text. Even a single edit can change things a little.

## One new AI says 100 edits are no problem

Qwen-Image-3.5 came out on December 30. The company says you can edit a photo more than 100 times and the rest will stay the same. It even shows an example of the Mona Lisa changing clothes 500 times.

But these are **examples the company picked and claims the company made.** We haven’t found any results from outside testers yet. If you’re curious about a new AI, ask it for “the same photo back” a few times with your own photo, and compare it with the original.

## What this test can’t tell you

- We used one photo, and we did the edits in a row only once per model. Other photos could turn out differently.
- Each Nano Banana 3 result was saved as a JPEG, a compressed photo. Some of the flaws come from that.
- We put in only the photo from the step before. When you edit by chatting in an app, the AI may also see earlier photos, so your results could be different.
- When we made the edits in a row with an older model, Gemini 2.5 Flash Image, the color difference after ten edits was 13.7. But it jumped the moment we asked for brighter lighting, so we can’t say it was all mistakes piling up.

**Studies tell slightly different stories about exactly where things go wrong.** An AI turns a photo into its own compressed form, edits it, and turns it back into a photo. The 2025 REED-VAE study focused on how this converting back and forth gets repeated. Another study from 2026 found that step fairly stable and saw bigger drift in the part that draws the picture.

{% include talk.html who="Snappy" mood="happy" right=true text="This time I really did change only the shirt! ...Want to check with me?" %}

{% include questions.html list="Do you still have the original of a photo you edited lately? | What has to stay the same in that photo? | When you put it next to the original, what looks different?" %}
