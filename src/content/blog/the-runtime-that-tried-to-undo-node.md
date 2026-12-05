---
title: "The runtime that tried to undo Node"
date: "2026-12-05"
description: "Ryan Dahl spent eight years trying to build a better Node."
tags: ["web", "tools"]
---

Today I found out that Deno is ending active development of its runtime.
The announcement went out on October 9, so I'm two months late to the
party. It still caught me off guard.

![Deno](/blog/deno.svg "760x341")

The short version: the whole Deno team is joining Cloudflare. The runtime
gets one more year of bug fixes and security updates, and after that the
team stops working on it.

## Node with TypeScript

For me, Deno was mostly Node.js with TypeScript built in. I'm
[not a fan of TypeScript](/blog/the-cost-of-types), but I did appreciate
how much faster a project got running on Deno than on Node with a separate
build step.

That was a head start, not a moat. Since Node 23.6 in January 2025, Node
strips TypeScript types by default and runs `.ts` files directly.

## Eight years in five dates

- **June 2018** — At JSConf EU in Berlin, Ryan Dahl gives "10 Things I
  Regret About Node.js" and introduces Deno.
- **May 2020** — Deno 1.0.
- **November 2022** — Deno 1.28 stabilizes npm support.
- **October 2024** — Deno 2 makes compatibility with Node and npm its
  headline.
- **October 2026** —
  [Deno is joining Cloudflare](https://deno.com/blog/cloudflare). Deno
  Deploy is scheduled to shut down six months later. The runtime stays open
  source and anyone is welcome to continue it.

## The other way round

My interpretation is that Deno made a strategic mistake: it tried to
replace the runtime and the ecosystem at the same time. By Deno 2,
compatibility with the ecosystem it set out to replace had become its main
selling point.

Bun went the other way. It kept npm, `node_modules` and the Node APIs and
put its effort into the runtime and tooling underneath — the package
manager, test runner and bundler ship in the same binary. I've never used
Bun and never felt the pull to, but the strategy is easy to read: don't ask
anyone to leave the ecosystem.

![What each runtime replaced](/blog/deno-vs-bun.svg "760x272")

How much any of this weighed on the decision to join Cloudflare is
impossible to say from the outside. In the announcement, Dahl writes that
users wanted Deno's improvements while "continuing to plug into the
existing JS ecosystem." That fits my reading. It doesn't prove it.

## Seventeen years later

Even at the height of the Deno hype, I never thought about replacing Node.

History has a dry sense of humor here. Ryan Dahl created Node.js in 2009,
stood on a stage nine years later to list its mistakes and spent the next
eight building something better. Node is still here.

It outlived its creator's regrets.
