<script lang="ts">
	import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from '@lucide/svelte';
	import { navigationLinks, siteConfig } from '#lib/data/site-config.ts';
	import { buildWhatsAppUrl } from '#lib/utils/format.ts';

	const currentYear = new Date().getFullYear();
	let whatsAppUrl = $derived(buildWhatsAppUrl());
</script>

<footer class="w-full bg-forest text-ivory">
	<div class="site-container py-12 md:py-14">
		<div class="grid gap-10 text-center md:grid-cols-12 md:items-center md:text-left">
			<div class="md:col-span-5">
				<a
					href="/"
					class="inline-block font-display text-base font-medium tracking-[0.28em] text-ivory uppercase"
				>
					{siteConfig.brandShort}
				</a>
				<p class="mt-2.5 text-sm text-ivory/75">{siteConfig.tagline}</p>
				{#if siteConfig.operatingLocation}
					<p
						class="mt-3 inline-flex items-center justify-center gap-1.5 text-xs text-sage-light md:justify-start"
					>
						<MapPin class="h-3.5 w-3.5" strokeWidth={1.5} />
						<span>{siteConfig.operatingLocation}</span>
					</p>
				{/if}
			</div>

			<nav
				aria-label="Navegación pie de página"
				class="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 md:col-span-4 md:justify-start"
			>
				{#each navigationLinks as link (link.href)}
					<a
						href={link.href}
						class="inline-flex min-h-11 items-center text-sm text-ivory/80 transition-colors hover:text-ivory"
					>
						{link.label}
					</a>
				{/each}
			</nav>

			<div class="flex flex-col items-center gap-2.5 md:col-span-3 md:items-end">
				{#if whatsAppUrl}
					<a
						href={whatsAppUrl}
						target="_blank"
						rel="noopener noreferrer"
						class="inline-flex min-h-11 items-center gap-2 rounded-full bg-ivory px-5 text-xs font-medium tracking-[0.1em] text-forest uppercase transition-colors hover:bg-ivory-light"
					>
						<MessageCircle class="h-3.5 w-3.5" strokeWidth={1.6} />
						<span>WhatsApp</span>
					</a>
				{:else}
					<a
						href="/contacto"
						class="inline-flex min-h-11 items-center gap-2 rounded-full border border-ivory/30 px-5 text-xs font-medium tracking-[0.1em] text-ivory uppercase transition-colors hover:bg-ivory hover:text-forest"
					>
						<span>Contacto</span>
						<ArrowUpRight class="h-3.5 w-3.5" strokeWidth={1.6} />
					</a>
				{/if}

				{#if siteConfig.phone}
					<a
						href="tel:{siteConfig.phone.replace(/\s+/g, '')}"
						class="inline-flex items-center gap-1.5 text-xs text-ivory/75 hover:text-ivory"
					>
						<Phone class="h-3.5 w-3.5 text-sage-light" strokeWidth={1.5} />
						<span>{siteConfig.phone}</span>
					</a>
				{/if}

				{#if siteConfig.email}
					<a
						href="mailto:{siteConfig.email}"
						class="inline-flex items-center gap-1.5 text-xs text-ivory/75 hover:text-ivory"
					>
						<Mail class="h-3.5 w-3.5 text-sage-light" strokeWidth={1.5} />
						<span>{siteConfig.email}</span>
					</a>
				{/if}
			</div>
		</div>

		<div
			class="mt-10 flex flex-col items-center justify-between gap-3 border-t border-ivory/15 pt-6 text-xs text-sage-light sm:flex-row"
		>
			<p>© {currentYear} {siteConfig.brandName} · {siteConfig.advisorRole}</p>

			{#if siteConfig.socials.length > 0}
				<div class="flex flex-wrap items-center gap-4">
					{#each siteConfig.socials as social (social.url)}
						<a
							href={social.url}
							target="_blank"
							rel="noopener noreferrer"
							class="inline-flex items-center gap-1 tracking-[0.08em] uppercase hover:text-ivory"
						>
							<span>{social.label}</span>
							<ArrowUpRight class="h-3 w-3" strokeWidth={1.6} />
						</a>
					{/each}
				</div>
			{/if}
		</div>
	</div>
</footer>
