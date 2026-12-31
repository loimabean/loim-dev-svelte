import { formatDate, parseISO } from 'date-fns';
import type { Component } from 'svelte';

export type PostMetadata = {
	title: string;
	slug: string;
	description: string;
	date: string;
	published: boolean;
};

export type Post = PostMetadata & {
	content: Component;
};

type PostModule = {
	default: Component;
	metadata: Omit<PostMetadata, 'slug'>;
};

const postModules = import.meta.glob<PostModule>('./posts/*.md');

function slugFromPath(filePath: string): string {
	return filePath.slice('./posts/'.length, -'.md'.length);
}

export function formatPostDate(date: string): string {
	return formatDate(parseISO(date), 'MMMM do, yyyy');
}

export async function getPost(slug: string): Promise<Post | null> {
	const loadPost = postModules[`./posts/${slug}.md`];
	if (!loadPost) {
		return null;
	}

	const file = await loadPost();
	return {
		...file.metadata,
		slug,
		content: file.default
	};
}

export async function getPosts(): Promise<PostMetadata[]> {
	const loaded = await Promise.all(
		Object.entries(postModules).map(async ([filePath, loadPost]) => {
			const file = await loadPost();
			if (!file?.metadata) return null;
			return {
				...file.metadata,
				slug: slugFromPath(filePath)
			};
		})
	);

	return loaded
		.filter((post): post is PostMetadata => post !== null && post.published)
		.sort((first, second) => second.date.localeCompare(first.date));
}
