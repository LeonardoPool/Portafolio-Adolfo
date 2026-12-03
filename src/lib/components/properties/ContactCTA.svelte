<script lang="ts">
	import { ArrowRight, Check, Copy, MessageCircle } from '@lucide/svelte';
	import type { Property } from '#lib/types/property.ts';
	import { buildPropertyInquiryMessage, buildWhatsAppUrl } from '#lib/utils/format.ts';

	interface Props {
		property?: Pick<Property, 'title' | 'location'>;
		eyebrow?: string;
		heading?: string;
		body?: string;
		variant?: 'editorial' | 'card';
		showCopyFallback?: boolean;
	}

	let {
		property,
		eyebrow = 'Atención directa',
		heading = 'Conversemos.',
		body = 'Visitas privadas, fichas completas y asesoría directa con Adolfo.',
		variant = 'editorial',
		showCopyFallback = false
	}: Props = $props();

	let copied = $state(false);

	let whatsAppUrl = $derived(buildWhatsAppUrl(property));
	let inquiryMessage = $derived(buildPropertyInquiryMessage(property));

	async function copyInquiry() {
		try {
			await navigator.clipboard.writeText(inquiryMessage);
			copied = true;
			setTimeout(() => {
				copied = false;
			}, 2500);
		} catch {
			// Ignorar si el navegador bloquea el portapapeles
		}
	}
</script>

{#if variant === 'card'}
	<aside class="rounded-[1.5rem] border border-sand/75 bg-ivory-light p-6">
		<p class="eyebrow">{eyebrow}</p>
		<h2 class="mt-2 font-display text-xl font-normal text-charcoal">
			{heading}
		</h2>
		<p class="mt-2 text-sm leading-relaxed text-charcoal-muted">
			{body}
		</p>

		<div class="mt-5 flex flex-col gap-2.5">
			{#if whatsAppUrl}
				<a
					href={whatsAppUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-5 text-xs font-medium tracking-[0.1em] text-ivory uppercase transition-colors hover:bg-forest-deep"
				>
					<MessageCircle class="h-4 w-4" strokeWidth={1.6} />
					<span>Consultar por WhatsApp</span>
				</a>
			{:else}
				<a
					href="/contacto"
					class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-5 text-xs font-medium tracking-[0.1em] text-ivory uppercase transition-colors hover:bg-forest-deep"
				>
					<MessageCircle class="h-4 w-4" strokeWidth={1.6} />
					<span>Contactar a Adolfo</span>
				</a>

				{#if showCopyFallback}
					<button
						type="button"
						onclick={copyInquiry}
						class="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-sand px-4 text-xs font-medium tracking-[0.08em] text-forest uppercase transition-colors hover:border-forest hover:bg-ivory"
					>
						{#if copied}
							<Check class="h-3.5 w-3.5" strokeWidth={1.8} />
							<span>Mensaje copiado</span>
						{:else}
							<Copy class="h-3.5 w-3.5" strokeWidth={1.5} />
							<span>Copiar consulta</span>
						{/if}
					</button>
				{/if}

				<p class="pt-1 text-xs text-sage">
					WhatsApp directo pendiente de número oficial.
				</p>
			{/if}
		</div>
	</aside>
{:else}
	<section class="w-full border-t border-sand/65 bg-ivory-light/70 py-16 md:py-22">
		<div class="site-container text-center">
			<p class="eyebrow">{eyebrow}</p>
			<h2
				class="mx-auto mt-2.5 max-w-lg font-display text-3xl font-light tracking-tight text-charcoal sm:text-4xl"
			>
				{heading}
			</h2>
			<p class="mx-auto mt-3 max-w-md text-sm leading-relaxed text-charcoal-muted sm:text-base">
				{body}
			</p>

			<div class="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
				{#if whatsAppUrl}
					<a
						href={whatsAppUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-7 text-xs font-medium tracking-[0.1em] text-ivory uppercase transition-colors hover:bg-forest-deep sm:w-auto"
					>
						<MessageCircle class="h-4 w-4" strokeWidth={1.6} />
						<span>WhatsApp</span>
					</a>
				{:else}
					<a
						href="/contacto"
						class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-7 text-xs font-medium tracking-[0.1em] text-ivory uppercase transition-colors hover:bg-forest-deep sm:w-auto"
					>
						<MessageCircle class="h-4 w-4" strokeWidth={1.6} />
						<span>Contactar a Adolfo</span>
					</a>
				{/if}

				<a
					href="/propiedades"
					class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-sand bg-ivory px-7 text-xs font-medium tracking-[0.1em] text-forest uppercase transition-colors hover:border-forest hover:bg-forest hover:text-ivory sm:w-auto"
				>
					<span>Ver catálogo</span>
					<ArrowRight class="h-3.5 w-3.5" strokeWidth={1.6} />
				</a>
			</div>
		</div>
	</section>
{/if}
