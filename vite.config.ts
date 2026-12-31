import tailwindcss from '@tailwindcss/vite';
import { sveltekit } from '@sveltejs/kit/vite';
import { svelteDevtools } from '@sveltejs/vite-devtools-svelte';
import { enhancedImages } from '@sveltejs/enhanced-img';
import { defineConfig } from 'vite';
import { mdsvex } from 'mdsvex';
import { createHighlighter } from 'shiki';
import adapter from '@sveltejs/adapter-node';

const themeLight = 'gruvbox-light-soft';
const themeDark = 'gruvbox-dark-soft';

const shiki = await createHighlighter({
	themes: [themeLight, themeDark],
	langs: ['javascript', 'typescript', 'rust']
});

export default defineConfig({
	devtools: { apply: 'serve' },
	plugins: [
		svelteDevtools(),
		tailwindcss(),
		enhancedImages(),
		mdsvex({
			extensions: ['.svx', '.md'],
			smart_punctuation: true,
			highlight: (code, { lang, inline }) =>
				inline || !shiki.getLoadedLanguages().includes(lang)
					? null
					: shiki.codeToHtml(code, { lang, themes: { light: themeLight, dark: themeDark } })
		}),
		sveltekit({
			adapter: adapter(),
			experimental: { remoteFunctions: true },
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
				experimental: { async: true }
			}
		})
	]
});
