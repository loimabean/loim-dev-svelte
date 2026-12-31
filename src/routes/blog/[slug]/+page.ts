import { getPost } from '#lib/posts.js';
import { error } from '@sveltejs/kit';

export async function load({ params }) {
	const post = await getPost(params.slug);
	if (!post || !post.published) {
		error(404, `Blog not found: "${params.slug}"`);
	}
	return post;
}
