<script lang="ts">
	import SeoHead from '#lib/components/layout/SeoHead.svelte';
	import ContactCTA from '#lib/components/properties/ContactCTA.svelte';
	import PropertyCard from '#lib/components/properties/PropertyCard.svelte';
	import { getAllProperties } from '#lib/data/properties.ts';
	import type { PropertyType } from '#lib/types/property.ts';
	import { formatPropertyType } from '#lib/utils/format.ts';

	const allProperties = getAllProperties();
	let selectedType = $state<PropertyType | 'todas'>('todas');

	let availableTypes = $derived.by(() => {
		const set = new Set<PropertyType>();
		for (const property of allProperties) {
			if (property.propertyType) set.add(property.propertyType);
		}
		return Array.from(set);
	});

	let filteredProperties = $derived(
		selectedType === 'todas'
			? allProperties
			: allProperties.filter((item) => item.propertyType === selectedType)
	);

	let hasDemoItems = $derived(allProperties.some((item) => item.isDemo));
</script>

<SeoHead
	title="Propiedades"
	description="Selección inmobiliaria curada por Adolfo: residencias contemporáneas, villas, penthouse y terrenos."
	path="/propiedades"
/>

<section aria-labelledby="catalog-heading" class="pt-8 pb-14 sm:pt-10 md:pt-12 md:pb-20">
	<div class="site-container">
		<!-- Encabezado sintético -->
		<header
			class="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:items-end md:text-left"
		>
			<div>
				<p class="eyebrow">
					Catálogo{#if hasDemoItems}{' · '}Contenido de muestra{/if}
				</p>
				<h1
					id="catalog-heading"
					class="mt-2 font-display text-3xl font-light tracking-tight text-charcoal sm:text-5xl"
				>
					Propiedades
				</h1>
			</div>

			<p class="max-w-sm text-sm text-charcoal-muted">
				Selección de residencias, villas y terrenos definidos por su diseño y entorno.
			</p>
		</header>

		<!-- Selector compacto preparado para filtros futuros -->
		<div
			class="mt-8 flex flex-col items-center justify-between gap-4 border-y border-sand/70 py-4 md:flex-row"
		>
			<div
				role="group"
				aria-label="Filtrar por tipología"
				class="flex flex-wrap items-center justify-center gap-2 md:justify-start"
			>
				<button
					type="button"
					onclick={() => (selectedType = 'todas')}
					aria-pressed={selectedType === 'todas'}
					class="inline-flex min-h-11 items-center rounded-full px-4 text-xs font-medium tracking-[0.06em] uppercase transition-colors {selectedType ===
					'todas'
						? 'bg-forest text-ivory'
						: 'border border-sand bg-ivory-light text-charcoal-muted hover:border-forest hover:text-forest'}"
				>
					Todas
				</button>

				{#each availableTypes as type (type)}
					<button
						type="button"
						onclick={() => (selectedType = type)}
						aria-pressed={selectedType === type}
						class="inline-flex min-h-11 items-center rounded-full px-4 text-xs font-medium tracking-[0.06em] uppercase transition-colors {selectedType ===
						type
							? 'bg-forest text-ivory'
							: 'border border-sand bg-ivory-light text-charcoal-muted hover:border-forest hover:text-forest'}"
					>
						{formatPropertyType(type)}
					</button>
				{/each}
			</div>

			<p class="text-xs tracking-[0.1em] text-sage uppercase">
				{filteredProperties.length}
				{filteredProperties.length === 1 ? 'inmueble' : 'inmuebles'}
			</p>
		</div>

		<!-- Vitrina fotográfica -->
		{#if filteredProperties.length > 0}
			<div class="mt-10 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-8 md:gap-y-12">
				{#each filteredProperties as property, index (property.id)}
					<PropertyCard {property} priority={index < 2} />
				{/each}
			</div>
		{:else}
			<div class="py-16 text-center">
				<p class="font-display text-xl font-light text-charcoal">
					Sin propiedades en esta categoría.
				</p>
				<button
					type="button"
					onclick={() => (selectedType = 'todas')}
					class="mt-5 inline-flex min-h-11 items-center rounded-full border border-forest px-6 text-xs font-medium tracking-[0.1em] text-forest uppercase transition-colors hover:bg-forest hover:text-ivory"
				>
					Ver todas
				</button>
			</div>
		{/if}
	</div>
</section>

<ContactCTA
	eyebrow="Búsqueda privada"
	heading="¿Buscas un perfil específico?"
	body="Comparte tus criterios con Adolfo para recibir opciones fuera de catálogo."
/>
