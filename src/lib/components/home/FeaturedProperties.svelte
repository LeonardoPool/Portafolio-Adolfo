<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';
	import PropertyCard from '#lib/components/properties/PropertyCard.svelte';
	import type { Property } from '#lib/types/property.ts';

	interface Props {
		properties: Property[];
	}

	let { properties }: Props = $props();

	let hasDemoItems = $derived(properties.some((item) => item.isDemo));
</script>

<section aria-labelledby="featured-heading" class="w-full border-t border-sand/65 py-14 md:py-20">
	<div class="site-container">
		<div
			class="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:items-end md:text-left"
		>
			<div>
				<p class="eyebrow">
					Selección destacada{#if hasDemoItems}{' · '}Muestra{/if}
				</p>
				<h2
					id="featured-heading"
					class="mt-2 font-display text-3xl font-light tracking-tight text-charcoal sm:text-4xl"
				>
					Propiedades curadas
				</h2>
			</div>

			<a
				href="/propiedades"
				class="inline-flex min-h-11 items-center gap-2 rounded-full border border-sand bg-ivory-light px-5 text-xs font-medium tracking-[0.1em] text-forest uppercase transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
			>
				<span>Ver catálogo</span>
				<ArrowRight class="h-3.5 w-3.5" strokeWidth={1.6} />
			</a>
		</div>

		<div class="mt-10 grid grid-cols-1 gap-10 md:mt-12 md:grid-cols-2 md:gap-x-10 md:gap-y-14">
			{#each properties as property, index (property.id)}
				<PropertyCard {property} priority={index === 0} />
			{/each}
		</div>
	</div>
</section>
