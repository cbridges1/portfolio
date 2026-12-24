---
basics:
  name: Cedric Bridges
  title: Platform engineer building Kubernetes infrastructure and developer tooling.
  email: cedric.bridges3@gmail.com
  phone: (256) 613-2531
  location: Hoover, AL 35244
  links:
    - label: cbridges1.github.io/portfolio
      href: https://cbridges1.github.io/portfolio
    - label: github.com/cbridges1
      href: https://github.com/cbridges1
    - label: Projects
      href: https://cbridges1.github.io/portfolio/about/#featured-projects
summary: Platform engineer building Kubernetes infrastructure and developer tooling, with a background in enterprise systems.
experience:
  - company: Guidewire
    role: Platform Engineer
    startDate: May 2023
    endDate: Present
    bullets:
      - Maintain the backend endpoint service for a custom settings service and built its UI.
      - Build custom developer tools for platform users.
      - Use Crossplane and KubeVela to implement custom Kubernetes components for developers.
  - company: Blue Cross and Blue Shield of Alabama
    role: Senior Systems Analyst / Programmer
    location: Hoover, AL
    startDate: Feb 2016
    endDate: May 2023
    bullets:
      - Built and maintained a JSP, HTML, and CSS web application giving business users self-service access to backend systems for testing future-dated claims.
      - Also supported legacy EDI processes on the mainframe (COBOL, JCL).
projects:
  - name: Hyve — Kubernetes cluster platform on Cluster API and Fleet
    href: https://cbridges1.github.io/hyve-website/
    bullets:
      - "Go CLI, controller and host that build clusters from Cluster API templates (locked variables, scheduled expiry) and deliver apps through Fleet ClusterGroups."
      - "Host endpoint speaks Rancher's agent tunnel protocol and proxies kubectl to every cluster as the signed-in user, with OIDC sign-in, API tokens and an audit log; replaced Rancher on a production home-lab cluster."
      - "Embedded React/TypeScript UI with live settings, a resource explorer and an in-browser kubectl shell; shipped through GoReleaser, Helm and Homebrew."
  - name: Krawlpass — Location app for iPhone, Android and the web
    href: https://krawlpass.com
    bullets:
      - "React/TypeScript app wrapped with Capacitor, with background GPS recording and route following through native Swift and Java code; live on the App Store and Google Play."
      - "Hono API on Cloudflare Workers (Durable Objects, R2, libSQL) with sign-in, sync, live sharing and RevenueCat subscriptions, all switchable per platform, group or person from a React admin portal."
      - "GitHub Actions pipeline that tests, deploys to Cloudflare and uploads iOS and Android builds to TestFlight and the Play Console from any branch."
expertise:
  - area: Release Engineering
    bullets:
      - "Versioned releases computed by one GitHub Actions workflow and cut only from main; GoReleaser publishes binaries, checksums, multi-arch images and a Homebrew formula alongside a Helm chart."
      - "Deploy decoupled from release with server-side feature flags targeted per platform, group or user, plus a build-time kill switch and timed fallback for app-store builds."
      - "Progressive delivery: canary, one-at-a-time and paused rollouts across Fleet cluster groups; dev-to-prod promotion; TestFlight and Play internal-track betas before public release."
      - "Pipeline safety: pre-flight App Store checks, commit-pinned actions, actionlint, zizmor and dependency audit gates; upgrades verify the release and its checksum before rolling out."
  - area: Observability & Logging
    bullets:
      - "Every API request tagged with a UUIDv7 request ID, returned to clients and attached to structured JSON error logs; users never see stack traces or internals."
      - "Audit logging: a JSON line per request proxied to a Kubernetes cluster (user, cluster, verb, status, duration), toggled live; admin actions stored with actor, target and a required reason, including views of user data."
      - "Full-fidelity production logs on Cloudflare Workers (100% sampling, live tail) and structured key/value controller logging through controller-runtime."
      - "Liveness and readiness probes, Kubernetes status conditions with observed generation, and failures logged rather than swallowed, with credentials redacted."
education:
  - school: Jacksonville State University
    location: Jacksonville, AL
    degree: Computer Information Systems — Minor in Business Administration
    honors: Magna Cum Laude
    startDate: Aug 2011
    endDate: Dec 2015
skills:
  - category: Platform / Infra
    items:
      - Kubernetes
      - Crossplane
      - KubeVela
      - Docker
  - category: Cloud — AWS
    items:
      - EKS
      - Aurora (RDS)
      - Secrets Manager
      - S3
      - IAM
  - category: Cloud — GCP
    items:
      - GCP Compute Engine
      - App Engine
      - Cloud Storage
      - Cloud Run
      - Cloud Build
      - Firebase
  - category: Languages
    items:
      - Go
      - Java
      - JavaScript
      - SQL
      - HTML
      - CSS
      - C++ (some)
      - COBOL
  - category: Frameworks
    items:
      - Node.js
      - Next.js
      - React
      - React Native
      - Spring Boot
  - category: Databases
    items:
      - MySQL
      - PostgreSQL
      - DB2
      - Oracle (some)
  - category: Tools
    items:
      - Git
      - Maven
      - VS Code
      - Eclipse
      - Postman
      - Passport
      - Topaz
      - VMware ESXi
  - category: Mainframe
    items:
      - ISPF
      - TSO
      - JCL
---
