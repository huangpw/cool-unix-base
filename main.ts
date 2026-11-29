import { createSSRApp } from "vue";
// #ifndef APP
import { createPinia } from "pinia";
// #endif
import App from "./App.uvue";

export function createApp() {
	const app = createSSRApp(App);
	// #ifndef APP
	app.use(createPinia());
	// #endif
	return { app };
}
