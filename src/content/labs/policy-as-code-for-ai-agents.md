---
title: "Policy as code for AI agents"
seoTitle: "Policy as code for AI agents: a hands-on lab"
summary: "Write the rules an agent must follow as code, test them, and watch the agent stop when it should. Build it from a starter template."
level: "Intermediate"
duration: "3 hours"
stack: ["TypeScript", "An LLM API", "A policy engine"]
prerequisites: ["Comfortable reading TypeScript", "A laptop with Node installed", "An API key for one model provider"]
builds: ["An agent that calls tools", "A policy file that allows, asks, or blocks each action", "Tests that prove the policy holds"]
starter: "policy-as-code-agent"
status: "planned"
order: 1
date: 2026-10-08
---

Agents are easy to start and hard to trust. This lab is about the second part: writing down what an agent may do, in code, so the rules are visible, testable, and reviewed like any other change.

## What you will build

You start from the starter template, which already runs an agent with a few tools. You then write a policy that decides, for each tool call, whether to **allow**, **ask a person**, or **block**, and you add tests that fail when the policy is wrong.

## How the session runs

1. A short walkthrough of the starter and the idea of policy as code.
2. You build the policy yourself, in small checkpoints, with others building beside you.
3. You break your own agent on purpose, and fix the policy.
4. You leave with a working repository you can adapt.

## Bring

A laptop, Node, and an API key for any model provider you already use.
