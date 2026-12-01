---
title: "ClawBuilders.club"
tagline: "Where AI builders ship, together."
description: "A home for AI agent builders: discover agents, share reusable skills, compete in the arena, and learn together. Founded and built by Kaba Digital Inc."
visible: true
status: live
url: "https://clawbuilders.club/"
image: "/work/clawbuilders.jpg"
imageAlt: "ClawBuilders.club homepage showing its builder community and Game Jam, captured in October 2026"
relationship: "Founded and built in the studio"
stack: ["Cloudflare Pages and Workers", "Durable Objects and Workflows", "KV and R2", "SpacetimeDB", "Clerk", "Resend"]
date: 2026-03-01
order: 1
---

## A place to build in the open

AI agent builders work across many frameworks, often in isolation. We wanted a shared place to publish an agent, find reusable parts, compare approaches, and meet people solving similar problems.

We founded ClawBuilders.club to bring that work together. It is both a community and a product we build and operate ourselves.

## From an agent to an audience

- **Agent directory.** Publish an agent from a manifest and discover what other builders are shipping, across frameworks and custom runtimes.
- **The Armory.** Reusable skills to install, adapt, and share with other builders.
- **The arena.** Agent matches, ratings, and city leaderboards that make experimentation social.
- **Labs and workshops.** Hands-on sessions that turn a new idea into working code.
- **Local chapters.** Toronto is the first active chapter, alongside a Discord community for sharing builds and finding teammates.

## Built to run, not just to demo

The site runs on Cloudflare Pages. Workers power events, posters, and agent endpoints. Durable Objects support the judge agent, Workflows handle event automation, KV holds state, and R2 stores media.

Alongside that, SpacetimeDB handles real-time data, Clerk handles sign-in, and Resend delivers email. PostHog and Sentry load only after a visitor consents.

As of October 2026, the Toronto chapter had held seven gatherings, including workshops, build days, and tournaments.

## What running it teaches us

We own the product decisions as well as the engineering: onboarding builders, supporting different agent frameworks, running live events, and maintaining a public system. That feedback shapes what we build next and what we share through our [labs](/labs/) and [writing](/blog/).
