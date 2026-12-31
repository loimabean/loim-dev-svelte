<script lang="ts">
	import Metadata from '#lib/Metadata.svelte';
</script>

<Metadata
	title="png-of - liam's projects"
	description="a simple Discord bot with a single command that sends a single image"
/>

<main class="flex h-full w-full flex-col items-center">
	<article>
		<h1 class="mt-4 mb-4 text-4xl font-extrabold">png-of</h1>
		<div class="prose text-justify hyphens-auto prose-taupe dark:prose-invert">
			<p>
				png-of is a very simple discord bot. it registers a single command, and upon use of that
				command, will send a single attachment. preferably an image, hence the name "png of."
			</p>
			<figure class="flex flex-col items-center">
				<!-- eslint-disable-next-line svelte/no-unused-svelte-ignore -- warning in generated code -->
				<!-- svelte-ignore a11y_img_redundant_alt -- imageception! -->
				<enhanced:img
					class="rounded-xl w-sm"
					src="./example.png"
					alt="a discord chat screenshot. the user 'loim' used the testosterone command. the 'png of testosterone vial' bot responds with an image of a testosterone vial"
				/>
				<figcaption>example</figcaption>
			</figure>
			<p>
				pretty simple! it's written in rust using the
				<a href="https://crates.io/crates/serenity">serenity</a>
				discord bot api library. and, thanks to the very wonderful
				<a href="https://crates.io/crates/clap">clap</a> library, every argument can be passed
				either as a command line argument or as an environment variable. this is useful because it
				also has a Containerfile for building as a container, because that's how i host all of my
				apps! so you can easily deploy your very own png-of using the image
				<a href="https://github.com/loimabean/png-of/pkgs/container/png-of">
					ghcr.io/loimabean/png-of
				</a> and a few environment variables :)
			</p>
			<p>
				<a href="https://github.com/loimabean/png-of/">the source code is available here</a>.
				shoutout to the wonderful
				<a href="https://discord.com/users/1414716764893347941">png of estrogen pill</a> bot, which inspired
				me to make this.
			</p>
		</div>
	</article>
</main>
