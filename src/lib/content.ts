// Everything the site says, in one place, so the copy can be reviewed without reading markup.
// It's public copy in Itrium's voice: "we", plain words, no abbreviations. See the brand brief.

export const SITE_URL = 'https://itrium.id';
export const EMAIL = 'hello@itrium.id';
// Itrium's Discord server. The invite never expires; a new one must be set to never expire too.
export const DISCORD_URL = 'https://discord.gg/ARpBjrD77C';
export const SECURITY_EMAIL = 'security@itrium.id';
export const GITHUB_URL = 'https://github.com/itriumid';
export const INSTAGRAM_URL = 'https://www.instagram.com/itriumid';
export const THREADS_URL = 'https://www.threads.com/@itriumid';
export const SOURCE_URL = 'https://github.com/itriumid/website';

export const TITLE = 'Itrium: an Indonesian software studio';
export const DESCRIPTION =
	'An Indonesian software studio: plain advice, applications and websites built to order, and free applications, tools and games that leave your data alone.';

// The home page opens with a short note from us. The hero sets the name in pink, so the greeting
// is kept in its two halves.
export const LETTER = {
	greeting: ["Hi, we're", 'Itrium.'],
	note: 'A small software studio in Indonesia. We build websites and applications for businesses, and make free ones for everyone.',
	signature: 'The Itrium team'
} as const;

// The free stuff link's label, under the home page's free stuff section and on /free-stuff.
const SEE_FREE_STUFF = 'See everything we make for free';

// The home page is a desk: the letter in the middle, what we've made around it in white frames,
// and what we hold to on stickers under it. `made` labels each framed picture (the picture
// itself is set in the markup); `values` are the stickers, the last of which leads to the free
// stuff. Each claim must stay true of the site: "Privacy first" repeats NO_TRACKING's promise.
export const DESK = {
	made: {
		heading: "What we've made",
		lintech: 'A website for a shipyard',
		tallOrder: 'Our game, free',
		amber: 'Our list app, free, in your browser',
		flint: 'Everyday web tools, free, in your browser',
		// Read out after an outside frame's name, where the outward arrow shows it leaves this site.
		opens: (host: string) => `, opens ${host}`,
		honk: 'A soundboard, free',
		deskmate: 'A cat who keeps you company at your desk'
	},
	values: {
		heading: 'What we hold to',
		honest: { title: 'Honest', body: "The price, and what it won't do, agreed before we start." },
		privacy: { title: 'Privacy first', body: 'No cookies, no analytics, no trackers here.' },
		free: { title: 'Freebies', body: 'Apps, tools and a game, free for anyone.' }
	}
};

// Everything we make for free, grouped by where it runs rather than by what it is: whether
// something is an application or a tool matters less to a visitor than whether they have to
// install it. The home page and /free-stuff both show each item's short `summary`. An item
// links to its own page on this site (`page`) or to where it runs (`url`): what runs in the
// browser lives on its own subdomain, since it needs JavaScript, which this site promises not to
// send. Install commands stay on each item's own page, below the download buttons.
type FreeItem = {
	name: string;
	summary: string;
	platforms: string;
	label: string;
	sourceUrl: string;
} & (
	{ page: '/honk' | '/hindsight' | '/deskmate' | '/rhodonite' | '/tall-order' } | { url: string }
);

export const AMBER = {
	name: 'Amber',
	summary: 'Lists for to-dos and bucket lists that stay on your device.',
	platforms: 'In any browser',
	url: 'https://amber.itrium.id',
	label: 'Open Amber',
	sourceUrl: 'https://github.com/itriumid/amber'
} satisfies FreeItem;

export const FLINT = {
	name: 'Flint',
	summary:
		'Small tools for everyday jobs: split a bill, make a QR code or a password, shrink a PDF, pick someone at random, and more. Works offline, with no account.',
	platforms: 'In any browser',
	url: 'https://flint.itrium.id',
	label: 'Open Flint',
	sourceUrl: 'https://github.com/itriumid/flint'
} satisfies FreeItem;

export const HONK_ITEM: FreeItem = {
	name: 'Honk',
	summary: 'A soundboard: play any sound with a keyboard shortcut.',
	platforms: 'Mac, Windows and Linux',
	page: '/honk',
	label: 'Download and details',
	sourceUrl: 'https://github.com/itriumid/honk'
};

export const HINDSIGHT_ITEM: FreeItem = {
	name: 'Hindsight',
	summary: 'Keeps the last few minutes of what was said, so you can save it.',
	platforms: 'Mac, Windows and Linux',
	page: '/hindsight',
	label: 'Download and details',
	sourceUrl: 'https://github.com/itriumid/hindsight'
};

export const DESKMATE_ITEM: FreeItem = {
	name: 'Felterra: Deskmate',
	summary:
		'Tompel, from Tall Order, sits on your windows and types when you type. He never sees what.',
	platforms: 'Mac, Windows and Linux',
	page: '/deskmate',
	label: 'Download and details',
	sourceUrl: 'https://github.com/itriumid/felterra-deskmate'
};

export const TALL_ORDER_ITEM: FreeItem = {
	name: 'Felterra: Tall Order',
	summary: 'A pixel art game of cats against giants, to play alone or with friends.',
	platforms: 'Mac, Windows and Linux',
	page: '/tall-order',
	label: 'Download and details',
	sourceUrl: 'https://github.com/itriumid/felterra-tall-order'
};

export const RHODONITE_ITEM: FreeItem = {
	name: 'Rhodonite Theme',
	summary: 'Our graphite and pink, as a color theme for your code editor.',
	platforms: 'Visual Studio Code, Cursor, VSCodium and more',
	page: '/rhodonite',
	label: 'Install and details',
	sourceUrl: 'https://github.com/itriumid/vscode-theme-rhodonite'
};

export const FREE_STUFF = {
	title: 'Freebies: everything Itrium makes for free',
	description:
		'Free applications, tools and games from Itrium, for your browser, Mac, Windows and Linux. No account, no advertisements, and nothing that tracks you.',
	label: 'Freebies',
	heading: 'Freebies',
	introduction:
		'Applications, tools and games that anyone can use at no cost. No account, no advertisements, and nothing about you leaves your device. Some open right in your browser; others you download once.',
	more: SEE_FREE_STUFF,
	// Deskmate has no window of its own: on this page Tompel sits on Hindsight's, and this line,
	// under the computer's windows, says so.
	deskmateHere: 'He has no window of his own. He sits on yours, like that one.',
	// Game mods live inside the games they change, so on this page they sit under the game, the
	// way Deskmate sits under the windows. They lead to /mods.
	mods: {
		heading: 'Game mods',
		body: 'Free mods for games we play, starting with Gleaner, for RimWorld.',
		label: 'See our game mods'
	},
	groups: [
		{
			id: 'browser',
			heading: 'In your browser',
			body: 'Nothing to install. Open it on your phone or your computer, and start.',
			items: [AMBER, FLINT]
		},
		{
			id: 'computer',
			heading: 'On your computer',
			body: 'Download once, for Mac, Windows or Linux. Your computer will ask you to confirm the first time you open it, and each page shows you how.',
			items: [HONK_ITEM, HINDSIGHT_ITEM, DESKMATE_ITEM]
		},
		{
			id: 'games',
			heading: 'Games',
			body: 'Free to download and play, with no advertisements.',
			items: [TALL_ORDER_ITEM]
		},
		{
			id: 'programmers',
			heading: 'For programmers',
			body: "If you write code, this one is for you. If you don't, you can safely skip it.",
			items: [RHODONITE_ITEM]
		}
	]
};

export const FREE_PROMISE =
	"Everything we make for free stays free: no hidden upsell, no account wall and no advertisements. It doesn't collect, track or sell anything, and it's open source, so you can check.";

// "How we work" in one line: why our color is a gray.
export const GRAY_AREA =
	'The honest answer in software usually starts with "it depends". That\'s why our color is graphite, not black: a gray, with pink running through it.';

// How to reach us, wherever a page asks: email first, a direct message offered under it.
export const CONTACT = {
	email: 'Email us',
	dm: { before: "Rather send a DM? We're on ", and: ' and ', after: '.' }
};

export const CONTACT_HEADING = "Tell us what you're stuck on.";
export const CONTACT_BODY = "We'll tell you honestly whether we can help.";
// Under the contact buttons: what to send, so a first message doesn't need a second one.
export const CONTACT_HINT =
	"Write it in your own words: what you're trying to do, and where it's stuck. A screenshot or a link helps, and so does a deadline, if there is one.";

export const NO_TRACKING =
	'This site has no cookies, no analytics and no trackers. It runs no scripts at all.';
// Why the name, in one sentence beside the mark, under "How we work".
export const NAME_STORY =
	'Itrium is Indonesian for yttrium, element 39: quiet, useful and out of sight, which is how we think good software should be.';

// The page shown for a missing address, or when something breaks.
export const ERROR_PAGE = {
	missing: {
		title: "There's nothing here.",
		body: 'The page may have moved. Most links lead to one of these:'
	},
	broken: { title: 'Something went wrong.', body: 'Try again in a moment, or start from here:' }
};

// The download section's own labels, shared by every page with downloads.
export const DOWNLOADS = {
	firstTime: 'The first time you open it:',
	others: 'Other versions',
	releases: 'See all releases',
	fullSteps: 'The full steps, with details',
	source: 'Source code',
	phone: 'These run on a computer, not on a phone. Open this page on your computer to download.'
};

// The Honk page, at /honk. Each release carries its main installers under names without the
// version (Honk_universal.dmg) too, and releases/latest/download/ serves them from the newest
// release, so these links never need changing.
const honkFile = (name: string) =>
	`https://github.com/itriumid/honk/releases/latest/download/${name}`;

export const HONK = {
	title: 'Honk: a free soundboard with global hotkeys',
	description:
		'Honk is a free, open source soundboard for macOS, Windows and Linux. Bind sounds to global hotkeys and play them from anywhere. It makes no network requests at all.',
	tagline: 'A lightweight soundboard for the desktop.',
	introduction:
		"Import your sounds, bind them to global hotkeys, and play them without leaving whatever you're doing. It's free, it's open source, and it makes no network requests at all.",
	// The board at the top of the page: Honk's sample sounds, in the order and the categories the
	// application shows them in. The buttons filter it with CSS alone, so it's a picture you can use,
	// and it says that it's silent.
	board: {
		title: 'Categories',
		body: 'Sort sounds into categories, and filter by them in the main window and the popover.',
		label: "Honk's sound pads",
		filter: 'Show one category',
		all: 'All',
		categories: [
			{ id: 'punchlines', name: 'Punchlines' },
			{ id: 'meeting-bingo', name: 'Meeting Bingo' },
			{ id: 'goose-mode', name: 'Goose Mode' }
		],
		sounds: [
			{ name: 'Ba Dum Tss', category: 'punchlines', hotkey: '1' },
			{ name: 'Sad Trombone', category: 'punchlines', hotkey: '2', playing: true },
			{ name: 'Drumroll, Please', category: 'punchlines' },
			{ name: 'Ta-Da!', category: 'punchlines' },
			{ name: "You're on Mute", category: 'meeting-bingo', hotkey: '3' },
			{ name: 'Per My Last Email', category: 'meeting-bingo' },
			{ name: 'Awkward Crickets', category: 'meeting-bingo', hotkey: '4' },
			{ name: 'Circle Back Siren', category: 'meeting-bingo' },
			{ name: "Honk If You're Happy", category: 'goose-mode', hotkey: '5' },
			{ name: 'Goose on the Loose', category: 'goose-mode' },
			{ name: 'Airhorn of Plenty', category: 'goose-mode', hotkey: '6' },
			{ name: 'Fowl Play', category: 'goose-mode' },
			{ name: 'Mic Drop' }
		] as { name: string; category?: string; hotkey?: string; playing?: boolean }[],
		silent: "These pads are silent: this site runs no scripts. The real ones aren't."
	},
	hotkeys: {
		title: 'Global hotkeys',
		body: 'Give any sound its own shortcut, and play it from whichever application you have open.'
	},
	popover: {
		title: 'A menu bar popover',
		body: 'On macOS, search your sounds and play your favorites from the menu bar, without switching windows.',
		alt: 'The menu bar popover: a search field, category chips and six favorite sounds'
	},
	share: {
		title: 'Share a whole board',
		body: "Export your sounds as one .honk file for someone else to import. Before anything is added, they see what's new and where it goes, and hotkeys only come along if they say so.",
		alt: 'The import preview: 13 new sounds, where each goes, and an unticked box to import their hotkeys'
	},
	// `settings` are the two outputs as Honk's own settings name them, drawn beside a pad.
	outputs: {
		title: 'Two outputs at once',
		body: 'Play through your headphones and a virtual audio cable together, so you hear exactly what your call or stream hears.',
		settings: [
			{ label: 'Output', name: 'Headphones' },
			{ label: 'Also play on', name: 'Virtual cable' }
		]
	},
	// `palettes` are the stickers under it; src/app.css colors each, by its id.
	colors: {
		title: 'Pick your colors',
		body: 'Stay with Rhodonite, our graphite and pink, or switch to Catppuccin Mocha, Macchiato or Frappé. Each comes in light and dark, and every one is checked for readable contrast.',
		palettes: [
			{ id: 'rhodonite', name: 'Rhodonite' },
			{ id: 'catppuccin-mocha', name: 'Catppuccin Mocha' },
			{ id: 'catppuccin-macchiato', name: 'Macchiato' },
			{ id: 'catppuccin-frappe', name: 'Frappé' }
		]
	},
	library: {
		title: 'Your sounds stay yours',
		body: 'Sounds are copied into your library, so moving the originals never breaks anything. Nothing is uploaded, ever.'
	},
	downloads: [
		{
			system: 'macOS',
			note: 'One download for every Mac, Apple silicon or Intel.',
			primary: { label: 'Download for Mac', url: honkFile('Honk_universal.dmg') },
			others: [],
			installHint: 'Or with Homebrew (click the command to select it):',
			install: 'brew install itriumid/tap/honk'
		},
		{
			system: 'Windows',
			note: 'Windows 10 or 11.',
			primary: { label: 'Download for Windows', url: honkFile('Honk_x64-setup.exe') },
			others: [
				{ label: 'Windows on ARM', url: honkFile('Honk_arm64-setup.exe') },
				{ label: '32-bit Windows', url: honkFile('Honk_x86-setup.exe') }
			],
			installHint: 'Or with winget, in a terminal (click the command to select it):',
			install: 'winget install Itrium.Honk'
		},
		{
			system: 'Linux',
			note: 'Debian, Ubuntu, Fedora, openSUSE and the rest.',
			primary: { label: 'Download .deb', url: honkFile('Honk_amd64.deb') },
			others: [
				{ label: '.rpm', url: honkFile('Honk.x86_64.rpm') },
				{ label: 'AppImage', url: honkFile('Honk_amd64.AppImage') },
				{ label: 'ARM .deb', url: honkFile('Honk_arm64.deb') },
				{ label: 'ARM .rpm', url: honkFile('Honk.aarch64.rpm') },
				{ label: 'ARM AppImage', url: honkFile('Honk_aarch64.AppImage') }
			]
		}
	],
	allDownloads: {
		body: 'The .msi installers, portable Windows executables and every earlier version are on the releases page.',
		url: 'https://github.com/itriumid/honk/releases'
	},
	unsigned: {
		heading: 'Your computer will ask you to confirm, once',
		body: "Signing certificates cost money every year, and Honk is free, so it isn't signed by a verified developer yet. It's built from its public source code, on GitHub's machines, but your system can't know that, so it asks the first time.",
		steps: [
			{
				system: 'macOS',
				body: 'Open Honk once and click Done on the warning. Then open System Settings, go to Privacy & Security, and click Open Anyway next to the message about Honk.'
			},
			{
				system: 'Windows',
				body: 'When SmartScreen says "Windows protected your PC", click More info, then Run anyway.'
			},
			{
				system: 'Linux',
				body: 'No warning. For the AppImage, make it executable first: chmod +x, then run it.'
			}
		],
		moreUrl:
			'https://github.com/itriumid/honk#honk-isnt-signed-so-your-system-will-warn-you-the-first-time'
	},
	sourceUrl: 'https://github.com/itriumid/honk'
};

const hindsightFile = (name: string) =>
	`https://github.com/itriumid/hindsight/releases/latest/download/${name}`;

export const HINDSIGHT = {
	title: 'Hindsight: keep the last few minutes of what was said',
	description:
		'Hindsight is a free, open source app for macOS, Windows and Linux that keeps the last few minutes of what was said in memory, so you can save it when it turns out to matter. Encrypted, local, and it never goes online.',
	tagline: "Keep the last few minutes, so you don't have to.",
	introduction:
		"Someone walks up and says something you'll want to check later, but it's over before you'd think to record. Hindsight was already listening: it keeps the last few minutes in memory and forgets anything older. When it matters, you save it.",
	// The page's opening is the application's timeline, in its own words, drawn rather than captured
	// so its buttons work. They choose how much of what's held to save; `id` is also what
	// src/app.css looks for.
	held: {
		from: 'Recording from MacBook Air Microphone',
		amount: {
			before: 'Holding the last ',
			figure: '1 h 17 min',
			after: ' of up to 3 h 0 min, in memory only.'
		},
		start: '13:05:45',
		end: '14:22:53',
		save: 'Choose how much to save, and see it on the timeline',
		choices: [
			{ id: 'minute', label: 'Last minute' },
			{ id: 'five', label: 'Last 5 minutes' },
			{ id: 'fifteen', label: 'Last 15 minutes' },
			{ id: 'choose', label: 'Choose…' }
		]
	},
	timeline: {
		title: 'Go back to when it started',
		body: 'Choose… opens a timeline of everything Hindsight holds, up to three hours. Quiet stretches show where a conversation began: drag the start and the end there, listen to check, and save exactly that.'
	},
	menu: {
		title: 'From the menu bar',
		body: 'Save the last minute, 5 minutes or 15 minutes, or open the timeline, without opening a window. A shortcut you choose saves from any application.',
		alt: 'The menu bar menu: what Hindsight is recording from, how much it holds, and the ways to save'
	},
	colors: {
		title: 'Pick your colors',
		body: "Rhodonite, Itrium's own, or one of three Catppuccin flavors, each in light and dark. Every palette meets level AA contrast, which we check before any of them ships.",
		alt: "Hindsight's main window in a Catppuccin palette"
	},
	// In this order: each is drawn as a strip of the same sound.
	promises: [
		{
			title: 'In memory only',
			body: 'Nothing is written to disk until you save a clip. Until then, the last few minutes exist only in memory.'
		},
		{
			title: 'Encrypted while it waits',
			body: 'The buffer is encrypted with a key that exists only while Hindsight runs, so even if your system swaps memory to disk, it writes scrambled bytes.'
		},
		{
			title: 'Never leaves your computer',
			body: 'Hindsight makes no network requests. Clips are ordinary audio files in a folder you choose.'
		}
	],
	features: [
		{
			title: 'Up to three hours',
			body: 'Keep 15 minutes or up to three hours. Three hours takes about 22 MB of memory and a little over one percent of a processor core.'
		},
		{
			title: 'A fallback microphone',
			body: 'Record from your phone or a headset; if it disconnects or goes quiet, Hindsight switches to a fallback and back again by itself.'
		},
		{
			title: 'Your clips, playable anywhere',
			body: 'Play clips inside Hindsight, or export them as WAV for any other application. Delete them for good when you no longer need them.'
		},
		{
			title: 'Starts when you log in',
			body: "Hindsight can start quietly in the menu bar when you log in. It's off until you turn it on, since starting means recording."
		}
	],
	people: {
		heading: 'Recording people',
		body: "In many places, recording a conversation needs the consent of everyone in it. Hindsight shows that it's recording, and your system shows its microphone indicator, but whether recording is allowed where you are is up to you. Let the people around you know."
	},
	downloads: [
		{
			system: 'macOS',
			note: 'One download for every Mac, Apple silicon or Intel.',
			primary: { label: 'Download for Mac', url: hindsightFile('Hindsight_universal.dmg') },
			others: [],
			install: 'brew install itriumid/tap/hindsight'
		},
		{
			system: 'Windows',
			note: 'Windows 10 or 11.',
			primary: { label: 'Download for Windows', url: hindsightFile('Hindsight_x64-setup.exe') },
			others: [
				{ label: 'Windows on ARM', url: hindsightFile('Hindsight_arm64-setup.exe') },
				{ label: '32-bit Windows', url: hindsightFile('Hindsight_x86-setup.exe') }
			]
		},
		{
			system: 'Linux',
			note: 'Debian, Ubuntu, Fedora, openSUSE and the rest.',
			primary: { label: 'Download .deb', url: hindsightFile('Hindsight_amd64.deb') },
			others: [
				{ label: '.rpm', url: hindsightFile('Hindsight.x86_64.rpm') },
				{ label: 'AppImage', url: hindsightFile('Hindsight_amd64.AppImage') },
				{ label: 'ARM .deb', url: hindsightFile('Hindsight_arm64.deb') },
				{ label: 'ARM .rpm', url: hindsightFile('Hindsight.aarch64.rpm') },
				{ label: 'ARM AppImage', url: hindsightFile('Hindsight_aarch64.AppImage') }
			]
		}
	],
	installHint: 'Or with Homebrew (click the command to select it):',
	allDownloads: {
		body: 'The .msi installers, portable Windows executables and every earlier version are on the releases page.',
		url: 'https://github.com/itriumid/hindsight/releases'
	},
	unsigned: {
		heading: 'Your computer will ask you to confirm, once',
		body: "Signing certificates cost money every year, and Hindsight is free, so it isn't signed by a verified developer yet. It's built from its public source code, on GitHub's machines, but your system can't know that, so it asks the first time. It will also ask whether Hindsight may use the microphone.",
		steps: [
			{
				system: 'macOS',
				body: 'Open Hindsight once and click Done on the warning. Then open System Settings, go to Privacy & Security, and click Open Anyway next to the message about Hindsight.'
			},
			{
				system: 'Windows',
				body: 'When SmartScreen says "Windows protected your PC", click More info, then Run anyway.'
			},
			{
				system: 'Linux',
				body: 'No warning. For the AppImage, make it executable first: chmod +x, then run it.'
			}
		]
	},
	sourceUrl: 'https://github.com/itriumid/hindsight'
};

// The Rhodonite page, at /rhodonite: the palette, and the editor theme made from it. The theme is
// on Open VSX, which most editors built on Visual Studio Code install from, but not on
// Microsoft's marketplace, which Visual Studio Code itself uses.
export const RHODONITE = {
	title: 'Rhodonite: our color palette, for your editor',
	description:
		"Rhodonite, Itrium's palette, as a free color theme for Visual Studio Code, Cursor, VSCodium and other editors: graphite with pink running through it, in dark and light, every color readable at level AA.",
	tagline: 'Graphite, with pink running through it.',
	introduction:
		'Rhodonite is our palette, named after the mineral. It colors everything we make, and now it can color your editor too: a theme for Visual Studio Code and the editors built on it, in dark and light.',
	sample: 'A short TypeScript file in the Rhodonite theme',
	pink: {
		heading: 'Pink means something',
		body: "Most of the window stays graphite and gray. Pink marks the few things worth finding at a glance: the cursor, the active tab, what has focus, and the button that does the main thing. In code, it's the keywords. Everything else gets a quieter color that sits next to the pink instead of competing with it.",
		// The pink button in the window drawn beside it, which holds nothing else to read.
		button: 'Commit'
	},
	readable: {
		title: 'Readable, not just pretty',
		body: 'Every color meets level AA of the Web Content Accessibility Guidelines, in dark and light, on every surface it sits on: the editor, the current line, a selection, every menu. A test checks every pairing before a version ships.'
	},
	system: {
		title: 'Follows your system',
		body: "Rhodonite when your computer is in dark mode, Rhodonite Light when it's in light mode, if you let it switch."
	},
	everywhere: {
		title: 'One palette everywhere',
		body: 'The theme takes its colors from the same place as Honk and Hindsight, so our editor, our applications and our website never drift apart.',
		honk: 'Honk in Rhodonite',
		hindsight: "Hindsight's timeline in Rhodonite"
	},
	// Shown as paint chips. A color with one value is the same in dark and light.
	colors: {
		heading: 'The colors',
		palette: [
			{ name: 'Graphite', use: 'Backgrounds, and text in light mode', dark: '#2B2B2B' },
			{ name: 'Pastel pink', use: 'The one accent', dark: '#FEBFCA' },
			{ name: 'Deep rose', use: 'Pink as a line in light mode', dark: '#C46475' },
			{ name: 'Off-white', use: 'Text in dark mode', dark: '#F2F2F2' },
			{ name: 'Muted gray', use: 'Secondary text and comments', dark: '#AAAAAA', light: '#6B6B6B' }
		],
		code: [
			{ name: 'Sage', use: 'Strings', dark: '#A9C9A0', light: '#3F7339' },
			{ name: 'Sand', use: 'Numbers and constants', dark: '#E6CF98', light: '#7F6216' },
			{ name: 'Blue', use: 'Functions and links', dark: '#9FB5D8', light: '#3A5F93' },
			{ name: 'Teal', use: 'Types and classes', dark: '#9DCEC7', light: '#2F7069' },
			{ name: 'Rose', use: 'Errors and deletions', dark: '#F58C9D', light: '#B03A4F' }
		],
		paletteLabel: 'Palette',
		codeLabel: 'Code',
		darkLabel: 'dark',
		lightLabel: 'light'
	},
	install: {
		heading: 'Install',
		openVsx: {
			heading: 'Cursor, VSCodium, Windsurf, Antigravity and other editors that use Open VSX',
			body: 'Search for Rhodonite in the Extensions view, or run:',
			command: 'code --install-extension itrium.rhodonite',
			note: "with your editor's own command in place of code.",
			linkLabel: 'Rhodonite on Open VSX',
			url: 'https://open-vsx.org/extension/itrium/rhodonite'
		},
		vscode: {
			heading: 'Visual Studio Code',
			body: "It isn't on Microsoft's marketplace yet. Download the .vsix from the latest release, then run code --install-extension with the file.",
			linkLabel: 'Latest release',
			url: 'https://github.com/itriumid/vscode-theme-rhodonite/releases/latest'
		},
		then: 'Then choose Rhodonite or Rhodonite Light under Preferences: Color Theme. To switch with your system, add this to your settings:',
		settings: `{
  "window.autoDetectColorScheme": true,
  "workbench.preferredDarkColorTheme": "Rhodonite",
  "workbench.preferredLightColorTheme": "Rhodonite Light"
}`
	},
	sourceUrl: 'https://github.com/itriumid/vscode-theme-rhodonite'
};

// The Felterra: Deskmate page, at /deskmate. Its files keep one name from release to release
// (FelterraDeskmate_macos_universal.dmg), so each link always fetches the newest.
const deskmateFile = (name: string) =>
	`https://github.com/itriumid/felterra-deskmate/releases/latest/download/FelterraDeskmate_${name}`;

export const DESKMATE = {
	title: 'Felterra: Deskmate, a cat who keeps you company at your desk',
	description:
		'Felterra: Deskmate is a free, open source desktop companion for macOS, Windows and Linux: Tompel, from Felterra: Tall Order, sits on top of your windows and stomps along when you type. It knows that you type, never what.',
	tagline: 'A cat on your windows who types when you type.',
	// The game's name between these is the link to its page.
	introduction: {
		before: 'Tompel, from ',
		after:
			", sits on top of your other windows. When you type, he stomps along: he kneads when you type slowly and goes into a frenzy when you're flying. When you stop, he looks about, washes his face, yawns, and after a few quiet minutes dozes off until you come back."
	},
	sitting: 'Tompel, sitting on top of a window',
	features: [
		{
			title: 'Pet him, move him',
			body: "Click him to pet him, and drag him anywhere. On the Tiny size he fits on the taskbar. Clicks anywhere he hasn't drawn go through to whatever is behind him."
		},
		{
			title: 'A timer',
			body: "Set one from his menu: he counts down above his head and calls you when it's up."
		},
		{
			title: 'Break reminders',
			body: 'After a stretch of steady work, 50 minutes unless you change it, he suggests getting up. Five minutes away from the keyboard counts as a break.'
		},
		{
			title: 'Starts with your computer, if asked',
			body: "Off unless you switch it on. It makes one entry, in each system's own way, and switching it off takes that away."
		}
	],
	privacy: {
		heading: 'He knows that you type, never what',
		// Drawn above the words: what's typed in a window, and all that reaches him of it.
		typed: 'the kris, the golok, the bamboo sp',
		body: [
			"To stomp along, Deskmate has to be told when you type: the same kind of access a keylogger has. So the part that listens turns every key and click into one word, key or click, and that's all that leaves it. No key, no character, no text: only a few times, in memory until he quits, like when your recent keys went down, to know how fast to stomp, and when you last typed or clicked, for naps and breaks.",
			'It sends nothing anywhere unless you switch on "Tell me when there\'s a new version": then, each time it starts, it asks GitHub for the latest version, and GitHub sees your internet address, as with any request. Nothing about you or your computer is in the question, and nothing is downloaded. No account, no analytics; updates come from wherever you downloaded it.'
		],
		link: 'What it sees, and where to check',
		url: 'https://github.com/itriumid/felterra-deskmate/blob/main/PRIVACY.md'
	},
	typing: {
		heading: 'Letting him see you type',
		steps: [
			{
				system: 'macOS',
				body: 'The first time, macOS asks for Input Monitoring. Switch on Felterra Deskmate there, and he notices the next key you press.'
			},
			{ system: 'Windows', body: 'Nothing to do.' },
			{
				system: 'Linux',
				body: 'Add yourself to the input group, then log out and in again:',
				command: 'sudo usermod -aG input $USER',
				note: 'That group can read every key you press, for any program you run, so join it knowingly.'
			}
		],
		without: 'Without it he does everything else: looks about, naps, and keeps your timers.',
		wayland:
			'Under Wayland he looks straight ahead instead of at your cursor, and GNOME can put him behind your windows; KDE Plasma, Sway and Hyprland keep him on top. Under X11 everything works.'
	},
	downloads: [
		{
			system: 'macOS',
			note: 'One download for every Mac, Apple silicon or Intel.',
			primary: { label: 'Download for Mac', url: deskmateFile('macos_universal.dmg') },
			others: []
		},
		{
			system: 'Windows',
			note: 'Windows 10 or 11.',
			primary: { label: 'Download for Windows', url: deskmateFile('windows_x64-setup.exe') },
			others: [
				{ label: 'Windows on ARM', url: deskmateFile('windows_arm64-setup.exe') },
				{ label: '.msi', url: deskmateFile('windows_x64.msi') }
			]
		},
		{
			system: 'Linux',
			note: 'Debian, Ubuntu, Fedora, openSUSE and the rest.',
			primary: { label: 'Download .deb', url: deskmateFile('linux_amd64.deb') },
			others: [
				{ label: '.rpm', url: deskmateFile('linux_x86_64.rpm') },
				{ label: 'AppImage', url: deskmateFile('linux_amd64.AppImage') },
				{ label: 'ARM .deb', url: deskmateFile('linux_arm64.deb') },
				{ label: 'ARM .rpm', url: deskmateFile('linux_aarch64.rpm') },
				{ label: 'ARM AppImage', url: deskmateFile('linux_aarch64.AppImage') }
			]
		}
	],
	allDownloads: {
		body: 'Portable Windows executables and every earlier version are on the releases page. The same builds are on itch.io.',
		url: 'https://github.com/itriumid/felterra-deskmate/releases'
	},
	store: { label: 'Get it on itch.io', url: 'https://itrium.itch.io/felterra-deskmate' },
	unsigned: {
		heading: 'Your computer will ask you to confirm, once',
		body: "Signing certificates cost money every year, and Deskmate is free, so it isn't signed by a verified developer yet. It's built from its public source code, on GitHub's machines, but your system can't know that, so it asks the first time.",
		steps: [
			{
				system: 'macOS',
				body: 'Open Deskmate once and click Done on the warning. Then open System Settings, go to Privacy & Security, and click Open Anyway next to the message about Felterra Deskmate.'
			},
			{
				system: 'Windows',
				body: 'When SmartScreen says "Windows protected your PC", click More info, then Run anyway.'
			},
			{
				system: 'Linux',
				body: 'No warning. For the AppImage, make it executable first: chmod +x, then run it.'
			}
		]
	},
	sourceUrl: 'https://github.com/itriumid/felterra-deskmate',
	// Deskmate for Herdr: the same Tompel as a layout and mod for Herdr, installed from its
	// repository until it's listed in Herdr's own gallery.
	herdr: {
		heading: 'Tompel in Herdr, too',
		body: "Felterra: Deskmate for Herdr moves him into Herdr, an app for running coding agents, as a layout and a mod. There he watches your agents instead of your typing: he walks to the space that needs you, sits up pleased when an agent finishes, and keeps notes of what happened while you looked away. Five small games pass the wait. He comes in Itrium's own pinks, or in Catppuccin's Mocha, Macchiato and Frappé, with Latte for daylight.",
		privacy:
			"The same promise: Herdr doesn't hand keystrokes to mods, and this one doesn't ask. It reads what your agents are doing and the names of your spaces, tabs and branches, and sends nothing anywhere. On a Mac, the top bar can also show your processor, memory, storage and battery. Those meters start switched off; switch one on and it asks macOS's own tools, and what they report stays in the window.",
		install: "Install it from its repository, then pick Deskmate in Herdr's Settings › Look:",
		commands: [
			'git clone https://github.com/itriumid/felterra-deskmate-herdr',
			'cd felterra-deskmate-herdr',
			'./tools/install.sh'
		],
		about: { label: 'What Herdr is', url: 'https://herdr.dev' },
		sourceUrl: 'https://github.com/itriumid/felterra-deskmate-herdr'
	}
};

// The Felterra: Tall Order page, at /tall-order. Its builds are named without the version
// (FelterraTallOrder_windows_x86_64.zip), and releases/latest/download/ serves them from the
// newest release, so these links never need changing.
const tallOrderFile = (name: string) =>
	`https://github.com/itriumid/felterra-tall-order/releases/latest/download/${name}`;

export const TALL_ORDER = {
	title: 'Felterra: Tall Order, a free game of cats against giants',
	description:
		'Felterra: Tall Order is a free pixel art game for Windows, macOS and Linux: a cat named Tompel and his village take their forest back from the company clearing it, one area at a time.',
	tagline: 'A crew of cats against giants.',
	introduction:
		"A company has stamped Tompel's forest idle land and sent its machines in. Fight your way through it area by area, bring your village back from ruin, and find out who's behind it all. It's early days: the game is a work in progress, and we're building it in the open.",
	// Each is shown beside its part of a screenshot (src/lib/tall-order/Crop.svelte).
	fight: {
		title: 'You steer, the cat fights',
		body: "Tompel's weapons aim and strike on their own, one in his mouth and one in his tail, while you move him, dodge, and choose what he grows into. Every level brings a choice of three cards: a new weapon, gear he wears where you can see it, or a new trick for his dodge. Play with a keyboard or an Xbox, PlayStation or Nintendo controller, and change any key or button.",
		alt: 'Tompel in a fight: rats closing in from every side, and a company worker towering over him',
		// Cut from the same screenshot, as the game writes them on the cards.
		cards: {
			label: 'Three cards to choose his next upgrade from',
			names: ['Crescent blade, common', 'Bag of marbles, uncommon', 'Hard hat, rare']
		}
	},
	map: {
		title: 'Free the forest, area by area',
		body: 'Seven hand-made places, each with its own goal and its own boss: break the rat nests, free the caged, wreck the saws. Each looks wrecked while the company holds it. Free it, and the forest grows back, a little more every time you return. Or play Endless, a fresh clearing every run, alone or with up to three friends online.',
		alt: 'The map of the forest: five areas freed under our flags, the log slide still held by the company, the rest not yet found'
	},
	village: {
		title: 'A village that comes back',
		body: "Every cat you free comes home, and the story brings the village back with them: a smith for the forge, a weaver for new looks for you and the village, a carpenter for the longhouse. Jogiboy, who lives next door to the Elder, finds you things while you're out.",
		alt: 'The village restored: thatched huts, a well, a market stall, and the cats who live there'
	},
	elder: {
		title: 'Everyone speaks for themselves',
		body: 'The cast tell the story in their own words, with a portrait for every mood. Every scene can be hurried along or skipped, or set to wait until you have read each line.',
		alt: 'The Elder, a gray cat, laughing',
		name: 'The Elder',
		says: 'Tompel! Look at you. Did nobody feed you down there?'
	},
	features: [
		{
			title: 'Honest physics',
			body: "Anything that moves, falls or breaks does it through the physics, never a canned animation. A felled giant crushes whatever is under him, his own dogs included, and a machine wears every hit it's taken until it breaks apart."
		},
		{
			title: 'Fair warning',
			body: "Every hit is shown before it lands: a shadow before a boot comes down, a crouch before a dog leaps. A card's rarity shows in its shape as well as its color."
		},
		{
			title: 'Everything has a story',
			body: 'Every weapon, piece of gear and trick has a line on where it came from, many of them from Indonesia: the kris, the golok, the bamboo spear.'
		},
		{
			title: 'Satire, not cynicism',
			body: "The company is made up, and so is the agency it works with, but the way the land gets cleared isn't. The joke is the system, never the people caught up in it."
		}
	],
	free: {
		heading: 'Free, and how it will pay for itself',
		body: "Tall Order is free to download and play, with no advertisements and nothing that tracks you. What it does send, and how to turn each off, is in its privacy policy, and on its Privacy and terms page, under Settings. We haven't worked out yet how it can pay its own way. Whatever we choose, we'll say so plainly before it happens, and the game you can download stays free."
	},
	art: {
		heading: 'How the art is made, for now',
		body: "For now, the game's pixel art, sounds and music are made with AI tools. They're placeholders: a way to build and test a whole game before there's money to pay anyone for it. Once Tall Order earns enough, we want real artists and musicians to replace them, piece by piece, and to credit them by name."
	},
	together: {
		heading: 'Make it with us',
		body: "If you draw pixel art, make sound or music, or build games, and Tall Order is something you'd like to work on, write to us or find us on Discord. We'd love to hear from you."
	},
	downloads: [
		{
			system: 'Windows',
			note: 'Windows 10 or 11, 64-bit.',
			primary: {
				label: 'Download for Windows',
				url: tallOrderFile('FelterraTallOrder_windows_x86_64.zip')
			},
			others: []
		},
		{
			system: 'macOS',
			note: 'One download for every Mac, Apple silicon or Intel.',
			primary: {
				label: 'Download for Mac',
				url: tallOrderFile('FelterraTallOrder_macos_universal.zip')
			},
			others: []
		},
		{
			system: 'Linux',
			note: 'Any distribution, on 64-bit Intel and AMD, or ARM.',
			primary: {
				label: 'Download for Linux',
				url: tallOrderFile('FelterraTallOrder_linux_x86_64.zip')
			},
			others: [{ label: 'ARM', url: tallOrderFile('FelterraTallOrder_linux_arm64.zip') }]
		}
	],
	downloadsNote: 'Each is a zip: unzip it and run the game inside.',
	allDownloads: {
		body: 'Every earlier version, and checksums for each download, are on the releases page. The same builds are on itch.io, whose app keeps the game up to date for you.',
		url: 'https://github.com/itriumid/felterra-tall-order/releases'
	},
	store: { label: 'Get it on itch.io', url: 'https://itrium.itch.io/felterra-tall-order' },
	unsigned: {
		heading: 'Your computer will ask you to confirm, once',
		body: "Signing certificates cost money every year, and Tall Order is free, so it isn't signed by a verified developer yet. It's built from its public source code, on GitHub's machines, but your system can't know that, so it asks the first time.",
		steps: [
			{
				system: 'Windows',
				body: 'When SmartScreen says "Windows protected your PC", click More info, then Run anyway.'
			},
			{
				system: 'macOS',
				body: 'Open the game once and click Done on the warning. Then open System Settings, go to Privacy & Security, and click Open Anyway next to the message about Felterra Tall Order.'
			},
			{
				system: 'Linux',
				body: 'No warning. Make the game executable first if your file manager asks: chmod +x, then run it.'
			}
		]
	},
	sourceUrl: 'https://github.com/itriumid/felterra-tall-order'
};

// Game mods, at /mods, one section per game, each mod with its own page under /mods. They sit
// under Freebies: /free-stuff links here from its games, and every mod page leads back.
// Ludeon's license for RimWorld mods sets rules for these pages: no page title or address starts
// with "RimWorld" (naming the game a mod is for is fine, and so is a section heading that groups
// mods by game), it's always spelled RimWorld, nothing here asks for donations, and its notice
// below appears with every RimWorld mod.
export const LUDEON_NOTICE =
	'Portions of the materials used to create this mod are trademarks and/or copyrighted works of Ludeon Studios Inc. All rights reserved by Ludeon. This mod is not official and is not endorsed by Ludeon.';

// The Steam Workshop page, once Gleaner is published there. Until then the page says it's coming
// and offers the zip; set this and the Workshop's button leads step one.
const GLEANER_WORKSHOP_URL: string | undefined =
	'https://steamcommunity.com/sharedfiles/filedetails/?id=3855553297';

export const GLEANER_MOD = {
	name: 'Gleaner: Carcasses & Corpses',
	// The same name in its two parts, for its own page's heading.
	short: 'Gleaner',
	rest: 'Carcasses & Corpses',
	summary:
		'Carcasses rot because nobody notices them. Gleaner notices for you, allows the ones that are safe to fetch, and tells you about the rest before they rot.',
	facts: ['RimWorld 1.7, with Harmony', "Load order doesn't matter", 'Safe to add or remove'],
	page: '/mods/gleaner',
	label: 'Details and download',
	// What the mod does on one line, under its name on /mods.
	line: 'Notices carcasses before they rot.',
	// Its roadmap, kept in step with the repository's milestones: what the newest version added,
	// what was there before it, and what's planned without a version. Update it with each release,
	// and give a milestone in progress its own lane.
	roadmap: [
		{
			name: 'Out now',
			version: '0.2.0',
			current: true,
			items: [
				'Messages about carcasses',
				'Letters for the ones worth a detour',
				'A count of carcasses lost to rot'
			]
		},
		{
			name: 'Since the start',
			version: '0.1.0',
			items: [
				'Carcass detection',
				'Allowing carcasses once safe',
				'The rotting alert',
				'Settings that say what they cost'
			]
		},
		{ name: 'Later', items: ['Translations from players'] }
	],
	milestones: 'https://github.com/itriumid/gleaner/milestones',
	sourceUrl: 'https://github.com/itriumid/gleaner'
} as const;

export const MODS = {
	title: 'Game mods: free, open source mods from Itrium',
	description:
		'Free, open source game mods from Itrium, starting with Gleaner for RimWorld 1.7. Performance first: no map scans, nothing patched while you play, and no save that depends on them.',
	heading: 'Game mods',
	tagline: 'Free, for the games we play.',
	introduction:
		'Small mods for games we play, made the way we make everything else: free means free, the source is open, and performance comes first. A mod should never cost your game more than it gives.',
	more: 'See all our game mods',
	roadmapLabel: 'Roadmap',
	milestones: 'Every milestone on GitHub',
	games: [
		{
			id: 'rimworld',
			heading: 'RimWorld',
			body: 'For RimWorld 1.7, the colony sim by Ludeon Studios.',
			mods: [GLEANER_MOD],
			notice: LUDEON_NOTICE
		}
	]
};

// The Gleaner page, at /mods/gleaner. What it does follows its design (DESIGN.md in its
// repository); the cost of each part, and the one measured figure, come from there too.
export const GLEANER = {
	title: 'Gleaner: Carcasses & Corpses, a free mod that saves carcasses from rot',
	description:
		"Gleaner is a free, open source mod for RimWorld 1.7 that notices carcasses before they rot: it allows the ones the game forbids once they are safe to fetch, and lists the rest with the reason nobody has come. No map scans, load order doesn't matter, and it can be added to or removed from a running game.",
	tagline: 'It notices carcasses before they rot.',
	introduction:
		'Carcasses rot because nobody notices them: a warg kills a deer at the edge of the map, a hunter gets drafted mid-haul, a manhunter pack leaves fifteen bodies behind. Gleaner notices for you. A mod for RimWorld 1.7, free and open source.',
	// The page's opening, and the picture on /mods: the mod's alert with its own words, drawn plainly
	// rather than pictured, since no screenshot of it exists.
	alert: {
		label: "Gleaner's alert, with four carcasses in it",
		title: 'Carcasses rotting (4)',
		body: 'These carcasses will rot before anyone uses them.',
		carcasses: [
			{ animal: 'Muffalo', rots: 'rots in 2d', reason: 'stored, but not cold enough' },
			{ animal: 'Alpaca', rots: 'rots in 2d', reason: 'allowed, nobody hauling yet' },
			{ animal: 'Deer', rots: 'rots in 2d', reason: 'allowed, nobody hauling yet' },
			{ animal: 'Wild boar', rots: 'rots in 2d', reason: 'allowed, nobody hauling yet' }
		],
		hint: 'Click to jump to the most urgent; click again for the next.'
	},
	otherWays: 'Other ways to get it',
	// One carcass's life, from death to rot, and where Gleaner steps in. Shown as a line across the
	// desk. `gleaner` marks Gleaner's own stop.
	life: {
		label: 'One carcass, from death to rot',
		stops: [
			{
				when: 'It dies',
				body: 'A warg kills a deer at the edge of the map. The game forbids the carcass, so nobody comes for it.'
			},
			{
				when: 'Within about 4 seconds',
				body: "Gleaner checks it on the game's own tick: explored ground, no hostiles near, a colonist can reach it, no predator still eating. If it passes, it's allowed.",
				gleaner: true
			},
			{
				when: 'While nobody hauls it',
				body: 'The alert lists it, soonest to rot first, with the reason: a predator eating, no hauler yet, out of reach.'
			},
			{
				when: 'Two and a half days',
				body: 'At normal temperatures, this is when it rots. Without Gleaner, nobody noticed.'
			}
		]
	},
	featuresHeading: 'What it does',
	features: [
		{
			title: 'Allows what the game forbids',
			body: "Animals that die in the wild, and what raids and manhunter packs leave behind, are forbidden. Gleaner allows them once they're safe to fetch, and waits while a predator is still eating, since it would only forbid its kill again."
		},
		{
			title: 'An alert before it rots',
			body: 'A standing alert, not a message that scrolls away. It lists every carcass that will rot before anyone uses it, soonest first. Click it to jump to the most urgent. Messages and letters are there too, off until you turn them on.'
		},
		{
			title: 'You decide what counts',
			body: "Wild deaths, hunting kills nobody hauled, raid leftovers, storage that isn't cold enough, your own dead animals: each has its own switch. Ignore the species you never want to hear about."
		},
		{
			title: 'Works with other mods',
			body: "It uses the game's own ways in, and its one Harmony patch runs while the game loads, never while you play. Gleaner judges every carcass by what every death has: its faction, whether the game forbade it, the kind of creature. So modded factions, disasters and creatures are covered too, and you choose whether insects, humanlikes, your own animals and other creatures count."
		}
	],
	settings: {
		heading: 'Every setting says what it costs',
		body: "Everything is configurable, with sensible defaults. Point at a setting and the window says what it does, when it runs, what it costs, and what happens when it's off, so you can trade a feature for speed knowing exactly what you give up.",
		sampleLabel: "One setting's explanation",
		sample: {
			name: 'Wait for hostiles to leave',
			body: "Holds back a carcass while an enemy or a manhunting animal is within the radius below, so colonists aren't sent toward danger.",
			lines: [
				{ term: 'Runs', text: 'once per carcass, then on each recheck while it waits.' },
				{ term: 'Cost', text: "Small (goes through the map's list of hostile targets)." },
				{ term: 'Off', text: 'carcasses are allowed even with danger close by.' }
			]
		}
	},
	performance: {
		heading: 'Performance comes first',
		body: 'It outranks features. Gleaner adds no work to every frame and no timer of its own: it rides on the tick the game already gives every corpse.',
		// The figure between these is the one the sentence leans on, underlined.
		measured: {
			before: 'Measured in the game with a thousand carcasses on the map: about ',
			figure: 'a quarter of a microsecond',
			after: ' per carcass, once every 250 ticks, decisions included.'
		},
		promises: [
			{
				title: 'Never scans the map',
				body: 'It hears when a corpse appears or leaves, and keeps a short list. The alert reads that list; nothing searches for anything.'
			},
			{
				title: 'Any load order',
				body: "Its one Harmony patch runs while the game loads, never while you play, so it's unlikely to clash with other mods."
			},
			{
				title: 'Safe to add or remove',
				body: 'It saves only a few plain values on carcasses, which the game skips without it, so you can add it to a running game, or take it out, without errors.'
			}
		]
	},
	// How to get it: three steps, and the third is Gleaner's job. Each way to get it has its
	// own line in steps one and two, so a Workshop player and a zip player both find their path.
	install: {
		label: 'Install Gleaner in three steps',
		requires: 'For RimWorld 1.7 with Harmony, on Windows, macOS and Linux.',
		get: {
			title: 'Get it',
			workshop: {
				name: 'Steam Workshop',
				note: 'Subscribe to it and to Harmony, which it needs, and Steam keeps both up to date.',
				label: 'Subscribe on Steam',
				url: GLEANER_WORKSHOP_URL,
				soon: 'Coming to the Steam Workshop with the first release.'
			},
			zip: {
				name: 'Zip from GitHub',
				note: 'The newest release, for any copy of the game. You need Harmony too.',
				label: 'Download Gleaner.zip',
				url: 'https://github.com/itriumid/gleaner/releases/latest/download/Gleaner.zip'
			},
			releases: 'https://github.com/itriumid/gleaner/releases',
			harmony: {
				label: 'Get Harmony',
				url: 'https://github.com/pardeike/HarmonyRimWorld/releases/latest'
			}
		},
		turnOn: {
			title: 'Turn it on',
			ways: [
				{
					name: 'From the Workshop',
					text: 'Nothing to copy: once Steam has downloaded it, Gleaner is in the mod list.'
				},
				{
					name: 'From the zip',
					text: "Unzip it and put the Gleaner folder in the game's Mods folder, next to Harmony."
				}
			],
			then: "Then tick Harmony and Gleaner in the game's mod list. Any save, any time: nothing in your saves needs Gleaner, so it can come out again too.",
			// How the mod reads in the game's mod list, drawn as a plain row, not a picture of the game.
			listed: GLEANER_MOD.name
		},
		forget: {
			title: 'Forget about it',
			lines: [
				"Carcasses the game forbids are allowed once it's safe to fetch them.",
				'The rest wait in an alert, soonest to rot first, with the reason.',
				'About a quarter of a microsecond per carcass, and nothing patched while you play.'
			]
		}
	},
	help: {
		heading: 'Bugs and ideas',
		body: 'Found a bug, have an idea, or wondering whether it works with another mod? Post in the RimWorld Mods forums on our Discord, tagged Gleaner, or open an issue on GitHub. For a bug, the game version, your mod list and a log help most.',
		discord: 'Post on our Discord',
		issues: 'Open an issue on GitHub',
		issuesUrl: 'https://github.com/itriumid/gleaner/issues'
	},
	sourceUrl: GLEANER_MOD.sourceUrl
};

// Client work, shown with each client's permission. /services lists every entry beside the price
// list (/work redirects there), and the home page's "Our work" section shows them too, each with
// its `summary`; each has its own page at /work/<slug>. Facts about a client (what they do, when the site went live) come from them, and
// the page says only what we did. The process describes steps, never prices: an estimate is
// written per project.
// Tall Order's privacy policy and terms, at /tall-order/privacy and /tall-order/terms, linked
// from the game's page and from its Discord application. The game's own Privacy and terms page,
// under Settings, says the same in fewer words: change both together.
export const TALL_ORDER_PRIVACY = {
	title: 'Privacy in Felterra: Tall Order',
	description:
		'What Felterra: Tall Order keeps on your computer, what it sends and where, and how to turn each off.',
	heading: 'Privacy',
	introduction:
		'Tall Order keeps what it needs on your computer and sends as little as it can. This is all of it. No accounts, no advertisements, no analytics, and nothing that tracks you or sells anything about you.',
	updated: '15 November 2026',
	sections: [
		{
			heading: 'What stays on your computer',
			body: "Your village, your best runs and your settings are kept on your computer, in the game's own folder, and never sent. Reset all progress, in Settings, clears the village and the runs."
		},
		{
			heading: 'Checking for updates',
			body: "On the title, once each time the game starts, it asks its own service, at api.tall-order.felterra.games.itrium.id, whether there's a newer version. It sends nothing but the asking, and the service keeps no logs. Settings, Check for updates, turns it off."
		},
		{
			heading: 'Playing together',
			body: "Hosting or joining by a room's code goes through the same service, only so the players can find each other, and it keeps no logs. After that, the game goes directly between the players' computers, so each one sees the others' internet addresses, as any game played directly does. Playing by address on a home network doesn't use the service at all."
		},
		{
			heading: 'Discord',
			body: "While Discord is running on your computer, the game tells it what you're playing: where (the village, the area you're freeing, or Endless), your level, and for how long. Discord shows it to your friends there, with a button to get the game. The game tells only the Discord app on your own computer; what Discord does with it is up to Discord's own privacy policy. With Discord closed, nothing is sent. It's on unless you turn it off: Settings, Discord activity."
		},
		{
			heading: 'The run log',
			body: "Off unless you turn it on; it's for playtesters. It keeps a line about each run on your computer (how it went, what you carried, how smoothly the game ran) and never sends it. Settings has a button to find the file, if you'd like to send it to us yourself."
		},
		{
			heading: 'If this changes',
			body: "We'll say so here, and in the game, before it happens. Questions are welcome at hello@itrium.id or on Itrium's Discord."
		}
	]
};

export const TALL_ORDER_TERMS = {
	title: 'Terms of Felterra: Tall Order',
	description:
		'Felterra: Tall Order is free, and free software under the GNU General Public License, version 3. These are its terms.',
	heading: 'Terms',
	introduction:
		"Tall Order is free to download and play, with nothing to buy in it. There isn't much to these terms, and they're in plain words.",
	updated: '15 November 2026',
	sections: [
		{
			heading: 'Free software',
			body: 'Its code is free software under the GNU General Public License, version 3: you can read it, change it and share it, under that license. The source is on GitHub, at github.com/itriumid/felterra-tall-order.'
		},
		{
			heading: 'The name and the logo',
			body: "The name Felterra and the game's logo aren't covered by that license. Forks are welcome, under another name."
		},
		{
			heading: 'No warranty',
			body: "The game comes as it is, with no warranty, as far as the law allows, as the license says. It's a work in progress, and things can break; tell us when they do, and we'll fix them."
		},
		{
			heading: 'Discord',
			body: "Showing what you're playing on Discord is also under Discord's own terms. You can turn it off in Settings, Discord activity."
		},
		{
			heading: 'Privacy',
			body: 'What the game keeps and sends is in its privacy policy.'
		},
		{
			heading: 'If this changes',
			body: "We'll say so here before it happens. Questions are welcome at hello@itrium.id or on Itrium's Discord."
		}
	]
};

export const WORK = {
	label: 'Our work',
	more: 'Read the case study',
	services: 'See what we build and what it costs',
	title: 'Our work: websites and applications built by Itrium',
	description: 'Websites and applications we have built for clients, shown with their permission.',
	heading: 'Our work',
	introduction:
		'What we have built for clients, shown with their permission. Each has its own page: what they needed, and what we made.'
};

// What we've built, beside the price list on /services: client work first, then the web tools we
// build for ourselves, which show the same work. Each entry says which row of the list it is, from
// the public list only: never what a client paid.
export const BUILT = {
	heading: "What we've built",
	// A price row's link to its example beside the list.
	rowLink: { lintech: 'See one we built', ours: 'See ones we built for ourselves' },
	kind: (name: string, idr: string, usd: string) =>
		`${name}, like this one, starts from ${idr}, or ${usd} outside Indonesia.`,
	ours: 'And for ourselves',
	oursBody: 'Web tools we build the same way and run ourselves. Anyone can use them, free.',
	rest: 'Everything else we make for free'
};

// On its card's facts, and on a sticker on its page.
const LINTECH_LIVE = 'Live since October 2026';

export const LINTECH = {
	title: 'Lintech Energy Shipping: a company website by Itrium',
	description:
		'The website we built for PT. Lintech Energy Shipping, a shipyard and energy logistics company in East Java: two languages, light and dark, a 360° view of its shipyard, and articles and job openings its team publishes themselves.',
	name: 'Lintech Energy Shipping',
	summary:
		'A company website for a shipyard in East Java: two languages, a 360° view of the yard, and articles and job openings its team publishes itself.',
	tagline: 'A shipyard, online in two languages.',
	// Shown as chips on its card, on the home page.
	facts: [
		'Company website',
		'Indonesian and English',
		'Articles and jobs by its team',
		LINTECH_LIVE
	],
	live: LINTECH_LIVE,
	introduction:
		'PT. Lintech Energy Shipping repairs and builds ships at its yard on the coast of East Java, and carries cargo by tug and barge. It needed a website that shows that work to customers who read Indonesian or English, and that its own team can keep up to date. We designed and built it.',
	siteUrl: 'https://lintechshipping.co.id',
	siteLabel: 'Visit lintechshipping.co.id',
	// The preview where the page is shared: the client's home page, 1200 by 630, in static/social.
	socialImage: { path: '/social/lintech-shipping.jpg', width: 1200, height: 630 },
	screenshot:
		"The site's home page: the company's name, what it does, a button to chat on WhatsApp, and its video, paused on an aerial view of the shipyard",
	// Each captions a large picture from the client's site; the pictures are set in the markup.
	highlights: [
		{
			title: 'Every project, with its photos',
			body: "Sixteen projects, each with its own page, under the company's three lines of business: ship repair, new building and shipping. Every project shows what was done, for whom and when, with a row of photos from the yard. We picked them from the company's own folders and videos, cropped off the burned-in timestamps, and stripped the location data that drone photos carry.",
			alt: 'A drone photo of the ferry KMP Drajat on the slipway'
		},
		{
			title: 'The shipyard from the air, in 360°',
			body: 'We stitched 26 drone photos into one panorama that visitors can turn and zoom. It loads only when someone starts it, so the rest of the site stays light.',
			alt: 'An aerial view of the coast by the shipyard, with a button to start the 360° view'
		}
	] as const,
	// Grouped by who gains: the customers who visit the site, and the team that runs it.
	features: {
		heading: 'What else it does',
		groups: [
			{
				heading: 'For its customers',
				items: [
					{
						title: 'WhatsApp on every page',
						body: 'A customer can ask about a job from any page, in the app they already use, and the home page opens with the button.'
					},
					{
						title: 'Indonesian and English',
						body: 'Every page in both languages, and search engines told which is which.'
					},
					{
						title: 'Certificates to check',
						body: 'Its ISO and ASME certifications are listed with their PDFs, so a customer can read the certificate instead of taking the site at its word.'
					},
					{
						title: 'Plans, labeled as plans',
						body: 'The shipping page shows how a heavy load is moved, in drawings captioned as plans, with names and figures left out, so none of them passes for finished work.'
					},
					{
						title: 'Quick on a phone',
						body: 'Every page is built ahead of time, and the heavy parts, the video and the panorama, wait until the rest has loaded.'
					},
					{
						title: 'A video everyone can follow',
						body: "The company video plays on the home page with captions in both languages, and in a version with audio description for people who can't see it."
					},
					{
						title: 'Readable by everyone',
						body: 'It meets level AA of the Web Content Accessibility Guidelines, in both languages and both themes.'
					},
					{
						title: 'Light and dark',
						body: "In the company's colors, following the visitor's device unless they choose otherwise."
					}
				]
			},
			{
				heading: 'For its team',
				items: [
					{
						title: 'Articles without us',
						body: 'The team writes articles in an online editor. The site rebuilds itself and publishes them within a few minutes.'
					},
					{
						title: 'Job openings, posted by HR',
						body: "HR posts an opening in the same editor. It gets its own page, which search engines can show as a job, sends applicants to the company's own application form, and leaves the site by itself after its last day."
					},
					{
						title: 'No new bills',
						body: 'It runs on the hosting the company was already paying for.'
					},
					{
						title: 'Nothing from third parties',
						body: "No trackers and no advertisements, and nothing loads from YouTube or anyone else. The video comes from the company's own server."
					}
				]
			}
		]
	},
	closing: {
		heading: 'Need a website like this?',
		body: "Tell us about your business and what the site should do. The first conversation is free, and before we start, we tell you what it will cost and what it won't do."
	}
};

// The services page, at /services: what we build, how a project goes, and what it costs. Every price is a starting price and an estimate: the page says so
// at the top, and each project still gets its own written estimate. Rupiah for clients in
// Indonesia, US dollars for everyone else. Prices cover our work only; what's paid to others
// (domain, email, Shopify) is listed under `separately`.
// `per` follows a price that recurs.
type Price = { idr: string; usd: string; per?: string } | { ask: string };

export const PRICING = {
	label: 'Services',
	title: 'Services: what Itrium builds, and what it costs',
	description:
		'Websites, online shops and applications built by Itrium: how a project goes, starting prices in rupiah and US dollars, and what every site we build comes with.',
	heading: 'Services',
	tagline: 'What we build, and what it costs.',
	introduction:
		'Estimates, to give you an idea before we talk. Every project gets its own written estimate after a free first conversation, and can cost less or more than this.',
	process: {
		heading: 'How a project goes',
		steps: [
			{
				title: 'A first conversation',
				body: "Free. Tell us what you need, and we'll tell you honestly whether we're the right people for it."
			},
			{
				title: 'A written estimate',
				body: "What it will cost, how long it will take, and what it won't do, in writing, before any work starts."
			},
			{
				title: 'Building it',
				body: "You follow the work on a private preview as it grows, and we change course with you when something isn't right."
			},
			{
				title: 'Handing it over',
				body: 'It runs on accounts you own, and you get what you need to keep it up to date yourself, or we can keep looking after it for you.'
			}
		]
	},
	currencies: 'In rupiah for clients in Indonesia, in US dollars for everyone else.',
	from: 'from',
	columns: { name: 'What we build', idr: 'In Indonesia', usd: 'Outside Indonesia' },
	groups: [
		{
			heading: 'Build',
			items: [
				{
					name: 'One page',
					body: 'Who you are, what you do, and a button to reach you.',
					price: { idr: 'Rp 1,500,000', usd: 'US$250' }
				},
				{
					name: 'Company website',
					body: 'Up to eight pages, in light and dark, quick on a phone.',
					price: { idr: 'Rp 3,500,000', usd: 'US$500' }
				},
				{
					name: 'A website your team updates',
					body: 'Your team writes articles in an online editor, and the site publishes them by itself.',
					price: { idr: 'Rp 7,500,000', usd: 'US$1,000' },
					example: 'lintech'
				},
				{
					name: 'An online shop on Shopify',
					body: "Products, payments and orders, ready quickly. It runs on Shopify, with Shopify's own scripts and cookies, and its monthly fee is paid to Shopify.",
					price: { idr: 'Rp 5,000,000', usd: 'US$750' }
				},
				{
					name: 'A new version of your old website',
					body: 'We keep what works, like your words and photos, and rebuild the rest so it reads well on a phone and opens fast.',
					price: { idr: 'Rp 3,000,000', usd: 'US$450' }
				},
				{
					name: 'Fixing or updating a website you have',
					body: "We look at it first, then tell you what it takes, and whether we're the right people for it.",
					price: { ask: 'After we see it' }
				},
				{
					name: 'A shop or application built to order',
					body: 'No platform fee, and it does exactly what you need. It costs more to build, so we estimate it after we talk.',
					price: { ask: 'After a conversation' },
					example: 'ours'
				}
			]
		},
		{
			heading: 'Smaller jobs, on their own or with a project',
			items: [
				{
					name: 'A second language',
					body: 'Every page of a site in both, new or existing, and search engines told which is which.',
					price: { idr: 'Rp 1,000,000', usd: 'US$150' }
				},
				{
					name: 'Setting up business email',
					body: 'Addresses at a domain you already own, or a new one we register for you, working on your phone and computer. This is a one-time fee for setting it up: the email service itself is paid to its provider, usually every month or year.',
					price: { idr: 'Rp 500,000', usd: 'US$75' }
				},
				{
					name: 'A short video',
					body: 'Up to about 30 seconds for Instagram, Threads or your site, showing how something works, with captions, like the ones we make for our own tools. More animation costs more.',
					price: { idr: 'Rp 500,000', usd: 'US$75' }
				}
			]
		},
		{
			heading: 'Keep it running',
			items: [
				{
					name: 'Looking after it',
					body: 'Small changes each month, updates, and someone who answers when something needs fixing.',
					price: { idr: 'Rp 400,000', usd: 'US$50', per: 'a month' }
				}
			]
		}
	] satisfies {
		heading: string;
		// `example` names an entry in BUILT, beside the list, that shows this kind of work.
		items: { name: string; body: string; price: Price; example?: 'lintech' | 'ours' }[];
	}[],
	changes:
		'Every project includes two rounds of changes. After that, changes come with looking after it, or are estimated one by one.',
	// How we host a company website: a selling point, not something we sell, so it's kept out of the
	// price list. It shows we look for what saves the client money without costing the site quality.
	hosting: {
		heading: 'Hosting with no monthly bill',
		body: "We look for ways to keep what a site costs you to run as low as it can go, without making it slower or worse. For a company website, that's Cloudflare's free plan: enough for most of them, and fast everywhere, because Cloudflare serves each page from near the visitor. Setting it up is part of the job, not an extra.",
		handover:
			'The account is in your name from the start. If we look after the site, we keep it running for you. If we don’t, we hand the account over to you, with what you need to keep it going yourself.',
		note: "If a site ever needs more, Cloudflare's paid plan starts at US$5 a month, paid to Cloudflare."
	},
	// What every site comes with, explained by what it does for the client, not by its name.
	every: {
		heading: 'In every site we build',
		note: "A Shopify shop is the exception to the first three: it runs on Shopify's own system, with its scripts and cookies.",
		items: [
			{
				title: 'Readable by everyone',
				body: 'Built to level AA of the Web Content Accessibility Guidelines, the international standard many countries’ laws point to. In practice: text clear enough for older customers, every button usable without a mouse, pages a screen reader can read aloud, and nothing that relies on color alone.'
			},
			{
				title: 'Private by default',
				body: "No trackers, no advertisements and nothing loaded from other companies, unless you ask for it. Your customers aren't followed around, and the site has no cookie banner to click away."
			},
			{
				title: 'Quick on a phone',
				body: 'Pages are built ahead of time, and heavy parts like video wait until the rest has loaded, so the site opens fast on a cheap phone and a slow connection.',
				// Followed on the page by itrium.id's own measurement, the claim's evidence.
				proof: true
			},
			{
				title: 'Yours to keep',
				body: 'It runs on accounts in your name, and you get what you need to change it yourself. Nothing is held hostage.'
			},
			{
				title: 'Checked before you see it',
				body: 'We test every page on phones and computers, in light and dark, and with a keyboard, before we hand it over.'
			},
			{
				title: 'Plain words',
				body: 'We help you say what you do in words your customers use, and tell you honestly when something isn’t worth paying for.'
			}
		]
	},
	more: {
		heading: 'What makes it cost more',
		items: [
			'More pages, or pages that each need their own design',
			'Writing the words, or choosing and preparing the photos',
			'Selling online, taking bookings, or anything people sign in to',
			'Connecting to other systems, like a payment provider or your stock list'
		]
	},
	separately: {
		heading: 'Paid separately, to others',
		items: [
			'Your domain name, each year, to the registrar',
			'The email service, to its provider, after we set it up',
			"Shopify's monthly fee, for a Shopify shop",
			'Paid hosting, photos or fonts, if a project ever needs them'
		]
	},
	check: {
		heading: 'Not sure what your current site needs?',
		body: 'Check it for free. Type its address, and Google measures it on a phone and a computer: you see in plain words how long people wait, how much of their data it uses, and which other companies see the visit.',
		action: 'Check a site'
	}
};

// The site checker (/check): a visitor's site measured by Google's PageSpeed Insights, shown as
// what one visit costs its visitors. Every sentence here is shown to the owner before it ships.
export const CHECK = {
	title: 'Check a site: what one visit costs | Itrium',
	description:
		'Type any website address and see, in plain words, how long people wait for it, how much of their data it uses, and which other companies see the visit. Measured by Google, free.',
	heading: 'Check a site',
	tagline: 'What one visit to it costs your visitors.',
	introduction:
		"Type an address, and Google measures the page on a phone and on a computer. We turn its measurement into plain words: how long people wait, how much of their data it uses, which other companies see the visit, and what some people can't use.",
	field: 'Website address',
	placeholder: 'yourbusiness.co.id',
	submit: 'Check',
	again: 'Check again',
	another: 'Check another site',
	checked: 'Checked',
	measured: (time: string) => `Measured by Google at ${time}`,
	kept: 'Nothing about the check is kept unless you make a link to the result. Anyone can check up to five sites a day.',
	wait: {
		heading: (host: string) => `Measuring ${host}`,
		note: 'Google is opening the page on a pretend mid-range phone and a computer. It usually takes 20 to 40 seconds.',
		queued: (ahead: number) =>
			ahead === 1 ? 'One check is ahead of yours.' : `${ahead} checks are ahead of yours.`,
		measuring: 'Google is measuring it now.',
		factsHeading: 'While you wait',
		facts: [
			"The first website, made at CERN in 1991, still opens today. It's a few kilobytes: smaller than the logo on most sites.",
			'The typical web page on a phone now downloads more than 2 MB, according to the HTTP Archive.',
			'Google measures on a pretend mid-range phone with a slow 4G connection, so a fast office connection can hide a slow site.',
			'Pictures are usually the heaviest part of a page. A photo straight from a phone can weigh more than a whole fast website.',
			"A tracking pixel is a picture one dot wide that you can't see. Loading it tells a company you were there.",
			'About one in six people live with a significant disability, says the World Health Organization.',
			"Chrome has marked pages without HTTPS as 'Not secure' since 2018.",
			'Lighthouse, the test behind these scores, is free and open source, made by the team that builds Chrome.'
		]
	},
	verdict: {
		quick: (host: string, time: string) => `On a phone, ${host} shows something in ${time}`,
		slow: (host: string, time: string) =>
			`On a phone, people wait ${time} before ${host} shows them anything`,
		watched: (count: number) =>
			count === 1
				? ', and one other company sees the visit.'
				: `, and ${count} other companies see the visit.`,
		alone: ', and no other company sees the visit.',
		unknown: '.',
		computer: (time: string, compared: 'quicker' | 'slower' | 'about the same') =>
			compared === 'about the same'
				? `On a computer it's about the same, at ${time}.`
				: `On a computer it's ${compared}, at ${time}.`,
		data: (size: string) => `Each visit downloads ${size} from the visitor's own data.`,
		usable: "Google's accessibility checks found nothing some people can't use.",
		unusable: (places: number) =>
			places === 1
				? 'One place on the page is hard or impossible for some people to use, such as people with weaker eyesight or a screen reader.'
				: `${places} places on the page are hard or impossible for some people to use, such as people with weaker eyesight or a screen reader.`
	},
	receipt: {
		heading: 'What one visit costs',
		note: "Itemized from Google's measurement",
		on: 'Measured on',
		phone: 'Phone',
		computer: 'Computer',
		lines: {
			firstPaint: 'Waiting before anything shows',
			largestPaint: 'Waiting for the main part',
			bytes: "Data from the visitor's plan",
			others: 'Other companies that see the visit',
			places: 'Places some people can’t use'
		},
		unknown: "Couldn't tell",
		total: 'Speed score',
		ours: (time: string, size: string, others: string, score: number, when: string) =>
			`For comparison, itrium.id ${when}: ${time}, ${size}, ${others}, ${score} / 100.`,
		noOthers: 'no other companies'
	},
	details: {
		scoresHeading: 'The four scores',
		scores: {
			performance: {
				name: 'Speed',
				means: 'How soon people see the page, and how steady it is while it loads.'
			},
			accessibility: {
				name: 'Accessibility',
				means:
					'Whether everyone can use it, including people with weaker eyesight or a screen reader.'
			},
			bestPractices: {
				name: 'Best practices',
				means: 'A secure connection, no errors in the browser, and no outdated code.'
			},
			seo: {
				name: 'Search engines',
				means: 'Whether search engines can read the page and tell what it is about.'
			}
		},
		othersHeading: 'Other companies on the page',
		othersNone: 'None. Only the site itself is loaded.',
		othersUnknown: "Google's answer didn't say.",
		problemsHeading: 'What some people can’t use',
		problemsNone: "Google's checks found nothing.",
		problemsUnknown: "Google's answer didn't say.",
		places: (count: number) => (count === 1 ? 'one place' : `${count} places`),
		more: (count: number) => (count === 1 ? 'Show one more' : `Show ${count} more`)
	},
	// Plain names for the kinds of company Google names; any other kind is shown as Google words it.
	categories: {
		ad: 'advertising',
		analytics: 'analytics',
		social: 'social media',
		video: 'video',
		'tag-manager': 'tag manager',
		'customer-success': 'chat or support',
		cdn: 'file delivery',
		hosting: 'hosting',
		marketing: 'marketing',
		utility: 'tools',
		content: 'content',
		'consent-provider': 'cookie banner'
	} as Record<string, string>,
	// Plain names for the accessibility checks pages most often fail; others keep Google's name.
	problems: {
		'color-contrast': 'Text too faint for some people to read',
		'image-alt': 'Pictures with no description for screen readers',
		'link-name': 'Links a screen reader can’t name',
		'button-name': 'Buttons a screen reader can’t name',
		label: 'Fields with no label',
		'heading-order': 'Headings out of order, which confuses screen readers',
		'html-has-lang': 'No language set, so screen readers may read it in the wrong voice',
		'document-title': 'No page title',
		'meta-viewport': 'Zooming in is turned off',
		'target-size': 'Buttons or links too small to tap easily',
		'frame-title': 'Embedded frames with no title',
		'aria-hidden-focus': 'Hidden parts that can still be reached by keyboard',
		'select-name': 'Menus with no label',
		'input-image-alt': 'Image buttons with no description',
		'landmark-one-main': 'No main part marked, so screen readers can’t skip to it'
	} as Record<string, string>,
	actions: {
		ask: "Ask us what it'd take",
		link: 'Make a link to this result',
		linkNote:
			'The link shows this result for 30 days, then it’s deleted. Nothing about you is kept with it.',
		print: 'To keep a copy, print this page or save it as a PDF from your browser’s menu.'
	},
	why: {
		heading: 'Why we aim for 100',
		introduction:
			"The scores here come from Lighthouse, Google's own test of how a website is built. We don't grade ourselves: anyone can run the same test on any site, including ours. We aim for 100 because each score stands for something your customers feel, even if they never see the number.",
		reasons: [
			{
				heading: 'Speed keeps customers.',
				body: 'Many people find you on a phone, often on patchy mobile data. A slow page loses some of them before they see what you offer, and they rarely come back to try again.'
			},
			{
				heading: 'Light pages cost your visitors less.',
				body: "Every megabyte a page downloads comes out of someone's data quota. Our pages are small, so looking at yours costs them almost nothing."
			},
			{
				heading: 'Google notices.',
				body: "How fast and steady a page feels is one of the things Google weighs when ranking it. It won't beat better content, but between two similar pages it can decide which is shown first."
			},
			{
				heading: 'More people can use it.',
				body: 'Accessibility means people with weaker eyesight, color blindness, or a screen reader can use your site as easily as anyone. That includes many of your older customers. Some countries also require it by law for businesses that sell online.'
			},
			{
				heading: 'Fewer surprises.',
				body: "Best practices means no errors in the browser, a secure connection, and no outdated code waiting to break. Search engine optimization means search engines can read the page and know what it's about."
			},
			{
				heading: "It's cheaper to run.",
				body: 'A light site fits comfortably in free hosting plans, which is why yours usually costs nothing to host.'
			},
			{
				heading: 'Why "close to" 100.',
				body: "The test runs on Google's servers, and the same page can score a few points apart from one day to the next. We aim for 100 and are happy in the high 90s. We never serve the test a different page from the one your customers get. Every chat widget, tracker or ad script costs points, so we'll tell you what each would cost before adding it."
			}
		],
		link: 'Why we aim for 100'
	},
	link: {
		title: 'A saved site check | Itrium',
		heading: (host: string) => `${host}, as Google measured it`,
		kept: (made: string, ends: string) =>
			`Measured on ${made}. This link stops working on ${ends}.`,
		missingHeading: 'This link has expired',
		missing:
			'Result links last 30 days, and this one has ended or never existed. You can check the site again.'
	},
	messages: {
		invalid: {
			heading: "That doesn't look like a website address",
			body: 'Type an address like yourbusiness.co.id. Addresses on a local network, or written as numbers, can’t be checked.'
		},
		visitor: {
			heading: "You've checked five sites today",
			body: 'That’s the daily limit, so the free checks last for everyone. You can check again tomorrow.'
		},
		everyone: {
			heading: 'The checker has done all it can for today',
			body: 'Google allows only so many checks a day, and today’s are used up. Please come back tomorrow.'
		},
		busy: {
			heading: 'Lots of people are checking right now',
			body: 'Your check would wait more than a minute. Please try again in a moment.'
		},
		failed: {
			heading: (host: string) => `Google couldn't measure ${host}`,
			body: 'The site may be down, slow to answer, or blocking Google. You can try again in a few minutes; this check still counts as one of your five today.'
		},
		unavailable: {
			heading: "The checker isn't available right now",
			body: 'Something on our side isn’t working. Please try again later.'
		},
		linkRefused: {
			heading: "That link couldn't be made",
			body: 'Each person can make ten links a day. If you haven’t, the result may have changed on the way; please check again.'
		}
	}
};

// Our own sites' PageSpeed scores where the pages mention them, measured by Google each morning
// (pagespeed/). Each place says it in its own words; every one says when it was measured.
export const SCORES = {
	// Home, under How we work: itrium.id itself.
	site: (time: string, score: number) =>
		`This site shows something in ${time} on a phone, and Google scores its speed ${score} out of 100.`,
	daily: (when: string) => `Google measures it every morning, most recently ${when}.`,
	stale: (when: string) => `Google last measured it ${when}.`,
	checkYours: 'Check your own site',
	why: 'Why we aim for 100',
	// A free tool's card or row.
	toolDated: (time: string, when: string) =>
		`Shows something in ${time} on a phone, as Google measured it ${when}.`,
	// The client's card: one more fact, dated by the change it measured.
	chip: (score: number, date: string) => `${score} / 100 for speed on a phone, measured ${date}`,
	// The case study.
	caseStudy: {
		heading: 'How it measures',
		body: (date: string) =>
			`Google's Lighthouse test, on a pretend mid-range phone and on a computer. Measured on ${date}, the last time the site changed; it's measured again whenever it does.`,
		phone: 'Phone',
		computer: 'Computer',
		shows: 'Shows something in',
		seconds: (milliseconds: number) => `${(milliseconds / 1000).toFixed(1)} s`
	},
	// Services, under "Quick on a phone": the claim, with our own number.
	services: (time: string, when: string) =>
		`This site is built the same way: on a phone it shows something in ${time}, as Google measured it ${when}.`
};
