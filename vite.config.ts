import { join } from "node:path";
import { defineConfig } from "vite";
import { cool } from "@cool-vue/unix";
import tailwindcss from "tailwindcss";
import uni from "@dcloudio/vite-plugin-uni";

export default defineConfig({
	plugins: [uni(), cool({ proxy: {} })],
	css: { postcss: { plugins: [tailwindcss({ config: join(__dirname, "tailwind.config.ts") })] } }
});
