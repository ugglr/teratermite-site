---
title: Qwen4 passes all 20 hidden tests as a local coding agent
date: 2026-12-17
summary: Three real jobs in OpenCode took 18.4 minutes on the Mac. Claude Sonnet 5.5 needed 2.6.
---

I gave Qwen4 35B-A3B three jobs in OpenCode, running on TeraTermite: find and fix planted bugs in a small Python bookkeeping project, add date options to it, and add currencies. The work is graded by 20 tests that the model never saw, and it passed all of them! The jobs took 3.1, 5.5 and 9.8 minutes.

Claude Sonnet 5.5 and Opus 5.5 also passed all 20 in the same setup, in 2.6 and 3.4 minutes for the three jobs together. Most of the difference is in how much Qwen4 writes: about 95,000 tokens where Sonnet wrote 21,000, and some 84% of them were thinking. It wrote them at 89.5 tokens a second.

So a model on a laptop can finish this kind of work by itself, harder jobs are next.

[The table is on the benchmarks page.](/benchmarks/#agent-jobs)
