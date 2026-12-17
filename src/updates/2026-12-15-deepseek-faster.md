---
title: The complete DeepSeek V4.1 Flash goes from 11 to 16 tokens a second
date: 2026-12-15
summary: A better order for the reads, a drafter, and a GPU that no longer waits for every expert.
---

DeepSeek V4.1 Flash has 748 billion weights, and at 2 to 3 bits each they take 200 GB. My Mac has 48 GB, so nearly all the experts are on the SSD and the speed comes down to what is read and when.

Here's what each change gave:

| Change | Milliseconds a token | Tokens a second |
|---|---|---|
| Before | 88.1 | 11.4 |
| Reads the most useful guesses first | 80.2 | 12.5 |
| Adds DSpark, DeepSeek's small model for guessing tokens | 66.6 | 15.0 |
| Runs the experts that are in memory while the others are read | 62.2 | 16.1 |

These are averages over three recorded replies on an M5 Pro, with 16 GB of experts in memory, or 14.6 GB and the drafter. The drafter helps most where the text is easy to foresee, on free text it gains 3 to 9%.

With a smaller cache of 10 GB the whole server runs in 21 GB of memory, and it still writes 13.5 to 15 tokens a second.
