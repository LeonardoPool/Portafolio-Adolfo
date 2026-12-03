<script lang="ts">
	import { page } from '$app/state';
	import { ArrowLeft } from '@lucide/svelte';
	import SeoHead from '#lib/components/layout/SeoHead.svelte';
</script>

<SeoHead title="Página no encontrada" description="La ruta solicitada no está disponible." />

<section class="mx-auto max-w-xl px-4 py-24 text-center sm:px-6 md:py-32">
	<p class="eyebrow">Error {page.status}</p>
	<h1 class="mt-3 font-display text-3xl font-light text-charcoal sm:text-4xl">
		{page.status === 404 ? 'No encontramos esta página.' : 'Ocurrió un inconveniente.'}
	</h1>
	<p class="mt-3 text-sm text-charcoal-muted">
		{page.error?.message ?? 'La ruta solicitada no está disponible.'}
	</p>

	<div class="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
		<a
			href="/"
			class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-7 text-xs font-medium tracking-[0.1em] text-ivory uppercase transition-colors hover:bg-forest-deep sm:w-auto"
		>
			<ArrowLeft class="h-4 w-4" strokeWidth={1.6} />
			<span>Inicio</span>
		</a>
		<a
			href="/propiedades"
			class="inline-flex min-h-12 w-full items-center justify-center rounded-full border border-sand bg-ivory-light px-7 text-xs font-medium tracking-[0.1em] text-forest uppercase transition-colors hover:border-forest hover:bg-forest hover:text-ivory sm:w-auto"
		>
			Propiedades
		</a>
	</div>
</section>
