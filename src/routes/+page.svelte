<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import mail_light from '#lib/assets/mail-light.svg';
	import mail_dark from '#lib/assets/mail-dark.svg';
	import discord from '#lib/assets/discord.svg';
	import bluesky from '#lib/assets/bluesky.svg';
	import mastodon from '#lib/assets/mastodon.svg';
	import linkedin from '#lib/assets/linkedin.svg';
	import github_black from '#lib/assets/github-black.svg';
	import github_white from '#lib/assets/github-white.svg';
	import git from '#lib/assets/git.svg';
	import Metadata from '#lib/Metadata.svelte';
	import { resolve } from '$app/paths';

	let { data } = $props();
</script>

<Metadata title="hi, i'm liam!" description="welcome to my corner of the internet :)" />

<main class="flex w-full max-w-xl flex-col items-center justify-center">
	<h1 class="text-4xl font-extrabold">hi, i'm liam!</h1>
	<img src={favicon} alt="an orange circle with a smiling hexagon-shaped face" class="my-4 h-56" />
	<p class="text-center">welcome to my corner of the internet!</p>

	<a href={resolve('/projects/png-of')} class="text-center link">
		<span class="font-bold">new:</span>
		png-of, a simple discord bot with only one command
	</a>
	<ul class="mt-4 w-full space-y-4">
		{#snippet link(
			href: string,
			icon: { src: string; alt: string } | { src: string; alt: string }[],
			title: string,
			subtitle: string
		)}
			<li>
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- we resolve before giving to the <a> href -->
				<a {href} class="group flex card-link items-center gap-4 overflow-hidden">
					{#if Array.isArray(icon)}
						<img src={icon[0].src} alt={icon[0].alt} class="hidden w-12 dark:block" />
						<img src={icon[1].src} alt={icon[1].alt} class="block w-12 dark:hidden" />
					{:else}
						<img src={icon.src} alt={icon.alt} class="w-12" />
					{/if}
					<div>
						<h2 class="card-heading">
							{title}
						</h2>
						<p class="mt-2 text-taupe-500 dark:text-taupe-400">{subtitle}</p>
					</div>
				</a>
			</li>
		{/snippet}

		{@render link(
			'mailto:liam@loim.dev',
			[
				{ src: mail_dark, alt: 'Mail icon' },
				{ src: mail_light, alt: 'Mail icon' }
			],
			'liam@loim.dev',
			'email'
		)}
		{@render link(
			'https://discord.com/users/225381656083562496',
			{ src: discord, alt: 'Discord icon' },
			'@loimabean',
			'discord'
		)}
		{@render link(
			'https://bsky.app/profile/loim.dev',
			{ src: bluesky, alt: 'BlueSky logo' },
			'@loim.dev',
			'bluesky'
		)}
		{@render link(
			'https://mastodon.world/@loimabean',
			{ src: mastodon, alt: 'Mastodon logo' },
			'@loimabean\u200B@mastodon.world',
			'mastodon'
		)}
		{@render link(
			'https://www.linkedin.com/in/liam-rust/',
			{ src: linkedin, alt: 'LinkedIn logo' },
			'Liam Rust',
			'linkedin'
		)}
		{@render link(
			'https://github.com/loimabean',
			[
				{ src: github_white, alt: 'GitHub logo' },
				{ src: github_black, alt: 'GitHub logo' }
			],
			'loimabean',
			'github'
		)}
		{@render link(
			'https://github.com/loimabean/loim-dev-svelte',
			{ src: git, alt: 'Git logo' },
			'loim-dev-svelte',
			'website source'
		)}
	</ul>
	<p class="mt-8 text-sm text-taupe-500 dark:text-taupe-400">
		this page has been viewed {data.hits}
		{data.hits == 1 ? 'time' : 'times'}
	</p>
</main>
