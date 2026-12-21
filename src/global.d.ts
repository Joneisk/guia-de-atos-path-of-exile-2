export {};

declare global {
	// Injected at build time by vite.config.ts from package.json#version.
	const __APP_VERSION__: string;

	interface Window {
		overlay?: {
			setClickThrough: (value: boolean) => Promise<boolean>;
			onClickThroughChanged: (callback: (value: boolean) => void) => () => void;
			setWindowHeight: (height: number) => void;
			setMouseInteractive: (interactive: boolean) => void;
			setFocusTracking: (enabled: boolean) => void;
			closeApp: () => void;
			toggleHide: () => void;
			setClientLogPath: (p: string | null) => Promise<string | null>;
			getDefaultClientLogPath: () => Promise<string | null>;
			pickClientLogPath: () => Promise<string | null>;
			onZoneEntered: (cb: (name: string) => void) => () => void;
			onAreaId: (cb: (id: string, level: number | null) => void) => () => void;
			onLevelUp: (cb: (ev: { name: string; className: string; level: number }) => void) => () => void;
			onDeath: (cb: (ev: { name: string }) => void) => () => void;
			setItemReader: (enabled: boolean) => Promise<boolean>;
			onItemText: (cb: (text: string) => void) => () => void;
			openUrl: (url: string) => void;
			openFilterFolder: () => Promise<string | null>;
			onSceneCleared: (cb: (kind: string) => void) => () => void;
		};
	}
}
