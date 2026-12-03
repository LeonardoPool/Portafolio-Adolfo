<script lang="ts">
	import { ArrowUpRight, Check, Copy, Mail, MapPin, MessageCircle, Phone } from '@lucide/svelte';
	import SeoHead from '#lib/components/layout/SeoHead.svelte';
	import { siteConfig } from '#lib/data/site-config.ts';
	import { buildPropertyInquiryMessage, buildWhatsAppUrl } from '#lib/utils/format.ts';

	let copied = $state(false);
	let whatsAppUrl = $derived(buildWhatsAppUrl());
	let defaultMessage = $derived(buildPropertyInquiryMessage());

	async function copyMessage() {
		try {
			await navigator.clipboard.writeText(defaultMessage);
			copied = true;
			setTimeout(() => {
				copied = false;
			}, 2500);
		} catch {
			// Ignorar si el navegador bloquea el portapapeles
		}
	}
</script>

<SeoHead
	title="Contacto"
	description="Contacto directo con Adolfo para fichas de propiedades, visitas privadas y asesoría inmobiliaria."
	path="/contacto"
/>

<section aria-labelledby="contact-heading" class="pt-8 pb-16 sm:pt-12 md:pt-16 md:pb-22">
	<div class="site-container">
		<header class="max-w-xl text-center md:text-left">
			<p class="eyebrow">Contacto</p>
			<h1
				id="contact-heading"
				class="mt-2.5 font-display text-3xl font-light tracking-tight text-charcoal sm:text-5xl"
			>
				Conversemos.
			</h1>
			<p class="mt-3 text-sm leading-relaxed text-charcoal-muted sm:text-base">
				Atención personal y confidencial con {siteConfig.advisorName}.
			</p>
		</header>

		<div class="mt-10 grid gap-5 md:mt-12 md:grid-cols-12 md:gap-6">
			<!-- Canal principal WhatsApp -->
			<div
				id="canal-whatsapp"
				class="flex flex-col justify-between rounded-[1.5rem] border border-sand/75 bg-ivory-light p-6 text-center sm:p-8 md:col-span-7 md:text-left"
			>
				<div>
					<p class="eyebrow">Canal directo</p>
					<h2 class="mt-2 font-display text-2xl font-normal text-charcoal">WhatsApp</h2>
					<p class="mt-2 text-sm text-charcoal-muted">
						Disponibilidad, fichas completas y visitas privadas.
					</p>
				</div>

				<div class="mt-7">
					{#if whatsAppUrl}
						<a
							href={whatsAppUrl}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-6 text-xs font-medium tracking-[0.1em] text-ivory uppercase transition-colors hover:bg-forest-deep sm:w-auto"
						>
							<MessageCircle class="h-4 w-4" strokeWidth={1.6} />
							<span>Abrir WhatsApp</span>
						</a>
					{:else}
						<div class="rounded-2xl border border-sand/80 bg-ivory p-4 text-left">
							<p class="text-xs font-medium tracking-[0.08em] text-forest uppercase">
								Número pendiente de confirmación
							</p>
							<p class="mt-1.5 text-xs leading-relaxed text-charcoal-muted">
								El botón directo se habilitará al configurar el número oficial de {siteConfig.advisorName}.
							</p>
							<button
								type="button"
								onclick={copyMessage}
								class="mt-3.5 inline-flex min-h-11 items-center gap-2 rounded-full border border-forest/40 px-4 text-xs font-medium tracking-[0.08em] text-forest uppercase transition-colors hover:border-forest hover:bg-forest hover:text-ivory"
							>
								{#if copied}
									<Check class="h-3.5 w-3.5" strokeWidth={1.8} />
									<span>Mensaje copiado</span>
								{:else}
									<Copy class="h-3.5 w-3.5" strokeWidth={1.5} />
									<span>Copiar mensaje base</span>
								{/if}
							</button>
						</div>
					{/if}
				</div>
			</div>

			<!-- Datos de asesoría configurables -->
			<div
				class="flex flex-col justify-between rounded-[1.5rem] border border-sand/75 bg-ivory p-6 text-center sm:p-8 md:col-span-5 md:text-left"
			>
				<div class="space-y-5">
					<div>
						<p class="eyebrow">Asesor</p>
						<p class="mt-1.5 font-display text-lg font-medium text-charcoal">
							{siteConfig.advisorName}
						</p>
						<p class="text-xs text-charcoal-muted">{siteConfig.advisorRole}</p>
					</div>

					{#if siteConfig.operatingLocation}
						<div class="border-t border-sand/65 pt-4">
							<p class="eyebrow">Ubicación</p>
							<p
								class="mt-1.5 inline-flex items-center justify-center gap-1.5 text-sm text-charcoal md:justify-start"
							>
								<MapPin class="h-4 w-4 text-sage" strokeWidth={1.5} />
								<span>{siteConfig.operatingLocation}</span>
							</p>
						</div>
					{/if}

					{#if siteConfig.phone}
						<div class="border-t border-sand/65 pt-4">
							<p class="eyebrow">Teléfono</p>
							<a
								href="tel:{siteConfig.phone.replace(/\s+/g, '')}"
								class="mt-1.5 inline-flex min-h-11 items-center gap-2 text-sm text-forest hover:opacity-75"
							>
								<Phone class="h-4 w-4 text-sage" strokeWidth={1.5} />
								<span>{siteConfig.phone}</span>
							</a>
						</div>
					{/if}

					{#if siteConfig.email}
						<div class="border-t border-sand/65 pt-4">
							<p class="eyebrow">Correo</p>
							<a
								href="mailto:{siteConfig.email}"
								class="mt-1.5 inline-flex min-h-11 items-center gap-2 text-sm text-forest hover:opacity-75"
							>
								<Mail class="h-4 w-4 text-sage" strokeWidth={1.5} />
								<span>{siteConfig.email}</span>
							</a>
						</div>
					{/if}

					{#if siteConfig.socials.length > 0}
						<div class="border-t border-sand/65 pt-4">
							<p class="eyebrow">Redes</p>
							<div class="mt-2 flex flex-wrap justify-center gap-3 md:justify-start">
								{#each siteConfig.socials as social (social.url)}
									<a
										href={social.url}
										target="_blank"
										rel="noopener noreferrer"
										class="inline-flex min-h-11 items-center gap-1 text-xs font-medium tracking-[0.08em] text-forest uppercase hover:opacity-75"
									>
										<span>{social.label}</span>
										<ArrowUpRight class="h-3.5 w-3.5" strokeWidth={1.6} />
									</a>
								{/each}
							</div>
						</div>
					{/if}

					{#if !siteConfig.phone && !siteConfig.email && siteConfig.socials.length === 0}
						<div class="border-t border-sand/65 pt-4">
							<p class="eyebrow">Otros medios</p>
							<p class="mt-1.5 text-xs text-charcoal-muted">
								Correo y redes disponibles próximamente.
							</p>
						</div>
					{/if}
				</div>

				<p class="mt-6 border-t border-sand/65 pt-4 text-xs text-sage">
					Atención con cita previa.
				</p>
			</div>
		</div>
	</div>
</section>
