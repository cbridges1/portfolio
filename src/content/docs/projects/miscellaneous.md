---
title: Miscellaneous
description: Smaller and older side projects — a headless CMS, a Portainer command-line tool and a React Native ads library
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

---

## React Native AdMob Native Ads

**A library for rendering AdMob Native Advanced Ads** in React Native apps using true native views.

**GitHub:** [github.com/cbridges1/react-native-admob-native-ads](https://github.com/cbridges1/react-native-admob-native-ads)

Unlike banner-based ad solutions, this library renders ads with native Android view components, giving full layout control while staying within AdMob's rules. It bridges the React Native JS layer and the native AdMob SDK.

- Native view rendering for AdMob Native Advanced Ads
- Flexible ad layout through React Native components
- Compatible with EAS Build (Expo Application Services)

**Stack** — Java (Android native module), React Native bridge, Google AdMob (Android)
