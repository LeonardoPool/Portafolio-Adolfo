<script lang="ts">
	import { page } from '$app/state';
	import { Menu } from '@lucide/svelte';
	import { navigationLinks, siteConfig } from '#lib/data/site-config.ts';
	import { buildWhatsAppUrl } from '#lib/utils/format.ts';
	import MobileNavigation from './MobileNavigation.svelte';

	let mobileMenuOpen = $state(false);
	let whatsAppUrl = $derived(buildWhatsAppUrl());

	function isActive(href: string): boolean {
		const pathname = page.url.pathname;
		if (href === '/') return pathname === '/';
		return pathname === href || pathname.startsWith(`${href}/`);
	}
</script>

<a
	href="#contenido-principal"
	class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-forest focus:px-4 focus:py-2.5 focus:text-sm focus:text-ivory"
>
	Saltar al contenido
</a>

<header
	class="sticky top-0 z-40 w-full border-b border-sand/60 bg-ivory/95 backdrop-blur-md transition-colors"
>
	<div class="site-container flex h-15 items-center justify-between md:h-[68px]">
		<!-- Identidad a la izquierda -->
		<a
			href="/"
			class="group inline-flex min-h-11 items-center gap-2.5"
			aria-label="{siteConfig.brandName} — Inicio"
		>
			<svg
				class="h-7 w-7 shrink-0 text-forest transition-transform duration-300 group-hover:scale-105"
				viewBox="0 0 36 36"
				fill="none"
				aria-hidden="true"
			>
				<circle cx="18" cy="18" r="16.5" stroke="currentColor" stroke-width="1.2" />
				<circle cx="18" cy="18" r="11" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.45" />
				<path
					d="M18 9.5L24.5 24.5H21.9L20.1 20.3H15.9L14.1 24.5H11.5L18 9.5ZM19.3 18.2L18 14.9L16.7 18.2H19.3Z"
					fill="currentColor"
				/>
			</svg>
			<span class="flex flex-col leading-none">
				<span class="font-display text-sm font-medium tracking-[0.26em] text-forest uppercase">
					{siteConfig.brandShort}
				</span>
				<span class="mt-1 text-[0.58rem] tracking-[0.2em] text-sage uppercase">
					Portafolio
				</span>
			</span>
		</a>

		<!-- Navegación centrada en escritorio -->
		<nav aria-label="Navegación principal" class="hidden items-center gap-8 md:flex">
			{#each navigationLinks as link (link.href)}
				{@const active = isActive(link.href)}
				<a
					href={link.href}
					aria-current={active ? 'page' : undefined}
					class="relative py-2 text-sm tracking-[0.02em] transition-colors {active
						? 'font-medium text-forest'
						: 'text-charcoal-muted hover:text-forest'}"
				>
					{link.label}
					{#if active}
						<span
							class="absolute right-0 bottom-0 left-0 h-0.5 rounded-full bg-forest"
							aria-hidden="true"
						></span>
					{/if}
				</a>
			{/each}
		</nav>

		<!-- Contacto a la derecha -->
		<div class="flex items-center gap-2.5">
			{#if whatsAppUrl}
				<a
					href={whatsAppUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="hidden min-h-10 items-center gap-2 rounded-full border border-sand bg-ivory-light px-4 text-xs font-medium tracking-[0.06em] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory md:inline-flex"
				>
					<span class="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true"></span>
					<span>WhatsApp</span>
				</a>
			{:else}
				<a
					href="/contacto"
					class="hidden min-h-10 items-center gap-2 rounded-full border border-sand bg-ivory-light px-4 text-xs font-medium tracking-[0.06em] text-forest transition-colors hover:border-forest hover:bg-forest hover:text-ivory md:inline-flex"
				>
					<span class="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true"></span>
					<span>Contacto</span>
				</a>
			{/if}

			<button
				type="button"
				onclick={() => (mobileMenuOpen = true)}
				aria-label="Abrir menú"
				aria-expanded={mobileMenuOpen}
				aria-controls="mobile-navigation"
				class="inline-flex min-h-11 items-center gap-2 rounded-full border border-sand bg-ivory-light px-4 text-xs font-medium tracking-[0.08em] text-forest uppercase transition-colors hover:border-forest active:opacity-80 md:hidden"
			>
				<span>Menú</span>
				<Menu class="h-4 w-4" strokeWidth={1.6} />
			</button>
		</div>
	</div>
</header>

<MobileNavigation bind:open={mobileMenuOpen} />
