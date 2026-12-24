import type { ImageMetadata } from "astro";
import krawlMap from "../assets/projects/krawlpass/02-map.png";
import krawlCollections from "../assets/projects/krawlpass/03-collections.png";
import krawlMarker from "../assets/projects/krawlpass/04-marker-detail.png";
import krawlCategories from "../assets/projects/krawlpass/05-categories.png";
import krawlRoute from "../assets/projects/krawlpass/06-krawl.png";
import hyveCluster from "../assets/projects/hyve/cluster-overview.jpg";
import hyveExplorer from "../assets/projects/hyve/resource-explorer.jpg";
import hyveShell from "../assets/projects/hyve/kubectl-shell.jpg";

const base = import.meta.env.BASE_URL;

export type Screenshot = { src: ImageMetadata; alt: string; caption: string };
export type Video = { src: string; poster: string; title: string; caption: string };

/** CLI walkthrough shown on the homepage and the Hyve page. */
export const hyveSession = [
	{ out: "# install the CLI, then the platform (adds CAPI + Fleet if missing)", tone: "dim" as const },
	{ cmd: "brew install cbridges1/tap/hyve" },
	{ cmd: "hyve install --host-url https://hyve.example.com" },
	{ out: "# a template: ClusterClass + defaults + nightly expiry", tone: "dim" as const },
	{ cmd: 'hyve template create capd-small --class capd --workers 1 --schedule "0 20 * * *"' },
	{ out: "# deliver an app to every cluster made from it", tone: "dim" as const },
	{ cmd: "hyve deploy create podinfo --helm podinfo --repo https://stefanprodan.github.io/podinfo --to template/capd-small" },
	{ cmd: "hyve cluster create demo -t capd-small" },
	{ cmd: "hyve ui" },
];

export const hyveScreens: Screenshot[] = [
	{ src: hyveExplorer, alt: "Hyve resource explorer listing pods across namespaces", caption: "Resource explorer — every type, live" },
	{ src: hyveCluster, alt: "Hyve cluster overview with CPU, memory, pods and nodes", caption: "Cluster overview" },
	{ src: hyveShell, alt: "In-browser kubectl shell running kubectl get pods", caption: "In-browser kubectl shell" },
];

export const krawlpassScreens: Screenshot[] = [
	{ src: krawlMap, alt: "Krawlpass map of San Francisco with photo markers", caption: "Map with photo markers" },
	{ src: krawlRoute, alt: "A recorded krawl drawn on the map", caption: "Recorded krawls" },
	{ src: krawlMarker, alt: "Marker detail with photo and note", caption: "Marker details" },
	{ src: krawlCollections, alt: "Collections of saved markers and krawls", caption: "Collections" },
	{ src: krawlCategories, alt: "Marker categories", caption: "Categories" },
];

export const krawlpassVideos: Video[] = [
	{
		src: `${base}media/krawlpass/krawlpass-foreground-location-route-demo.mp4`,
		poster: `${base}media/krawlpass/krawlpass-foreground-location-route-demo.jpg`,
		title: "Recording and following a route",
		caption: "Record a krawl through Golden Gate Park, then follow it back with live progress.",
	},
	{
		src: `${base}media/krawlpass/krawlpass-foreground-location-demo.mp4`,
		poster: `${base}media/krawlpass/krawlpass-foreground-location-demo.jpg`,
		title: "Recording in the background",
		caption: "The recording keeps going with another app open, with Pause and Add marker in the notification.",
	},
];

export const featured = {
	krawlpass: {
		name: "Krawlpass",
		kicker: "Mobile · Live on iOS & Android",
		summary:
			"A location app for dropping markers, recording routes and following them again — even with no signal. React and Capacitor on the phone, Hono on Cloudflare Workers behind it.",
		highlights: [
			"1.0.1 on the App Store and Google Play",
			"Background GPS with a Live Activity and Android foreground service",
			"Offline-first: data and map tiles stay on the device",
		],
		tags: ["React", "Capacitor", "MapLibre", "Cloudflare Workers", "Swift", "Java"],
		href: `${base}projects/krawlpass/`,
		links: [
			{ label: "App Store", href: "https://apps.apple.com/us/app/krawlpass/id6815072590" },
			{ label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.krawlpass.app" },
			{ label: "krawlpass.com", href: "https://krawlpass.com" },
		],
	},
	hyve: {
		name: "Hyve",
		kicker: "Platform · Kubernetes",
		summary:
			"A Kubernetes cluster platform on Cluster API and Fleet: clusters from templates, app delivery, and one sign-in for every cluster. A lighter replacement for Rancher's management server.",
		highlights: [
			"Runs my home lab in production — replaced Rancher",
			"Go CLI, controller and host, with an embedded React UI",
			"All state in Kubernetes objects — no database",
		],
		tags: ["Go", "Cluster API", "Fleet", "React", "Helm"],
		href: `${base}projects/hyve/`,
		links: [
			{ label: "Docs", href: "https://cbridges1.github.io/hyve-website/" },
			{ label: "GitHub", href: "https://github.com/cbridges1/hyve" },
		],
	},
};

export type ReleaseStrategy = {
	title: string;
	summary: string;
	practice: string;
	where: "Hyve" | "Krawlpass" | "Hyve · Krawlpass";
};

/** Release strategies, each tied to where it is actually used. */
export const releaseStrategies: ReleaseStrategy[] = [
	{
		title: "Semantic versioning from one workflow",
		summary: "Versions are computed and validated by the pipeline, never typed by hand.",
		practice:
			"Hyve releases from a single workflow: a snapshot build to try a change, or a patch, minor or major bump computed from the last tag. Releases can only be cut from main, and the version format is checked before anything builds.",
		where: "Hyve",
	},
	{
		title: "Feature flags — deploy is not release",
		summary: "Code ships dark and is switched on from the server, with no app-store release.",
		practice:
			"Krawlpass declares every feature switch once with its default. The app, API and admin portal read the same file, and a switch can be flipped for everyone, one platform, a group or a single person.",
		where: "Krawlpass",
	},
	{
		title: "Canary & cohort rollouts",
		summary: "Change a small slice first — a few clusters or a group of users — then widen.",
		practice:
			"Krawlpass accounts, sync and live sharing are built and waiting; the next step is enabling them for a first group of users through group-level switches. In Hyve, a deployment rolls out all at once, one cluster at a time, or canary first (clusters labelled hyve.io/canary=true), and can be created paused so nothing changes until it's resumed.",
		where: "Hyve · Krawlpass",
	},
	{
		title: "Kill switches & safe fallbacks",
		summary: "A release must keep working when the thing it depends on doesn't answer.",
		practice:
			"Krawlpass store builds carry a build flag so they never contact the server, whatever it says. Other builds ask which features are on and fall back to running without accounts if there's no answer within 3 seconds or the phone is offline.",
		where: "Krawlpass",
	},
	{
		title: "Environment promotion & beta tracks",
		summary: "Dev, then prod; internal testers, then the public.",
		practice:
			"Krawlpass has separate dev and prod deploy workflows backed by GitHub environments for the API and the app. Mobile builds go to TestFlight and the Play Console internal track as a draft before any public release.",
		where: "Krawlpass",
	},
	{
		title: "Verified artifacts & multi-channel distribution",
		summary: "One tagged build, published everywhere users install from, with checksums.",
		practice:
			"GoReleaser builds Hyve's binaries, checksums, multi-arch container images and Homebrew formula alongside a Helm chart. After an upgrade once fell back to a dev build, every upgrade now confirms the release exists and verifies its checksum before rolling out.",
		where: "Hyve",
	},
	{
		title: "Dogfooding in production",
		summary: "New versions run on a real cluster before anyone else upgrades.",
		practice:
			"My home-lab cluster runs on Hyve in production — about 20 Fleet bundles behind single sign-on — and is upgraded through the same `hyve install` path users get. Throwaway test clusters come from templates with a nightly expiry, so they never linger.",
		where: "Hyve",
	},
	{
		title: "Pre-flight checks & pipeline hygiene",
		summary: "Fail fast and cheaply, before the slow or irreversible step.",
		practice:
			"The Krawlpass pipeline checks the App Store will accept the build's SDK before the slow archive step. Both projects pin GitHub Actions by commit, lint workflows with actionlint, and scan for workflow and dependency vulnerabilities; actionlint caught a shell quoting bug before it broke a release.",
		where: "Hyve · Krawlpass",
	},
];

/** Observability and logging practices, each tied to where it is actually used. */
export const observabilityPractices: ReleaseStrategy[] = [
	{
		title: "Request IDs end to end",
		summary: "Every request can be traced from the user's error message to the log line.",
		practice:
			"Every Krawlpass API response carries a UUIDv7 `X-Request-Id`, and the same ID is in the log of anything that goes wrong. Users see a plain error with the request ID — never stack traces or internals — so a support report points straight at the log.",
		where: "Krawlpass",
	},
	{
		title: "Structured logs, not prose",
		summary: "Logs are key/value data that can be searched and filtered.",
		practice:
			"Unexpected Krawlpass API errors are logged as one JSON object with level, request ID, method, path and stack. Hyve's controllers log through controller-runtime's structured logger, with the cluster or object attached to every line as context.",
		where: "Hyve · Krawlpass",
	},
	{
		title: "Audit logs: who did what, and why",
		summary: "Access to clusters and user data leaves a record.",
		practice:
			"Hyve's host writes a JSON line for every request it proxies to a cluster — user, groups, cluster, verb, path, status, duration and client — switchable at install or live from Settings. Krawlpass records every admin action with the actor, target and a required reason; even viewing a user's data is logged, and the privacy policy says so.",
		where: "Hyve · Krawlpass",
	},
	{
		title: "Full-fidelity production logs",
		summary: "Keep every event while traffic allows it; sample later, on purpose.",
		practice:
			"Krawlpass runs Cloudflare Workers Logs in dev and prod at 100% head sampling, covering requests, cron runs and console output, with live tailing through `wrangler tail`. The admin portal links straight to each environment's logs.",
		where: "Krawlpass",
	},
	{
		title: "Health probes & status conditions",
		summary: "The platform reports its own state in the places operators already look.",
		practice:
			"Hyve's controller serves liveness and readiness on `/healthz` and the host on `/ping` (over HTTPS when TLS is on). Templates report a `Ready` condition with the observed generation, so `kubectl` shows whether the latest change has been applied.",
		where: "Hyve",
	},
	{
		title: "Fail loudly, leak nothing",
		summary: "Errors are logged, never swallowed — and secrets never reach the log.",
		practice:
			"A failed audit write or background job is logged rather than dropped, and misconfiguration is flagged at startup with a pointer to the docs. Hyve redacts credentials from URLs in errors and masks secret settings.",
		where: "Hyve · Krawlpass",
	},
];
