<script lang="ts">
	import { ArrowRight } from '@lucide/svelte';

	const pillars = [
		{
			index: '01',
			title: 'Arquitectura',
			detail: 'Luz natural, proporción y materiales nobles.'
		},
		{
			index: '02',
			title: 'Entorno',
			detail: 'Espacios integrados al paisaje y la calma.'
		},
		{
			index: '03',
			title: 'Trato directo',
			detail: 'Acompañamiento personal y confidencial con Adolfo.'
		}
	] as const;
</script>

<section aria-labelledby="about-heading" class="w-full bg-forest py-16 text-ivory md:py-24">
	<div class="site-container">
		<div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
			<!-- Fotografía editorial -->
			<div class="lg:col-span-5">
				<div class="aspect-[4/4.5] overflow-hidden rounded-[1.5rem] bg-forest-deep">
					<img
						src="/images/demo/editorial-detail.webp"
						alt="Muro en cal marfil, travertino y puerta de cedro con sombras de vegetación"
						width="896"
						height="1200"
						loading="lazy"
						decoding="async"
						class="h-full w-full object-cover"
					/>
				</div>
			</div>

			<!-- Propuesta editorial -->
			<div class="text-center lg:col-span-7 lg:text-left">
				<p class="eyebrow-light">Criterio</p>

				<h2
					id="about-heading"
					class="mt-3 font-display text-3xl leading-[1.12] font-light tracking-tight text-ivory sm:text-4xl lg:text-5xl"
				>
					Menos volumen. Mejor selección.
				</h2>

				<p class="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ivory/75 sm:text-base lg:mx-0">
					Cada propiedad responde a una curaduría precisa: valor patrimonial, calidad espacial y
					permanencia.
				</p>

				<div class="mt-9 grid gap-4 border-t border-ivory/15 pt-8 text-left sm:grid-cols-3">
					{#each pillars as pillar (pillar.index)}
						<div class="rounded-2xl border border-ivory/15 bg-forest-deep/45 p-5">
							<span class="font-display text-xs tracking-[0.16em] text-sage-light">
								{pillar.index}
							</span>
							<h3 class="mt-2 font-display text-base font-medium text-ivory">
								{pillar.title}
							</h3>
							<p class="mt-1 text-xs leading-relaxed text-ivory/75">
								{pillar.detail}
							</p>
						</div>
					{/each}
				</div>

				<div class="mt-9 flex justify-center lg:justify-start">
					<a
						href="/contacto"
						class="inline-flex min-h-12 items-center gap-2 rounded-full bg-ivory px-7 text-xs font-medium tracking-[0.1em] text-forest uppercase transition-colors hover:bg-ivory-light"
					>
						<span>Conversar con Adolfo</span>
						<ArrowRight class="h-4 w-4" strokeWidth={1.6} />
					</a>
				</div>
			</div>
		</div>
	</div>
</section>
