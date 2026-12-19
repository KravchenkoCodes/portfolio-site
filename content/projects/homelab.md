---
title: "Homelab"
summary: "An old Dell OptiPlex turned into an always-on home server. It ties my PC, laptop and phone together, stores my files, and lets me reach all of it from anywhere, including college."
category: "Networking & Self-Hosting"
period: "2026 — PRESENT"
status: "ONGOING"
date: "2026-11"
tags: ["Ubuntu Server", "Tailscale", "RustDesk", "SSH", "SMB", "Wake-on-LAN", "tmux"]
team: false
cover: ""
github: ""
draft: false
---

## How it works

The server runs headless Ubuntu Server and I manage it entirely over SSH. These are the pieces I use today:

- **Ubuntu Server:** the always-on base system, running on a Dell OptiPlex.
- **Tailscale:** a private network that links all my devices so they can reach each other securely.
- **RustDesk:** a self-hosted remote desktop for when I need to see a screen.
- **SSH and tmux:** command-line access, with sessions that survive a dropped connection.
- **SMB:** file sharing from the server to my Windows machines.
- **Wake-on-LAN:** lets the server switch my main PC on when I need it, so it doesn't have to run all day.

Planned next: Home Assistant, Immich (photos) and Nextcloud (files).
