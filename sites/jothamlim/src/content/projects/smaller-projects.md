---
title: Smaller projects
description: Emacs packages, a server recipe, editor themes, my NixOS configuration, and the tools that run our wedding.
date: 2026-10-15
category: open-source
order: 4
---

Things I built that are too small for a page of their own.

## Open source

- **[deployer-laravel-stack](https://github.com/Jotham-LEC/deployer-laravel-stack).** A Deployer recipe that provisions Caddy, PHP 8.4, Postgres or SQLite, Redis, UFW and fail2ban on a fresh Ubuntu box, then deploys with zero downtime.
- **[org-retroclock](https://github.com/Jotham-LEC/org-retroclock).** An Emacs package that logs the hour you already spent. Org clocks the present tense, so work you finished without clocking it had no command at all; this writes the entry that was never there.
- **[persp-mode-tab-bar](https://github.com/Jotham-LEC/persp-mode-tab-bar).** An Emacs package that draws your workspaces in the tab bar, where the only answer to which one you are in used to be a message that scrolled away. It shares the tab bar with whatever else is already drawing there.
- **[mu4e-send-later](https://github.com/Jotham-LEC/mu4e-send-later).** Schedule mail in mu4e and close Emacs: when it is due, a systemd or launchd timer starts a background Emacs that sends it. A failed send is retried and kept, never dropped.
- **Editor Themes.** Ten editor colour schemes for the Statamic 6 control panel, light and dark, from Catppuccin to Tokyo Night, published from the control panel itself.

## Personal

- **NixOS configuration.** One ThinkPad, declared with flake-parts and import-tree so that one topic is one file. Secrets in sops, five packages nixpkgs lacks, and Doom Emacs built from the repo.
- **Wedding command centre.** Our wedding as a repository: an org-mode work breakdown with owners and dependencies, a decision log, a budget where every figure cites a receipt, and an agent brief that opens with "be Jarvis".
- **Wedding RSVP site.** Laravel, Inertia, React and Filament. The form saves a draft at every step, so nobody is lost halfway.

## Earlier websites

I learnt to build marketing sites in 2023, in-house, on [ORLIG](https://orlig.com) and [Anbiz](https://anbiz.com).
