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
      - "Automate semantic versioning and CI/CD with GitHub Actions and GoReleaser, publishing checksummed artifacts through container registries, Helm and Homebrew."
      - "Use feature flags to separate deploy from release, with targeted rollouts, kill switches and safe fallbacks."
      - "Secure build pipelines with pinned dependencies, workflow linting, vulnerability audits and artifact verification before rollout."
      - "Trace requests with correlation IDs that link user-facing errors to log entries, and report service health through liveness and readiness probes and Kubernetes status conditions."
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
      - "Release engineering for services, particularly REST APIs, and for the platforms they run on."
      - "Progressive delivery on Kubernetes and mobile: canary and rolling deployments, environment promotion, and beta tracks ahead of public release."
  - area: Observability & Logging
    bullets:
      - "Structured JSON logging designed for search and filtering, with deliberate sampling and secrets redacted."
      - "Audit logging for infrastructure access and administrative actions: who did what, when, and why."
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
