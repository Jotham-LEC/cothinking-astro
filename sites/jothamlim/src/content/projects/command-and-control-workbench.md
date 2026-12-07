---
title: AI marketing workbench
description: Where I work with an AI agent to produce a marketing department's reports, press kits and campaigns.
date: 2026-09-23
updated: 2026-12-07
category: marketing-systems
order: 1
role: Design and development
client: A B2B market-intelligence company
ai: assisted
---

A workspace where I sit with an AI agent to plan and produce marketing. The department I run is small, and this is how it puts out the work of a larger one: industry reports, press kits, client documents and whole campaigns, such as [[PDRN skincare in China]].

## What it does

- **Reads the team's chat and documents**, so a brief starts from what people have already said.
- **Builds the deliverables.** A project is a dated folder that yields an HTML report for the website, a press or client kit as a PDF, or working notes.
- **Waits for me.** Nothing runs on a schedule, and nothing is sent from here.

Outreach has its own repository: cold email, a LinkedIn ladder and journalist PR run off one shared ledger, so nobody is contacted twice. The cold email sends from an isolated domain, which carries a zero-JavaScript credibility page.

## How the documents are made

The org-mode to LaTeX to PDF pipeline is the part I like most. There are two kits, each a single `.sty` that travels with the document so that an archived project still builds years later. The press kit is a letterhead and a Q&A, where a level-one headline becomes a numbered question and seven named blocks become callouts. The industry-report kit is a consulting-house PDF, where a numbered headline is a chapter that opens on its own page and exhibits never float.

Figures come from seaborn in the house palette, as vector PDF and PNG side by side, so Emacs previews them inline and the PDF stays sharp. XeLaTeX sets Inter and inline Chinese, and social cards go the same way, LaTeX to PDF to PNG. I built a Typst twin, compared the two on one sample, and chose LaTeX.

## How it stays small

It grew into an orchestrator for ten services first, with 22 skills, 45 tools, 16 SDKs, a venv, a linter and a test suite, and the machinery stayed after the jobs left. A written spec stripped it back to the two jobs above and put the rest on an archive branch.

Every spec here carries a constraints table, and breaking a row needs a dated amendment that says why.

| # | Constraint |
|---|---|
| C1 | No Python project. Amended: a Nix flake provides seaborn and TeX Live for deliverables, and nothing in the repo imports it. |
| C2 | No dependencies. HTTP is `curl` and `jq`. |
| C3 | Two secrets. |
| C4 | One agent harness. Amended to admit seven read-only MCP servers for analytics, ads and scheduling. |
| C5 | Four skills. Amended to five, with the first use recorded. |
| C6 | A committed file never cites a gitignored path. |
| C7 | No cross-repo coupling. |
| C8 | No build step. |

## Links

The repository is private. The facts it reads live in the [[Marketing knowledge base|knowledge base]], and the [wedding command centre](/projects/smaller-projects#personal) is the same pattern at home.
