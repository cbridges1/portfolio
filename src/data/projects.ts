import type { ImageMetadata } from "astro";
import krawlMap from "../assets/projects/krawlpass/02-map.png";
import krawlCollections from "../assets/projects/krawlpass/03-collections.png";
import krawlMarker from "../assets/projects/krawlpass/04-marker-detail.png";
import krawlCategories from "../assets/projects/krawlpass/05-categories.png";
import krawlRoute from "../assets/projects/krawlpass/06-krawl.png";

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
