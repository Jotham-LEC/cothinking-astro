---
title: jothamlim.com
description: "This website and cothinking.com.my: two fast, static sites built from one shared codebase."
date: 2026-09-28
updated: 2026-12-07
category: websites
order: 3
role: Writing, design and development
client: Myself
ai: assisted
image: ../../assets/media/projects/jothamlim-com/home.webp
---

This website, and [CoThinking](https://cothinking.com.my)'s next door: two sites built from one shared codebase. This one is my digital garden, where pages link to each other as notes do. cothinking.com.my is the business site of my web, IT and marketing practice.

![The home page of jothamlim.com: the site's pages on the left, my profile in the middle, and a graph of linked pages on the right](../../assets/media/projects/jothamlim-com/home.webp)

## What it does

- **Finds things.** Search from any page, a tree of every page, and a list of what links to the page you are on.
- **Loads fast.** Every page is built in advance and served as a plain file.
- **Reads well anywhere.** Light and dark modes, phones, and keyboard shortcuts for those who want them.
- **Is found.** Each page has its description, share card and structured data without anyone filling in a field.

## How it works

Both sites are Astro, in one repository, and share one package for everything but their content and their own views. The content is Markdown, edited by hand. Styling is Tailwind v4, with every colour one `light-dark()` token, so there is no dark-mode variant anywhere. A push to `main` runs the checks and tests, then deploys each site to Cloudflare Workers. The only server code is cothinking.com.my's enquiry form.

The terminal touches stay from earlier versions: vim keys, a status line drawn like my tmux bar, archives as `ls -l` rows.

## Why it changed

The version before this ran both sites on Statamic and Laravel, with the content in a database. It moved to Astro in late 2026, and the pages became plain files again. Before Statamic it was a flat-file Markdown wiki on Laradocs, and before that Filament, Livewire and Turbo with 3,800 lines of custom CSS and JavaScript.

## Time Machine

Past versions of this website across time:

- **v10** Astro (current)
- **v9** Statamic 6
- **v8** Laravel + Laradocs
- **v7** Laravel + TuiCSS: [visit ↗](https://jotham-lec.github.io/v7-laravel-tuicss-945/)
- **v6** Bricks Builder + WordPress: [visit ↗](https://jothamlimcom-v2.pages.dev/)
- **v5** Hugo 386: [visit ↗](https://jothamlim-com-v4.pages.dev/)
- **v4** Astro Erudite: [visit ↗](https://jotham-lec.github.io/v4-astro-erudite-121/)
- **v3** Hugo Hextra: [visit ↗](https://hugo-hextra.pages.dev/)
- **v2** Hugo: [visit ↗](https://cothinking-hugo.pages.dev/)

## Links

The repository is private, but the [v4](https://github.com/Jotham-LEC/v4-astro-erudite-121) and [v7](https://github.com/Jotham-LEC/v7-laravel-tuicss-945) snapshots are public, and the posts on [[Why I Chose Hugo for My Personal Website|choosing Hugo]], [[Building a Personal Website — Why I Chose Obsidian Publish|choosing Obsidian Publish]] and [[Why Am I Migrating to Micro.Blog?|moving to Micro.blog]] are still here.
