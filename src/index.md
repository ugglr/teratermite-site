---
description: TeraTermite is an inference engine that runs language models larger than your Mac's memory, by reading their experts from the SSD.
---
{% from "line.njk" import line %}

# A trillion weights, one bite at a time

TeraTermite runs language models larger than your Mac's memory. It is an inference engine for Apple silicon, made for mixture-of-experts models, where each token uses only a small part of the weights: the part that every token needs stays in memory, and the rest is read from the SSD as it is chosen.

<img class="hero" src="/assets/hero.webp" width="860" height="522" alt="A mechanical termite with glowing eyes and circuits in its shell, standing on a small silver computer.">

<dl class="figures">
<div><dt>DeepSeek V4.1 Flash</dt><dd>13.5 to 15 <small>tokens a second</small></dd><p>748 billion weights, in 21 GB of memory</p></div>
<div><dt>Kimi K2.5</dt><dd>3.1 to 3.5 <small>tokens a second</small></dd><p>1.03 trillion weights, in 22.1 GB of memory</p></div>
<div><dt>Qwen4 35B-A3B</dt><dd>105 <small>tokens a second</small></dd><p>writing code, where Ollama writes 74 on the same Mac</p></div>
</dl>

All measured on a MacBook Pro with an M5 Pro and 48 GB. [The benchmarks](/benchmarks/) say how.

## Nobody can ban your Mac

What if Anthropic or OpenAI banned you and it became final? The only way forward would be local AI, and here is my take on that:

My bro math is saying that a 1T param model at 4(ish) bits will be the local AI coding workhorse professionals will need. At the current RAM prices that is extremely expensive hardware, and the 1T models that exists are not good enough yet.

However, looking at the leap Qwen4 35B just did, I think the road to 1T is a mission well worth working on. We are at the mercy of the AI companies, and when they decide to ban they won't even tell you a reason. They can say anything vague and you cannot do anything about it. Zip. Nada. You are done.

Let's not even think about all the context you've built up over the years, are you ready to start from scratch again?

So, let's hear it, what is your AI contingency plan?

Carl-W

## Progress

{{ progress.charts[0].title }}

{{ line(progress.charts[0]) }}

[All progress](/progress/)

## What it does

- Serves the OpenAI and Anthropic APIs on your own Mac, so OpenCode and Claude Code can use it.
- Reads the next layers' experts ahead while the GPU works on the current one.
- Guesses several tokens at a time and keeps only those that the model would have written itself.
- Checks its GPU code against a slow and simple CPU version of each model.

## Latest updates

{% include "latest.njk" %}
