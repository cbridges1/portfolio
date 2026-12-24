---
title: Krawlpass
description: Location app for iPhone, Android and the web — drop markers, record and follow routes, works with no signal. React and Capacitor app, Cloudflare Workers API, admin portal
---

**Location app for iPhone, Android and the web** — version 1.0.1 is live on the App Store and Google Play.

**Website:** [krawlpass.com](https://krawlpass.com)
**App Store:** [Krawlpass on the App Store](https://apps.apple.com/us/app/krawlpass/id6815072590)
**Google Play:** [Krawlpass on Google Play](https://play.google.com/store/apps/details?id=com.krawlpass.app)

---

## Overview

Krawlpass saves places (**markers**) and the paths between them (**krawls**). You drop a marker with a photo and a note, record a walk, ride or drive, and follow it again later, even with no signal. Everything is kept on the phone.

Accounts, sync, live sharing, Premium and an admin portal are built too. They're switched off in the store apps for now, so the first public version stays small and needs no sign-in. The server can turn them on later without a new app release.

## What it does

- **Markers.** Drop a pin with photos, notes and a category, and group markers and krawls into collections.
- **Record a krawl.** GPS recording keeps going with the screen off or another app open. A location foreground service on Android, and a Live Activity on iPhone, show the trip with Pause and Add marker buttons.
- **Follow a route.** Navigate a saved krawl with progress along it (distance done and to go, finish time), or get directions to its start.
- **Works with no signal.** The app and its data live on the phone, and map tiles you've viewed are cached for offline use.
- **Yours to keep.** Import and export GPX files, and hide a krawl's path while keeping its markers.

Built, but switched off in the store apps:

- **Accounts and sync.** Email, Google or Apple sign-in, and sync between devices. A saved sign-in survives running offline.
- **Live sharing.** Share a trip while you record it. It's private by default: location and route stay hidden unless the person sharing opts in.
- **Premium.** Subscriptions through RevenueCat. Terrain shading and contour lines are Premium map layers, and they disappear entirely from the version without accounts.
- **Admin portal.** Users, groups, content and every setting, with the same look and components as the app.

## Architecture

| Piece | Role |
| --- | --- |
| App | React + Vite web app, wrapped with Capacitor for iPhone and Android. MapLibre maps; data in IndexedDB on the device |
| Native code | Swift and Java for the recording notification, the iOS Live Activity and the splash screen. Kept in the repo and applied to the generated iOS and Android projects by a script |
| API | Hono on Cloudflare Workers. Drizzle on libSQL; R2 for photos; a Durable Object per live-share room; Cloudflare Email; rate limits |
| Admin portal | React app for users, groups, content and settings |
| Website | Astro + Tailwind landing site, with privacy, terms and support pages |
| Release pipeline | GitHub Actions: tests, Cloudflare deploys, iOS to TestFlight and Android to the Play Console, from any branch |

**Settings in one place.** Every feature switch is declared once, with its default. The API, the admin portal and the app all read that same file, and any setting can be changed for everyone, a platform, a group or one person without a deploy.

## Tech Stack

**App** — TypeScript, React 18, Vite, Tailwind, Capacitor 8, MapLibre GL, TanStack Query (~27k lines)
**Native** — Swift (iOS Live Activity, app setup) and Java (Android recording notification, splash)
**Backend** — Hono, Cloudflare Workers, Durable Objects, R2, Drizzle ORM, libSQL, Better Auth, Zod (~6k lines)
**Admin** — React, TanStack Query, MapLibre (~4k lines)
**Payments** — RevenueCat
**Tests and CI** — Vitest (55 test files), actionlint, npm audit, GitHub Actions with pinned actions and Infisical for secrets

## How it got here

Krawlpass started in April 2026. The first MVP landed at the end of May, with markers, krawls and RevenueCat subscriptions. A redesign in June reshaped it into four tabs (Map, Krawls, Saved, Profile), with recording and route actions on the map.

Accounts, sync and live sharing followed over the summer. As the store release got close, the question changed from "what can it do" to "what's the smallest thing worth shipping". Version 1.0.1 reached the App Store and Google Play at the end of November 2026.

In December the app gained a mode with no accounts at all. The store builds use it, while the account features stay in the code, tested and ready for the server to turn on.

## Learnings

- **Ship less, keep the rest switchable.** Rather than delete accounts and sync, the app asks the server whether they're on. If the server doesn't answer within 3 seconds, or the phone is offline, the app runs without them that time. A separate build flag makes store builds never contact the server, whatever it says. The store version stays simple without throwing work away.
- **One settings file beats three.** Each switch is declared once, with its default and whether it needs accounts, so the admin portal and API pick up new settings automatically. Making terrain and contour layers Premium-only took one new entry plus the screens that read it.
- **App review wants evidence, not descriptions.** Background location needs an "Always" purpose string for Apple, and Google Play asks for a video of the foreground service in use. I recorded those on an emulator with simulated GPS, showing the notification while another app is open and the service stopping when the trip ends.
- **The marketing site is part of the product.** The landing site still promised features the store build no longer had, such as sync, terrain layers and off-route alerts. It now lists only what ships, with a note in the code of what not to promise.
- **Keep the release pipeline boring.** Production deploys run from any branch and build both stores in one workflow, checking that the App Store will take the version before uploading. Actions are pinned by commit, and `actionlint` caught a shell quoting bug before it broke a release.
- **Pin the toolchain.** The Android build needs Java 21 to 24; the newest Java fails with a class-file version error. Keeping the native changes in the repo, reapplied by a script, means the generated projects can be rebuilt at any time.
- **Fix dependency alerts narrowly.** When `npm audit fix` failed on peer-dependency conflicts, updating only the flagged packages, and one CLI within its major version, cleared the audit without a risky upgrade.

## Current state

- **Release:** 1.0.1 on the App Store and Google Play. The next version, built without accounts, is being prepared for both stores.
- **Built and waiting:** accounts, sync, live sharing, Premium and the admin portal, running on Cloudflare and controlled from the server.
- **Recent work:** the no-accounts mode, Premium-only terrain and contour layers, a white header in light mode, a refreshed landing site, and a release pipeline that ships from a branch.
- **Next:** asking for notification permission when a recording starts, turning accounts on for a first group of users, and plans for an Explore mode (finding places near you) and a "then and now" photo view.
