<script lang="ts">
	import { ArrowRight, MapPin } from '@lucide/svelte';
	import type { Property } from '#lib/types/property.ts';
	import {
		formatArea,
		formatOperationType,
		formatPrice,
		formatPropertyStatus,
		formatPropertyType
	} from '#lib/utils/format.ts';

	interface Props {
		property: Property;
		priority?: boolean;
	}

	let { property, priority = false }: Props = $props();

	let coverImage = $derived(property.images[0]);
	let priceLabel = $derived(
		formatPrice(property.price, property.currency, property.priceOnRequest)
	);
	let badgeLabel = $derived(
		[formatPropertyType(property.propertyType), formatOperationType(property.operationType)]
			.filter(Boolean)
			.join(' · ')
	);
	let essentials = $derived.by(() => {
		const parts: string[] = [];
		const area = formatArea(property.area ?? property.landArea, property.areaUnit);
		if (area) parts.push(area);
		if (typeof property.bedrooms === 'number') parts.push(`${property.bedrooms} rec.`);
		if (typeof property.bathrooms === 'number') parts.push(`${property.bathrooms} baños`);
		return parts.join(' · ');
	});
</script>

<article class="group flex flex-col">
	<a
		href="/propiedades/{property.slug}"
		class="block rounded-[1.5rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest"
		aria-label="Ver detalles de {property.title}"
	>
		<!-- Fotografía protagonista -->
		<div class="relative aspect-[4/3] w-full overflow-hidden rounded-[1.35rem] bg-ivory-dark">
			{#if coverImage}
				<img
					src={coverImage.src}
					alt={coverImage.alt}
					width={coverImage.width}
					height={coverImage.height}
					loading={priority ? 'eager' : 'lazy'}
					decoding={priority ? 'sync' : 'async'}
					fetchpriority={priority ? 'high' : 'auto'}
					class="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
				/>
			{/if}

			<div class="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-1.5">
				<span
					class="rounded-full bg-ivory-light/92 px-3 py-1 text-[0.68rem] font-medium tracking-[0.08em] text-forest uppercase backdrop-blur-sm"
				>
					{badgeLabel}
				</span>

				{#if property.status && property.status !== 'disponible'}
					<span
						class="rounded-full bg-forest/90 px-3 py-1 text-[0.68rem] font-medium tracking-[0.08em] text-ivory uppercase"
					>
						{formatPropertyStatus(property.status)}
					</span>
				{/if}
			</div>

			<span
				class="absolute right-3.5 bottom-3.5 inline-flex h-10 w-10 items-center justify-center rounded-full bg-forest text-ivory transition-transform duration-300 group-hover:translate-x-0.5"
				aria-hidden="true"
			>
				<ArrowRight class="h-4 w-4" strokeWidth={1.6} />
			</span>
		</div>

		<!-- Datos esenciales -->
		<div class="mt-4 flex flex-col gap-1.5 px-0.5">
			<div class="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
				<h3
					class="font-display text-xl font-normal tracking-tight text-charcoal transition-colors group-hover:text-forest sm:text-2xl"
				>
					{property.title}
				</h3>

				<p class="shrink-0 font-display text-sm font-medium text-forest">
					{priceLabel}
				</p>
			</div>

			<div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-xs text-charcoal-muted">
				{#if property.location?.display}
					<p class="inline-flex min-w-0 items-center gap-1.5">
						<MapPin class="h-3.5 w-3.5 shrink-0 text-sage" strokeWidth={1.5} />
						<span class="truncate">{property.location.display}</span>
					</p>
				{/if}

				{#if essentials}
					<p class="text-xs tracking-[0.02em] text-sage">{essentials}</p>
				{/if}
			</div>
		</div>
	</a>
</article>
