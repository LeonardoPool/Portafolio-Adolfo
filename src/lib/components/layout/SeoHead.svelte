<script lang="ts">
	import { siteConfig } from '#lib/data/site-config.ts';

	interface Props {
		title?: string;
		description?: string;
		path?: string;
		image?: string;
		type?: 'website' | 'article';
	}

	let {
		title,
		description = siteConfig.seo.defaultDescription,
		path = '/',
		image = siteConfig.seo.ogImage,
		type = 'website'
	}: Props = $props();

	let resolvedTitle = $derived(
		title ? siteConfig.seo.titleTemplate.replace('%s', title) : siteConfig.seo.defaultTitle
	);

	let canonicalUrl = $derived(
		`${siteConfig.siteUrl.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`
	);

	let absoluteImage = $derived(
		image.startsWith('http')
			? image
			: `${siteConfig.siteUrl.replace(/\/$/, '')}${image.startsWith('/') ? image : `/${image}`}`
	);
</script>

<svelte:head>
	<title>{resolvedTitle}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={canonicalUrl} />

	<!-- Open Graph -->
	<meta property="og:site_name" content={siteConfig.seo.defaultTitle} />
	<meta property="og:locale" content={siteConfig.seo.locale} />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={resolvedTitle} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:image" content={absoluteImage} />

	<!-- Twitter / X -->
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={resolvedTitle} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={absoluteImage} />
</svelte:head>
