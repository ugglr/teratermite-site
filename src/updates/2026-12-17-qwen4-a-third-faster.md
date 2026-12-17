---
title: Qwen4 replies are a third faster in the server
date: 2026-12-17
summary: Code goes from 68 to 91 tokens a second when the model's lookup table is not in memory, mostly by waiting less for the SSD.
---

Qwen4 looks up rows in an 11.5 GB table for every token, and TeraTermite leaves that table on the SSD. When the rows are not in memory each lookup makes the model wait, so now the engine asks for all the rows it needs at once, before it uses them.

I made two smaller changes as well. Sampling skips the parts of the output that cannot hold a likely token, and the drafter looks for its guesses among the 65,536 most common tokens, unless the recent text has many rarer ones.

| Reply of 400 tokens | Before | After |
|---|---|---|
| Code | 68.0 | 91.3 |
| Prose | 61.4 | 83.2 |
| Swedish | 59.2 | 79.9 |

Tokens a second on an M5 Pro, from 4debf87 to 250136f, with the model's own MTP head as the drafter and the table's rows removed from memory before each reply. Each number is the mean of 4 replies.
