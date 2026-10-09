import {vitePreprocess} from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/vite-plugin-svelte').SvelteConfig} */
export default {
    compilerOptions: {
        runes: true,
    },
    // Transpile TypeScript before compilation (like `apps/desktop` does), because the Svelte
    // compiler can only strip type annotations on its own, but not all TypeScript syntax.
    // Dependencies such as `@humanspeak/svelte-virtual-list` ship uncompiled TypeScript in their
    // `.svelte` files.
    preprocess: vitePreprocess({script: true}),
};
