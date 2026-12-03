<script lang="ts">
	import { page } from '$app/state';
	import { ArrowUpRight, MessageCircle, X } from '@lucide/svelte';
	import { navigationLinks, siteConfig } from '#lib/data/site-config.ts';
	import { buildWhatsAppUrl } from '#lib/utils/format.ts';

	interface Props {
		open: boolean;
	}

	let { open = $bindable(false) }: Props = $props();
	let whatsAppUrl = $derived(buildWhatsAppUrl());

	function close() {
		open = false;
	}

	function isActive(href: string): boolean {
		const pathname = page.url.pathname;
		if (href === '/') return pathname === '/';
		return pathname === href || pathname.startsWith(`${href}/`);
	}

	$effect(() => {
		const _currentPath = page.url.pathname;
		open = false;
	});

	$effect(() => {
		if (!open) return;

		const previousOverflow = document.body.style.overflow;
		document.body.style.overflow = 'hidden';

		const handleKeydown = (event: KeyboardEvent) => {
			if (event.key === 'Escape') {
				open = false;
			}
		};

		window.addEventListener('keydown', handleKeydown);

		return () => {
			document.body.style.overflow = previousOverflow;
			window.removeEventListener('keydown', handleKeydown);
		};
	});
</script>

{#if open}
	<div
		id="mobile-navigation"
		role="dialog"
		aria-modal="true"
		aria-label="Menú de navegación"
		class="fixed inset-0 z-50 flex flex-col justify-between bg-forest px-5 py-4 text-ivory md:hidden"
	>
		<div class="flex h-12 items-center justify-between">
			<span class="font-display text-sm font-medium tracking-[0.26em] text-ivory uppercase">
				{siteConfig.brandShort}
			</span>
			<button
				type="button"
				onclick={close}
				aria-label="Cerrar menú"
				class="inline-flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 text-ivory transition-colors hover:bg-ivory hover:text-forest"
			>
				<X class="h-4 w-4" strokeWidth={1.6} />
			</button>
		</div>

		<nav aria-label="Navegación móvil" class="flex flex-col items-center gap-2 py-8 text-center">
			<p class="eyebrow-light mb-4">Explorar</p>
			{#each navigationLinks as link (link.href)}
				{@const active = isActive(link.href)}
				<a
					href={link.href}
					onclick={close}
					aria-current={active ? 'page' : undefined}
					class="inline-flex min-h-14 items-center px-6 font-display text-3xl font-light tracking-tight transition-opacity {active
						? 'text-ivory underline decoration-sand/60 decoration-1 underline-offset-8'
						: 'text-ivory/75 hover:text-ivory'}"
				>
					{link.label}
				</a>
			{/each}
		</nav>

		<div class="border-t border-ivory/15 pt-5 pb-3">
			{#if whatsAppUrl}
				<a
					href={whatsAppUrl}
					target="_blank"
					rel="noopener noreferrer"
					class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ivory px-6 text-xs font-medium tracking-[0.12em] text-forest uppercase transition-colors hover:bg-ivory-light"
				>
					<MessageCircle class="h-4 w-4" strokeWidth={1.6} />
					<span>WhatsApp</span>
				</a>
			{:else}
				<a
					href="/contacto"
					onclick={close}
					class="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ivory px-6 text-xs font-medium tracking-[0.12em] text-forest uppercase transition-colors hover:bg-ivory-light"
				>
					<span>Contactar a Adolfo</span>
					<ArrowUpRight class="h-4 w-4" strokeWidth={1.6} />
				</a>
			{/if}
		</div>
	</div>
{/if}
