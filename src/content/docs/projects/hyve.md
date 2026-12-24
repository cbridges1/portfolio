---
title: Hyve
description: Kubernetes cluster platform on Cluster API and Fleet — templates, app delivery, sign-in and access, with a Go CLI, controller and React UI
---

**Kubernetes cluster platform built on Cluster API and Fleet** — release candidate `v1.0.1-rc.7`, running in production on my home-lab cluster.

**Website:** [cbridges1.github.io/hyve-website](https://cbridges1.github.io/hyve-website/)
**GitHub:** [github.com/cbridges1/hyve](https://github.com/cbridges1/hyve)

---

## Overview

Hyve builds Kubernetes clusters, delivers apps to them, and controls who can reach them. It makes clusters from templates with [Cluster API](https://cluster-api.sigs.k8s.io/) or imports existing ones, delivers workloads with [Fleet](https://fleet.rancher.io/), and runs a host endpoint that users sign in to and that every cluster's agent connects back to. It's a lighter replacement for Rancher's management server: it keeps Rancher's cluster agent and Fleet, and drops the rest.

```bash
brew install cbridges1/tap/hyve
hyve install --host-url https://hyve.example.com
hyve template create capd-small --class capd --workers 1 --schedule "0 20 * * *"
hyve deploy create podinfo --helm podinfo --repo https://stefanprodan.github.io/podinfo --to template/capd-small
hyve cluster create demo -t capd-small
hyve ui
```

## What it does

- **Cluster templates.** A `ClusterTemplate` is a Cluster API ClusterClass with defaults, locked variables and an expiry schedule. A cluster labelled with a template is filled in from it however it was created (CLI, `kubectl`, GitOps or the UI), and its locked variables stay locked.
- **Expiry.** The controller deletes clusters when their expiry passes, from the template's cron schedule or a per-cluster `--ttl`, so test clusters don't linger.
- **Fleet-native delivery.** Deployments are plain Fleet `HelmOp`s, `GitRepo`s and `Bundle`s. Hyve keeps a Fleet ClusterGroup for every template and environment, so one command targets every cluster made from a template, wherever it lives.
- **Secrets without holding values.** A deployment names the Kubernetes Secrets it needs and Fleet copies them to its clusters. How those Secrets get filled (Infisical, External Secrets, `kubectl`) is the installer's choice.
- **Host endpoint.** Speaks the Rancher agent's protocol (a `remotedialer` tunnel), so clusters behind NAT dial home. It proxies `kubectl` to any cluster as the signed-in user through impersonation, and serves the web UI.
- **Sign-in and access.** Local users with invites and password reset by email, or OIDC single sign-on; API tokens; grants per environment and per cluster; an audit log of every request.
- **Web UI.** A React app embedded in the binary: clusters, templates, deployments with per-cluster status, a resource explorer, an in-browser `kubectl` shell, port-forward commands, and a Settings page.
- **Settings without redeploying.** Values set at install time are the defaults; any of them can be changed from the UI and reset back to the install's value. Sign-in settings apply within seconds, and controller settings restart the controller with the new values.
- **Installs what's missing.** `hyve install` adds cert-manager, Cluster API (through the CAPI Operator), CAAPF and Fleet only if they're absent. `hyve local up` runs the same stack on K3s in Docker for laptops and CI, and `--replace-rancher` takes over an existing Rancher cluster.

## Architecture

| Piece | Role |
| --- | --- |
| `hyve` CLI | Install, sign in, and manage templates, clusters, deployments, users and access |
| hyve-controller | Fills clusters from templates, enforces expiry, keeps Fleet ClusterGroups in step, installs agents |
| hyve host | Sign-in, the agent tunnel, an authenticated proxy to every cluster, the embedded UI |
| Cluster API + providers | Build and scale the clusters (Docker, GCP, Civo and others) |
| Fleet + CAAPF | Register clusters with Fleet and deliver workloads |

Environments are namespaces (and Fleet workspaces). Hyve keeps all its state in Kubernetes objects; there's no database.

## Tech Stack

**Core** — Go (~50k lines), controller-runtime, client-go, Cluster API, Cobra, `rancher/remotedialer`, go-oidc
**UI** — React 19, TypeScript, Vite, Tailwind (~16k lines), embedded in the binary
**Packaging** — Helm chart, GoReleaser, Homebrew tap, container images, GitHub Actions
**Docs** — Astro + Starlight site on GitHub Pages

## How it got here

Hyve started in March 2026 as a GitOps CLI. A Git repository held cluster state, a pluggable module system scripted each cloud provider (Civo, EKS, GKE, AKS) as a versioned package, and hyve's own resource engine reconciled what ran on each cluster.

Running it against a real home lab showed that most of that re-implemented projects that already do it well. Version 2 rebuilt hyve on standard building blocks:

- Provider modules → **Cluster API** providers.
- Hyve's resource engine → **Fleet**.
- Running alongside Rancher → **replacing Rancher**, while keeping its agent and Fleet.

The home-lab cluster was cut over from Rancher to hyve in November 2026 and has run on hyve's release candidates since, upgraded through the same `hyve install` path users get.

## Learnings

- **Reuse beats rebuild.** Every component I replaced with an upstream project (Cluster API, Fleet, Rancher's agent) removed code and bugs. Hyve's value moved to what upstream doesn't do: templates with locks and expiry, one sign-in for every cluster, and a simpler UI over Fleet.
- **Build features on the platform's own objects.** An early design added hyve-specific targeting rules. Plain Fleet ClusterGroups replaced them, so anything that understands Fleet (and `kubectl`) understands what hyve did.
- **Learn the dependency's edge cases.** Fleet looks up ClusterGroups in the cluster's own namespace, doesn't retarget bundles when groups change, and `maxUnavailable: 0` blocks every update. Each one showed up as "nothing happened", and each needed a targeted fix in the controller.
- **Write status only when it changes.** Updating status on every reconcile turned into constant API writes; comparing before writing fixed it.
- **The race detector earns its keep.** A release failed on a data race: one test's leftover goroutine read a setting another test was changing. Without `-race` in CI it would have been invisible.
- **Operations teach their own lessons.** ConfigMaps mounted with `subPath` never update in place, so the dashboard now restarts through Stakater Reloader. Recreating K3s-in-Docker can leave stale cgroups that hang the next kubelet while the node still reports `Ready`, so readiness is judged by running containers, not the node condition.
- **Verify the artifact before rolling out.** An upgrade once ran when the release hadn't published, fell back to a dev build, and that build refused to install. Every upgrade now checks the release and its checksum first.

## Current state

- **Release:** `v1.0.1-rc.7`, shipped through GitHub Releases and Homebrew.
- **In production:** a K3s home-lab cluster on Unraid, with about 20 Fleet bundles delivered through hyve and single sign-on as the only way in.
- **Recent work:** settings adjustable from the UI with install values as defaults, port-forward commands in the UI, and configurable session lifetimes.
- **Next:** finishing the 1.0 release candidates and testing more Cluster API providers in CI.
