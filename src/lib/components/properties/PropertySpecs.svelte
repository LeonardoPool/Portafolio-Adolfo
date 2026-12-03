<script lang="ts">
	import { Bath, BedDouble, Calendar, Car, Layers, Maximize2, Trees } from '@lucide/svelte';
	import type { Property } from '#lib/types/property.ts';
	import { formatArea } from '#lib/utils/format.ts';

	interface Props {
		property: Property;
	}

	let { property }: Props = $props();

	let builtArea = $derived(formatArea(property.area, property.areaUnit));
	let landArea = $derived(formatArea(property.landArea, property.areaUnit));
</script>

<section aria-labelledby="specs-heading">
	<h2 id="specs-heading" class="eyebrow">Datos clave</h2>

	<dl class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
		{#if builtArea}
			<div class="rounded-2xl border border-sand/65 bg-ivory-light p-4">
				<dt class="inline-flex items-center gap-1.5 text-xs text-sage">
					<Maximize2 class="h-3.5 w-3.5" strokeWidth={1.5} />
					<span>{property.propertyType === 'terreno' ? 'Superficie' : 'Construcción'}</span>
				</dt>
				<dd class="mt-1.5 font-display text-lg font-medium text-forest">{builtArea}</dd>
			</div>
		{/if}

		{#if landArea && property.landArea !== property.area}
			<div class="rounded-2xl border border-sand/65 bg-ivory-light p-4">
				<dt class="inline-flex items-center gap-1.5 text-xs text-sage">
					<Trees class="h-3.5 w-3.5" strokeWidth={1.5} />
					<span>Terreno</span>
				</dt>
				<dd class="mt-1.5 font-display text-lg font-medium text-forest">{landArea}</dd>
			</div>
		{/if}

		{#if typeof property.bedrooms === 'number'}
			<div class="rounded-2xl border border-sand/65 bg-ivory-light p-4">
				<dt class="inline-flex items-center gap-1.5 text-xs text-sage">
					<BedDouble class="h-3.5 w-3.5" strokeWidth={1.5} />
					<span>Recámaras</span>
				</dt>
				<dd class="mt-1.5 font-display text-lg font-medium text-forest">{property.bedrooms}</dd>
			</div>
		{/if}

		{#if typeof property.bathrooms === 'number'}
			<div class="rounded-2xl border border-sand/65 bg-ivory-light p-4">
				<dt class="inline-flex items-center gap-1.5 text-xs text-sage">
					<Bath class="h-3.5 w-3.5" strokeWidth={1.5} />
					<span>Baños</span>
				</dt>
				<dd class="mt-1.5 font-display text-lg font-medium text-forest">{property.bathrooms}</dd>
			</div>
		{/if}

		{#if typeof property.parkingSpaces === 'number'}
			<div class="rounded-2xl border border-sand/65 bg-ivory-light p-4">
				<dt class="inline-flex items-center gap-1.5 text-xs text-sage">
					<Car class="h-3.5 w-3.5" strokeWidth={1.5} />
					<span>Estacionamiento</span>
				</dt>
				<dd class="mt-1.5 font-display text-lg font-medium text-forest">
					{property.parkingSpaces}
				</dd>
			</div>
		{/if}

		{#if typeof property.levels === 'number'}
			<div class="rounded-2xl border border-sand/65 bg-ivory-light p-4">
				<dt class="inline-flex items-center gap-1.5 text-xs text-sage">
					<Layers class="h-3.5 w-3.5" strokeWidth={1.5} />
					<span>Niveles</span>
				</dt>
				<dd class="mt-1.5 font-display text-lg font-medium text-forest">{property.levels}</dd>
			</div>
		{/if}

		{#if typeof property.yearBuilt === 'number'}
			<div class="rounded-2xl border border-sand/65 bg-ivory-light p-4">
				<dt class="inline-flex items-center gap-1.5 text-xs text-sage">
					<Calendar class="h-3.5 w-3.5" strokeWidth={1.5} />
					<span>Año</span>
				</dt>
				<dd class="mt-1.5 font-display text-lg font-medium text-forest">{property.yearBuilt}</dd>
			</div>
		{/if}
	</dl>
</section>
