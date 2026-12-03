import { error } from '@sveltejs/kit';
import { getPropertyBySlug, getRelatedProperties } from '#lib/data/properties.ts';
import type { PageLoad } from './$types';

export const load: PageLoad = ({ params }) => {
	const property = getPropertyBySlug(params.slug);

	if (!property) {
		error(404, 'La propiedad que buscas no se encuentra disponible en este portafolio.');
	}

	const relatedProperties = getRelatedProperties(property.slug, 2);

	return {
		property,
		relatedProperties
	};
};
