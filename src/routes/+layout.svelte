<script lang="ts">
	import '../app.css';
	import favicon from '#lib/assets/favicon.svg';
	import Footer from '#lib/components/layout/Footer.svelte';
	import Header from '#lib/components/layout/Header.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="flex min-h-dvh flex-col bg-ivory text-charcoal">
	<Header />

	<main id="contenido-principal" class="flex-1">
		{@render children()}
	</main>

	<Footer />
</div>
