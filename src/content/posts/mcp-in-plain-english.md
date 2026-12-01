---
title: "MCP in plain English"
seoTitle: "What is MCP? A plain-English guide"
description: "What the Model Context Protocol is, what problem it solves, and how a small MCP server works. A beginner-friendly guide before the lab."
date: 2026-10-08
category: "Concepts"
---

If you have used an AI assistant that can read your files, search a database, or call an API, there is a good chance a standard called the **Model Context Protocol (MCP)** was involved somewhere. This guide explains it without jargon.

## The problem it solves

Every AI app needs to connect to tools and data. Without a standard, each app builds its own connection for each tool. MCP is an open standard for how an AI application and a tool talk to each other, so one tool can work with many applications.

## The three pieces

- **A client**, which is the AI application (an assistant or an agent).
- **A server**, which exposes things the client can use. A server is a small program.
- **Tools, resources, and prompts**, which are what the server offers: actions to run, data to read, and reusable instructions.

## What a tiny server looks like

A minimal MCP server describes one tool, with a name, a plain description, and the inputs it accepts, and then runs code when the client calls it. That is enough to give an assistant a new ability, such as looking up a record or running a check.

## Things to keep in mind

- A tool is a capability. Give each one the least access it needs.
- Treat anything a tool returns as untrusted text. It can contain instructions meant to mislead a model.
- Log tool calls, so you can see what the assistant did.

For the exact details and current specification, read the official [MCP documentation](https://modelcontextprotocol.io/). To build one yourself, see the [AI-assisted engineering lab](/labs/ai-assisted-engineering/).
