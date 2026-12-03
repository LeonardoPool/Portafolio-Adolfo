<script lang="ts">
	import { ArrowLeft, ArrowRight, Expand, X } from '@lucide/svelte';
	import type { PropertyImage } from '#lib/types/property.ts';

	interface Props {
		images: PropertyImage[];
		title: string;
	}

	let { images, title }: Props = $props();

	let currentIndex = $state(0);
	let lightboxOpen = $state(false);

	let activeImage = $derived(images[currentIndex] ?? images[0]);
	let hasMultiple = $derived(images.length > 1);

	function previous() {
		if (!hasMultiple) return;
		currentIndex = (currentIndex - 1 + images.length) % images.length;
	}

	function next() {
		if (!hasMultiple) return;
		currentIndex = (currentIndex + 1) % images.length;
	}

	function select(index: number) {
		currentIndex = index;
	}

	function formatCounter(index: number, total: number): string {
		return `${String(index + 1).padStart(2, '0')}/${String(total).padStart(2, '0')}`;
	}

	$effect(() => {
		if (!lightboxOpen) return;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';

		const handleKeydown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') lightboxOpen = false;
			if (event.key === 'ArrowLeft') previous();
			if (event.key === 'ArrowRight') next();
		};

		window.addEventListener('keydown', handleKeydown);

		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener('keydown', handleKeydown);
		};
	});
</script>

{#if activeImage}
	<section aria-label="Galería fotográfica de {title}" class="w-full">
		<!-- Fotografía principal protagonista -->
		<div
			class="relative aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-ivory-dark md:aspect-[16/10] md:rounded-[1.85rem]"
		>
			<img
				src={activeImage.src}
				alt={activeImage.alt}
				width={activeImage.width}
				height={activeImage.height}
				loading="eager"
				decoding="sync"
				fetchpriority="high"
				class="h-full w-full object-cover"
			/>

			<div
				class="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-forest-deep/65 to-transparent"
				aria-hidden="true"
			></div>

			<!-- Botón ampliar -->
			<button
				type="button"
				onclick={() => (lightboxOpen = true)}
				aria-label="Ampliar fotografía"
				class="absolute top-3.5 right-3.5 inline-flex h-11 w-11 items-center justify-center rounded-full bg-ivory-light/90 text-forest backdrop-blur-sm transition-colors hover:bg-ivory active:scale-95"
			>
				<Expand class="h-4 w-4" strokeWidth={1.6} />
			</button>

			<!-- Barra inferior: pie breve + paginador -->
			<div
				class="absolute right-3.5 bottom-3.5 left-3.5 flex items-center justify-between gap-3 sm:right-5 sm:bottom-4 sm:left-5"
			>
				<p class="hidden max-w-md truncate text-xs text-ivory/90 sm:block">
					{activeImage.caption ?? activeImage.alt}
				</p>

				{#if hasMultiple}
					<div class="ml-auto inline-flex items-center gap-1 rounded-full bg-forest-deep/55 px-1.5 text-ivory backdrop-blur-sm">
						<button
							type="button"
							onclick={previous}
							aria-label="Fotografía anterior"
							class="inline-flex h-11 w-11 items-center justify-center rounded-full text-ivory transition-colors hover:bg-ivory/15 active:scale-95"
						>
							<ArrowLeft class="h-4 w-4" strokeWidth={1.6} />
						</button>
						<span class="font-display text-xs tracking-[0.14em] tabular-nums">
							{formatCounter(currentIndex, images.length)}
						</span>
						<button
							type="button"
							onclick={next}
							aria-label="Fotografía siguiente"
							class="inline-flex h-11 w-11 items-center justify-center rounded-full text-ivory transition-colors hover:bg-ivory/15 active:scale-95"
						>
							<ArrowRight class="h-4 w-4" strokeWidth={1.6} />
						</button>
					</div>
				{/if}
			</div>
		</div>

		<!-- Pie en móvil -->
		{#if activeImage.caption}
			<p class="mt-2.5 px-1 text-xs text-charcoal-muted sm:hidden">
				{activeImage.caption}
			</p>
		{/if}

		<!-- Miniaturas -->
		{#if hasMultiple}
			<div
				class="mt-3.5 grid grid-cols-3 gap-2.5 sm:grid-cols-4 md:grid-cols-5"
				role="tablist"
				aria-label="Seleccionar vista de la galería"
			>
				{#each images as image, index (image.src)}
					{@const selected = index === currentIndex}
					<button
						type="button"
						role="tab"
						aria-selected={selected}
						aria-label="Ver fotografía {index + 1} de {images.length}"
						onclick={() => select(index)}
						class="relative aspect-[4/3] min-h-14 overflow-hidden rounded-xl bg-ivory-dark transition-opacity {selected
							? 'ring-2 ring-forest ring-offset-2 ring-offset-ivory'
							: 'opacity-70 hover:opacity-100'}"
					>
						<img
							src={image.src}
							alt={image.alt}
							width={image.width}
							height={image.height}
							loading="lazy"
							decoding="async"
							class="h-full w-full object-cover"
						/>
					</button>
				{/each}
			</div>
		{/if}
	</section>

	{#if lightboxOpen}
		<div
			role="dialog"
			aria-modal="true"
			aria-label="Fotografía ampliada de {title}"
			class="fixed inset-0 z-50 flex flex-col justify-between bg-forest-deep/95 p-4 text-ivory sm:p-6"
		>
			<div class="flex items-center justify-between">
				<span class="font-display text-xs tracking-[0.16em] text-sage-light uppercase">
					{title} · {formatCounter(currentIndex, images.length)}
				</span>
				<button
					type="button"
					onclick={() => (lightboxOpen = false)}
					aria-label="Cerrar vista ampliada"
					class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:bg-ivory hover:text-forest"
				>
					<X class="h-4 w-4" strokeWidth={1.6} />
				</button>
			</div>

			<div class="relative my-4 flex flex-1 items-center justify-center overflow-hidden">
				<img
					src={activeImage.src}
					alt={activeImage.alt}
					width={activeImage.width}
					height={activeImage.height}
					class="max-h-[78dvh] max-w-full rounded-2xl object-contain"
				/>
			</div>

			<div class="flex items-center justify-between gap-4">
				<p class="text-xs text-ivory/75">
					{activeImage.caption ?? activeImage.alt}
				</p>

				{#if hasMultiple}
					<div class="flex shrink-0 items-center gap-2">
						<button
							type="button"
							onclick={previous}
							aria-label="Anterior"
							class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:bg-ivory hover:text-forest"
						>
							<ArrowLeft class="h-4 w-4" strokeWidth={1.6} />
						</button>
						<button
							type="button"
							onclick={next}
							aria-label="Siguiente"
							class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:bg-ivory hover:text-forest"
						>
							<ArrowRight class="h-4 w-4" strokeWidth={1.6} />
						</button>
					</div>
				{/if}
			</div>
		</div>
	{/if}
{/if}
