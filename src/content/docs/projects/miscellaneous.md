---
title: Miscellaneous
description: Smaller and older side projects — a headless CMS and a Portainer command-line tool
---

Smaller and older projects, kept here for reference.

---

## Acsys

**Easy-install, self-hosted headless content management system** with a built-in REST API and admin UI.

**GitHub:** [github.com/cbridges1/acsys](https://github.com/cbridges1/acsys) · ⭐ 52 stars

Acsys gets a CMS running with minimal configuration. It connects to your existing database and exposes content through a clean API, with no proprietary data formats and no lock-in.

- Headless REST API over any supported database
- React admin panel built with Vite
- Multi-database: SQLite, MySQL, Cloud Firestore
- GCP / Firebase deployment support and easy self-hosting

**Stack** — Node.js and Express backend, React + Vite admin UI, SQLite / MySQL / Cloud Firestore

---

## Portainer CLI

**A command-line interface** for managing Portainer container environments from the terminal.

**GitHub:** [github.com/cbridges1/portainer-cli](https://github.com/cbridges1/portainer-cli)

Portainer CLI wraps the Portainer API so Docker environments can be managed from scripts and the terminal, which suits CI/CD pipelines and automated infrastructure workflows.

- Manage Portainer stacks and containers from the command line
- Suitable for automation and CI/CD integration
- Single compiled binary, no runtime dependencies

**Stack** — Go
