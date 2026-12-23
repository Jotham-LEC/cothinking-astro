# cothinking-astro

> **This repository has moved.** Each site has its own repository now:
>
> - jothamlim.com: [Jotham-LEC/jothamlim.com-astro](https://github.com/Jotham-LEC/jothamlim.com-astro)
> - cothinking.com.my: [Jotham-LEC/cothinking.com.my-astro](https://github.com/Jotham-LEC/cothinking.com.my-astro)
>
> Nothing deploys from here since 2026-12-23 (its Deploy workflow is disabled). What follows describes the
> repository as it was: two sites in one npm workspace.

The source of [jothamlim.com](https://jothamlim.com) and
[cothinking.com.my](https://cothinking.com.my): two [Astro](https://astro.build) sites
that share one layer of code, `packages/garden`.

## Quick start

You need Node 22.23.4 or newer (what Astro 7.4 requires; CI uses 24) and npm.

```sh
npm install
npm run dev          # jothamlim.com at http://localhost:4321, cothinking.com.my at :4322
npm run stop         # when you are done
```

## Write a page

A page is a Markdown file in `sites/<site>/src/content/<collection>/`, named
with lower-case letters, digits and dashes: that name is its address. For
an essay on jothamlim.com:

```md
---
title: Why I write
date: 2026-10-22
description: One line, for search results and the share card.
image: ../../assets/media/essays/why-i-write/cover.jpg
---

## The reason

Link the site's other pages by title: [[Writing shorter]], or by
their file, which Emacs follows with C-c C-o: [Writing shorter](../notes/writing-shorter.md).
```

Pictures go under `sites/<site>/src/assets/media/` and are referenced with a
relative path; Astro resizes and optimises them. `draft: true` keeps a page
out of the build.

## Check, build, deploy

```sh
npm run check        # types
npm test             # the code, and every page's links and references
npm run build        # both sites into sites/<site>/dist
npm run preview      # the build at :4331 and :4332
```

There is no manual deploy: every push to `main` checks, builds, tests and
deploys both sites to Cloudflare (`.github/workflows/deploy.yml`).

## Where to go next

`AGENTS.md` is the map: how a page is built, what the garden is, the
recipes for a new page, collection, behaviour or site, and how to verify a
change.
