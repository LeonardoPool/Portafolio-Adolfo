<script lang="ts">
	import AboutSection from '#lib/components/home/AboutSection.svelte';
	import FeaturedProperties from '#lib/components/home/FeaturedProperties.svelte';
	import Hero from '#lib/components/home/Hero.svelte';
	import SeoHead from '#lib/components/layout/SeoHead.svelte';
	import ContactCTA from '#lib/components/properties/ContactCTA.svelte';
	import { getFeaturedProperties } from '#lib/data/properties.ts';

	const featuredProperties = getFeaturedProperties();
</script>

<SeoHead path="/" />

<Hero properties={featuredProperties} />
<FeaturedProperties properties={featuredProperties} />
<AboutSection />
<ContactCTA />
