import { contextBridge, ipcRenderer } from "electron";

contextBridge.exposeInMainWorld("overlay", {
	setClickThrough: (value: boolean) => ipcRenderer.invoke("overlay:set-click-through", value),
	onClickThroughChanged: (callback: (value: boolean) => void) => {
		const handler = (_event: unknown, value: boolean) => callback(value);

		ipcRenderer.on("overlay:click-through", handler);

		return () => {
			ipcRenderer.removeListener("overlay:click-through", handler);
		};
	},
	setWindowHeight: (height: number) => ipcRenderer.send("overlay:set-height", height),
	setMouseInteractive: (interactive: boolean) => ipcRenderer.send("overlay:set-mouse-interactive", interactive),
	setFocusTracking: (enabled: boolean) => ipcRenderer.send("overlay:set-focus-tracking", enabled),
	closeApp: () => ipcRenderer.send("overlay:close-app"),
	toggleHide: () => ipcRenderer.send("overlay:toggle-hide"),
	setClientLogPath: (p: string | null) => ipcRenderer.invoke("overlay:set-client-log-path", p),
	getDefaultClientLogPath: () => ipcRenderer.invoke("overlay:get-default-client-log-path"),
	pickClientLogPath: () => ipcRenderer.invoke("overlay:pick-client-log-path"),
	onZoneEntered: (cb: (name: string) => void) => {
		const handler = (_event: unknown, name: string) => cb(name);
		ipcRenderer.on("overlay:zone-entered", handler);
		return () => {
			ipcRenderer.removeListener("overlay:zone-entered", handler);
		};
	},
	onAreaId: (cb: (id: string, level: number | null) => void) => {
		const handler = (_event: unknown, id: string, level?: number | null) => cb(id, level ?? null);
		ipcRenderer.on("overlay:area-id", handler);
		return () => {
			ipcRenderer.removeListener("overlay:area-id", handler);
		};
	},
	onLevelUp: (cb: (ev: { name: string; className: string; level: number }) => void) => {
		const handler = (_event: unknown, ev: { name: string; className: string; level: number }) => cb(ev);
		ipcRenderer.on("overlay:level-up", handler);
		return () => {
			ipcRenderer.removeListener("overlay:level-up", handler);
		};
	},
	onDeath: (cb: (ev: { name: string }) => void) => {
		const handler = (_event: unknown, ev: { name: string }) => cb(ev);
		ipcRenderer.on("overlay:death", handler);
		return () => {
			ipcRenderer.removeListener("overlay:death", handler);
		};
	},
	setItemReader: (enabled: boolean) => ipcRenderer.invoke("overlay:set-item-reader", enabled),
	onItemText: (cb: (text: string) => void) => {
		const handler = (_event: unknown, text: string) => cb(text);
		ipcRenderer.on("overlay:item-text", handler);
		return () => {
			ipcRenderer.removeListener("overlay:item-text", handler);
		};
	},
	openUrl: (url: string) => ipcRenderer.send("overlay:open-url", url),
	openFilterFolder: () => ipcRenderer.invoke("overlay:open-filter-folder"),
	onSceneCleared: (cb: (kind: string) => void) => {
		const handler = (_event: unknown, kind: string) => cb(kind);
		ipcRenderer.on("overlay:scene-cleared", handler);
		return () => {
			ipcRenderer.removeListener("overlay:scene-cleared", handler);
		};
	},
});
