<script lang="ts">
	import { ArrowLeft, Check, MapPin } from '@lucide/svelte';
	import SeoHead from '#lib/components/layout/SeoHead.svelte';
	import ContactCTA from '#lib/components/properties/ContactCTA.svelte';
	import PropertyCard from '#lib/components/properties/PropertyCard.svelte';
	import PropertyGallery from '#lib/components/properties/PropertyGallery.svelte';
	import PropertySpecs from '#lib/components/properties/PropertySpecs.svelte';
	import {
		formatOperationType,
		formatPrice,
		formatPropertyStatus,
		formatPropertyType
	} from '#lib/utils/format.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let property = $derived(data.property);
	let relatedProperties = $derived(data.relatedProperties);
	let priceLabel = $derived(
		formatPrice(property.price, property.currency, property.priceOnRequest)
	);
	let coverImage = $derived(property.images[0]);
</script>

<SeoHead
	title={property.title}
	description={property.subtitle ?? property.description}
	path="/propiedades/{property.slug}"
	image={coverImage?.src}
	type="article"
/>

<article class="pt-5 pb-14 sm:pt-8 md:pb-20">
	<div class="site-container">
		<!-- Navegación de regreso -->
		<nav aria-label="Volver" class="mb-5">
			<a
				href="/propiedades"
				class="inline-flex min-h-11 items-center gap-2 rounded-full border border-sand/80 bg-ivory-light px-4 text-xs font-medium tracking-[0.08em] text-forest uppercase transition-colors hover:border-forest"
			>
				<ArrowLeft class="h-3.5 w-3.5" strokeWidth={1.6} />
				<span>Propiedades</span>
			</a>
		</nav>

		<!-- Cabecera de ficha -->
		<header class="pb-6 text-center md:pb-8 md:text-left">
			<div class="flex flex-wrap items-center justify-center gap-2 md:justify-start">
				<span
					class="rounded-full bg-forest px-3 py-1 text-[0.68rem] font-medium tracking-[0.1em] text-ivory uppercase"
				>
					{formatPropertyType(property.propertyType)}
				</span>

				{#if property.operationType}
					<span
						class="rounded-full border border-sand bg-ivory-light px-3 py-1 text-[0.68rem] font-medium tracking-[0.1em] text-charcoal uppercase"
					>
						{formatOperationType(property.operationType)}
					</span>
				{/if}

				{#if property.status}
					<span
						class="rounded-full border border-sand/80 px-3 py-1 text-[0.68rem] font-medium tracking-[0.1em] text-sage uppercase"
					>
						{formatPropertyStatus(property.status)}
					</span>
				{/if}

				{#if property.isDemo}
					<span class="text-[0.68rem] tracking-[0.1em] text-charcoal-muted uppercase">
						· Muestra
					</span>
				{/if}
			</div>

			<div class="mt-4 flex flex-col items-center justify-between gap-3 md:flex-row md:items-end">
				<div>
					<h1
						class="font-display text-3xl leading-[1.12] font-light tracking-tight text-charcoal sm:text-5xl"
					>
						{property.title}
					</h1>

					{#if property.location?.display}
						<p
							class="mt-2.5 inline-flex items-center justify-center gap-1.5 text-sm text-charcoal-muted md:justify-start"
						>
							<MapPin class="h-4 w-4 shrink-0 text-sage" strokeWidth={1.5} />
							<span>{property.location.display}</span>
						</p>
					{/if}
				</div>

				<div class="md:text-right">
					<p class="eyebrow">Valor</p>
					<p class="mt-0.5 font-display text-xl font-medium text-forest sm:text-2xl">
						{priceLabel}
					</p>
				</div>
			</div>
		</header>

		<!-- Galería protagonista -->
		<PropertyGallery images={property.images} title={property.title} />

		<!-- Contenido editorial + contacto -->
		<div class="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
			<div class="space-y-10 lg:col-span-7 xl:col-span-8">
				<!-- Superficie, recámaras, baños -->
				<PropertySpecs {property} />

				<!-- Descripción breve -->
				<section aria-labelledby="description-heading">
					<h2 id="description-heading" class="eyebrow">Resumen</h2>
					<p class="mt-3 text-base leading-relaxed text-charcoal">
						{property.description}
					</p>

					{#if property.editorialNotes}
						<p class="mt-3 text-sm leading-relaxed text-charcoal-muted">
							{property.editorialNotes}
						</p>
					{/if}
				</section>

				<!-- Distribución -->
				{#if property.distribution && property.distribution.length > 0}
					<section aria-labelledby="distribution-heading" class="border-t border-sand/70 pt-8">
						<h2 id="distribution-heading" class="eyebrow">Distribución</h2>
						<ul class="mt-4 space-y-2.5">
							{#each property.distribution as item (item)}
								<li class="flex items-start gap-3 text-sm leading-relaxed text-charcoal sm:text-[0.95rem]">
									<span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-forest" aria-hidden="true"></span>
									<span>{item}</span>
								</li>
							{/each}
						</ul>
					</section>
				{/if}

				<!-- Amenidades -->
				{#if property.amenities && property.amenities.length > 0}
					<section aria-labelledby="amenities-heading" class="border-t border-sand/70 pt-8">
						<h2 id="amenities-heading" class="eyebrow">Amenidades</h2>
						<ul class="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
							{#each property.amenities as amenity (amenity)}
								<li class="flex items-center gap-2.5 text-sm text-charcoal">
									<Check class="h-4 w-4 shrink-0 text-sage" strokeWidth={1.6} />
									<span>{amenity}</span>
								</li>
							{/each}
						</ul>
					</section>
				{/if}

				{#if property.isDemo}
					<p class="rounded-2xl border border-sand/80 bg-ivory-light px-4 py-3 text-xs text-charcoal-muted">
						Ficha de demostración con fines ilustrativos.
					</p>
				{/if}
			</div>

			<!-- Tarjeta lateral de consulta -->
			<div class="lg:sticky lg:top-24 lg:col-span-5 xl:col-span-4">
				<ContactCTA
					variant="card"
					{property}
					eyebrow="Consulta privada"
					heading="Solicitar ficha o visita"
					body="Recibe disponibilidad y coordina un recorrido privado con Adolfo."
					showCopyFallback={true}
				/>
			</div>
		</div>
	</div>
</article>

{#if relatedProperties.length > 0}
	<section aria-labelledby="related-heading" class="border-t border-sand/70 py-14 md:py-20">
		<div class="site-container">
			<div class="text-center md:text-left">
				<p class="eyebrow">Más propiedades</p>
				<h2
					id="related-heading"
					class="mt-2 font-display text-2xl font-light text-charcoal sm:text-3xl"
				>
					También en portafolio
				</h2>
			</div>

			<div class="mt-8 grid grid-cols-1 gap-10 md:grid-cols-2 md:gap-8">
				{#each relatedProperties as item (item.id)}
					<PropertyCard property={item} />
				{/each}
			</div>
		</div>
	</section>
{/if}
