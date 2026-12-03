<script lang="ts">
	import {
		ArrowLeft,
		ArrowRight,
		Calendar,
		Compass,
		Home,
		MapPin
	} from '@lucide/svelte';
	import type { Property } from '#lib/types/property.ts';
	import {
		buildWhatsAppUrl,
		formatArea,
		formatPropertyType
	} from '#lib/utils/format.ts';

	interface Props {
		properties: Property[];
	}

	let { properties }: Props = $props();

	let activeIndex = $state(0);

	let activeProperty = $derived(properties[activeIndex] ?? properties[0]);
	let total = $derived(properties.length);
	let whatsAppUrl = $derived(buildWhatsAppUrl());

	let heroMainImage = $derived.by(() => {
		if (!activeProperty) return null;
		if (activeIndex === 0) {
			return {
				src: '/images/demo/hero-residence.webp',
				alt: 'Residencia contemporánea en piedra travertino, madera de roble y espejo de agua rodeada de vegetación',
				width: 896,
				height: 1200
			};
		}
		return activeProperty.images[0] ?? null;
	});

	let secondaryPhoto = $derived.by(() => {
		if (!activeProperty) return null;
		if (activeIndex === 0) {
			return activeProperty.images[2] ?? activeProperty.images[1] ?? activeProperty.images[0];
		}
		return activeProperty.images[1] ?? activeProperty.images[0];
	});

	let detailThumbnail = $derived.by(() => {
		if (!activeProperty) return null;
		if (activeIndex === 0) {
			return activeProperty.images[1] ?? activeProperty.images[0];
		}
		return activeProperty.images[2] ?? activeProperty.images[0];
	});

	let primaryMetric = $derived(
		formatArea(activeProperty?.area ?? activeProperty?.landArea, activeProperty?.areaUnit) ?? '—'
	);

	let secondaryMetricNote = $derived.by(() => {
		if (!activeProperty) return '';
		const parts: string[] = [];
		if (typeof activeProperty.bedrooms === 'number') {
			parts.push(`${activeProperty.bedrooms} rec.`);
		}
		if (typeof activeProperty.bathrooms === 'number') {
			parts.push(`${activeProperty.bathrooms} baños`);
		}
		if (parts.length > 0) return parts.join(' · ');
		return activeProperty.landArea ? 'Terreno residencial' : 'Selección curada';
	});

	function previous() {
		if (total <= 1) return;
		activeIndex = (activeIndex - 1 + total) % total;
	}

	function next() {
		if (total <= 1) return;
		activeIndex = (activeIndex + 1) % total;
	}

	function formatSlideCounter(index: number, count: number): string {
		return `${String(index + 1).padStart(2, '0')}/${String(count).padStart(2, '0')}`;
	}
</script>

{#if activeProperty}
	<section aria-labelledby="hero-heading" class="w-full py-5 sm:py-7 lg:py-6 xl:py-8">
		<div class="site-container">
			<div
				class="grid grid-cols-1 gap-6 lg:h-[clamp(560px,calc(100dvh-118px),685px)] lg:grid-cols-[minmax(0,43fr)_minmax(0,57fr)] lg:items-stretch lg:gap-8 xl:gap-12"
			>
				<!-- ÁREA IZQUIERDA (43% escritorio): Contenido editorial directo sobre el fondo marfil -->
				<div class="flex min-w-0 flex-col justify-between gap-6 lg:py-2">
					<!-- Bloque superior: Titular, descripción breve y CTAs -->
					<div class="text-center lg:text-left">
						<h1
							id="hero-heading"
							class="font-display text-[1.85rem] leading-[1.03] font-light tracking-[-0.015em] text-forest uppercase [word-spacing:0.12em] min-[375px]:text-[2.2rem] sm:text-5xl lg:text-[3.25rem] xl:text-[3.85rem]"
						>
							<span class="block">Habitar</span>
							<span
								class="mt-1 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 lg:justify-start"
							>
								<span>el entorno</span>
								<span
									class="inline-block font-sans text-[0.65rem] leading-tight font-medium tracking-[0.18em] text-sage uppercase"
								>
									Curaduría<br class="hidden sm:inline" /> inmobiliaria
								</span>
							</span>
						</h1>

						<p
							class="mx-auto mt-4 max-w-md text-sm leading-relaxed text-charcoal-muted sm:text-[0.95rem] lg:mx-0 lg:max-w-lg xl:text-base"
						>
							Residencias contemporáneas, villas y terrenos seleccionados por su luz, arquitectura y
							paisaje.
						</p>

						<!-- Acciones principales (visibles inmediatamente en móvil y escritorio) -->
						<div
							class="mt-6 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center lg:mt-7 lg:justify-start"
						>
							<a
								href="/propiedades"
								class="inline-flex min-h-12 items-center justify-center gap-2.5 rounded-full bg-forest px-6 text-xs font-medium tracking-[0.1em] text-ivory uppercase transition-colors hover:bg-forest-deep xl:px-7"
							>
								<span>Explorar propiedades</span>
								<ArrowRight class="h-4 w-4" strokeWidth={1.6} />
							</a>

							{#if whatsAppUrl}
								<a
									href={whatsAppUrl}
									target="_blank"
									rel="noopener noreferrer"
									class="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-sand bg-ivory-light px-5 text-xs font-medium tracking-[0.08em] text-charcoal uppercase transition-colors hover:border-forest hover:text-forest xl:px-6"
								>
									<span>Agendar consulta</span>
									<Calendar class="h-3.5 w-3.5 text-sage" strokeWidth={1.6} />
								</a>
							{:else}
								<a
									href="/contacto"
									class="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-sand bg-ivory-light px-5 text-xs font-medium tracking-[0.08em] text-charcoal uppercase transition-colors hover:border-forest hover:text-forest xl:px-6"
								>
									<span>Agendar consulta</span>
									<Calendar class="h-3.5 w-3.5 text-sage" strokeWidth={1.6} />
								</a>
							{/if}
						</div>

						<!-- Selector móvil encima de la fotografía -->
						<div
							role="tablist"
							aria-label="Seleccionar propiedad destacada"
							class="mt-6 flex flex-wrap items-center justify-center gap-1.5 lg:hidden"
						>
							{#each properties as item, index (item.id)}
								{@const isSelected = index === activeIndex}
								<button
									type="button"
									role="tab"
									aria-selected={isSelected}
									onclick={() => (activeIndex = index)}
									class="min-h-11 rounded-full px-3.5 text-xs font-medium tracking-[0.04em] transition-colors {isSelected
										? 'bg-forest text-ivory'
										: 'border border-sand bg-ivory-light text-charcoal-muted hover:border-forest hover:text-forest'}"
								>
									{formatPropertyType(item.propertyType)}
								</button>
							{/each}
						</div>
					</div>

					<!-- Bloque inferior (escritorio): 2 módulos secundarios proporcionados -->
					<div class="hidden grid-cols-2 gap-4 lg:grid">
						<!-- Módulo 1: Fotografía secundaria + indicadores -->
						<div class="flex flex-col gap-2.5">
							<a
								href="/propiedades/{activeProperty.slug}"
								class="group relative block h-[235px] overflow-hidden rounded-2xl bg-ivory-dark xl:h-[268px]"
								aria-label="Ver detalles de {activeProperty.title}"
							>
								{#if secondaryPhoto}
									<img
										src={secondaryPhoto.src}
										alt={secondaryPhoto.alt}
										width={secondaryPhoto.width}
										height={secondaryPhoto.height}
										loading="eager"
										decoding="async"
										class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
									/>
								{/if}

								<span
									class="absolute top-3 left-3 rounded-full bg-forest/90 px-3 py-1 text-[0.65rem] font-medium tracking-[0.08em] text-ivory uppercase backdrop-blur-xs"
								>
									{formatPropertyType(activeProperty.propertyType)}
								</span>

								<span
									class="absolute right-3 bottom-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-forest text-ivory transition-transform group-hover:translate-x-0.5"
									aria-hidden="true"
								>
									<ArrowRight class="h-4 w-4" strokeWidth={1.6} />
								</span>
							</a>

							<div class="flex items-center gap-1.5 px-1">
								{#each properties as item, index (item.id)}
									<button
										type="button"
										aria-label="Mostrar {item.title}"
										aria-pressed={index === activeIndex}
										onclick={() => (activeIndex = index)}
										class="h-1.5 flex-1 rounded-full transition-colors {index === activeIndex
											? 'bg-forest'
											: 'bg-sand/85 hover:bg-sage'}"
									></button>
								{/each}
							</div>
						</div>

						<!-- Módulo 2: Dato inmobiliario + vista complementaria -->
						<a
							href="/propiedades/{activeProperty.slug}"
							class="group flex h-[235px] flex-col justify-between rounded-2xl border border-sand/75 bg-ivory-light p-4 transition-colors hover:border-forest/55 xl:h-[268px]"
						>
							<div>
								<div class="flex items-center gap-2">
									<span
										class="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-sand bg-ivory text-forest"
									>
										<Compass class="h-3.5 w-3.5" strokeWidth={1.5} />
									</span>
									<span class="truncate text-xs font-medium text-charcoal">
										{activeProperty.title}
									</span>
								</div>

								<p class="mt-2.5 text-xs text-charcoal-muted">
									{secondaryMetricNote}
								</p>

								<p class="mt-1 font-display text-2xl font-normal tracking-tight text-forest xl:text-[1.7rem]">
									{primaryMetric}
								</p>
							</div>

							{#if detailThumbnail}
								<div class="h-[88px] overflow-hidden rounded-xl bg-ivory-dark xl:h-[112px]">
									<img
										src={detailThumbnail.src}
										alt={detailThumbnail.alt}
										width={detailThumbnail.width}
										height={detailThumbnail.height}
										loading="eager"
										decoding="async"
										class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
									/>
								</div>
							{/if}
						</a>
					</div>
				</div>

				<!-- ÁREA DERECHA (57% escritorio): Fotografía arquitectónica protagonista -->
				<div
					class="relative aspect-[4/5] w-full min-w-0 overflow-hidden rounded-[1.5rem] bg-forest-deep sm:aspect-[16/10] lg:aspect-auto lg:h-full lg:rounded-[1.75rem]"
				>
					{#if heroMainImage}
						<img
							src={heroMainImage.src}
							alt={heroMainImage.alt}
							width={heroMainImage.width}
							height={heroMainImage.height}
							loading="eager"
							decoding="sync"
							fetchpriority="high"
							class="h-full w-full object-cover"
						/>
					{/if}

					<!-- Degradado inferior discreto para contraste -->
					<div
						class="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-forest-deep/75 via-forest-deep/25 to-transparent"
						aria-hidden="true"
					></div>

					<!-- Selector segmentado flotante en escritorio -->
					<div
						role="tablist"
						aria-label="Cambiar propiedad destacada"
						class="absolute top-5 right-5 hidden lg:flex"
					>
						<div
							class="inline-flex items-center gap-1 rounded-full border border-ivory/60 bg-ivory-light/92 p-1 backdrop-blur-md"
						>
							{#each properties as item, index (item.id)}
								{@const isSelected = index === activeIndex}
								<button
									type="button"
									role="tab"
									aria-selected={isSelected}
									onclick={() => (activeIndex = index)}
									class="min-h-9 rounded-full px-4 text-xs font-medium tracking-[0.03em] transition-colors {isSelected
										? 'bg-forest text-ivory'
										: 'text-charcoal hover:text-forest'}"
								>
									{formatPropertyType(item.propertyType)}
								</button>
							{/each}
						</div>
					</div>

					<!-- Etiqueta arquitectónica con ancla (solo escritorio) -->
					<div class="absolute top-[22%] left-[7%] hidden flex-col items-center lg:flex">
						<a
							href="/propiedades/{activeProperty.slug}"
							class="group inline-flex items-center gap-3 rounded-full border border-ivory/60 bg-ivory-light/95 py-1.5 pr-4 pl-1.5 backdrop-blur-md transition-colors hover:bg-ivory"
						>
							<span
								class="inline-flex h-8 w-8 items-center justify-center rounded-full bg-forest text-ivory"
							>
								<Home class="h-3.5 w-3.5" strokeWidth={1.6} />
							</span>
							<span class="flex flex-col text-left leading-tight">
								<span class="text-xs font-medium text-charcoal">
									{activeProperty.title}
								</span>
								<span
									class="text-[0.68rem] text-sage underline decoration-sand underline-offset-2 group-hover:text-forest"
								>
									ver ficha
								</span>
							</span>
						</a>
						<span class="h-12 w-px bg-ivory/80" aria-hidden="true"></span>
						<span
							class="h-3.5 w-3.5 rounded-full border-2 border-ivory bg-forest/90"
							aria-hidden="true"
						></span>
					</div>

					<!-- Ubicación y navegación de galería -->
					<div
						class="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between gap-2 sm:right-5 sm:bottom-5 sm:left-5"
					>
						{#if activeProperty.location?.display}
							<span
								class="inline-flex max-w-[54%] items-center gap-1.5 truncate rounded-full bg-ivory-light/95 px-3 py-2 text-xs font-medium text-charcoal backdrop-blur-sm sm:max-w-[60%] sm:px-3.5"
							>
								<MapPin class="h-3.5 w-3.5 shrink-0 text-forest" strokeWidth={1.6} />
								<span class="truncate">{activeProperty.location.display}</span>
							</span>
						{:else}
							<span></span>
						{/if}

						{#if total > 1}
							<div class="inline-flex items-center gap-0.5 text-ivory">
								<button
									type="button"
									onclick={previous}
									aria-label="Propiedad anterior"
									class="inline-flex h-11 w-11 items-center justify-center rounded-full text-ivory transition-colors hover:bg-ivory/15 active:scale-95"
								>
									<ArrowLeft class="h-4 w-4" strokeWidth={1.6} />
								</button>
								<span class="font-display text-xs tracking-[0.14em] tabular-nums">
									{formatSlideCounter(activeIndex, total)}
								</span>
								<button
									type="button"
									onclick={next}
									aria-label="Siguiente propiedad"
									class="inline-flex h-11 w-11 items-center justify-center rounded-full text-ivory transition-colors hover:bg-ivory/15 active:scale-95"
								>
									<ArrowRight class="h-4 w-4" strokeWidth={1.6} />
								</button>
							</div>
						{/if}
					</div>
				</div>

				<!-- Módulo secundario reorganizado verticalmente en móvil -->
				<a
					href="/propiedades/{activeProperty.slug}"
					class="flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-sand/75 bg-ivory-light p-3.5 transition-colors hover:border-forest/55 sm:gap-4 sm:p-4 lg:hidden"
				>
					<div class="flex min-w-0 items-center gap-3.5">
						{#if secondaryPhoto}
							<img
								src={secondaryPhoto.src}
								alt={secondaryPhoto.alt}
								width={secondaryPhoto.width}
								height={secondaryPhoto.height}
								loading="lazy"
								decoding="async"
								class="h-14 w-16 shrink-0 rounded-xl object-cover"
							/>
						{/if}
						<div class="min-w-0">
							<p class="eyebrow">{formatPropertyType(activeProperty.propertyType)}</p>
							<p class="mt-0.5 truncate font-display text-base font-medium text-charcoal">
								{activeProperty.title}
							</p>
							<p class="mt-0.5 text-xs text-charcoal-muted">
								{primaryMetric} · {secondaryMetricNote}
							</p>
						</div>
					</div>

					<span
						class="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-forest text-ivory"
						aria-hidden="true"
					>
						<ArrowRight class="h-4 w-4" strokeWidth={1.6} />
					</span>
				</a>
			</div>
		</div>
	</section>
{/if}
