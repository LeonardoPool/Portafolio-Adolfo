import type { SiteConfig } from '#lib/types/property.ts';

/**
 * Configuración centralizada del portafolio inmobiliario de Adolfo.
 *
 * IMPORTANTE:
 * - Ningún número telefónico, correo ni perfil social ha sido inventado.
 * - Al completar `whatsapp.number`, `phone`, `email`, `operatingLocation` y `socials`
 *   se activan automáticamente en todo el sitio.
 */
export const siteConfig: SiteConfig = {
	brandName: 'Adolfo',
	brandShort: 'Adolfo',
	brandMonogram: 'A',
	advisorName: 'Adolfo',
	advisorRole: 'Curaduría inmobiliaria',
	tagline: 'Arquitectura serena. Selección precisa.',
	description:
		'Portafolio inmobiliario curado por Adolfo. Residencias, villas y terrenos definidos por su arquitectura y entorno.',
	siteUrl: 'https://adolfo-inmobiliaria.example',
	operatingLocation: undefined,
	phone: undefined,
	whatsapp: {
		// Ejemplo de formato real al configurar: '5215512345678'
		number: null,
		defaultMessage: 'Hola Adolfo, me gustaría recibir información sobre tu portafolio inmobiliario.'
	},
	email: undefined,
	socials: [],
	logo: {
		src: undefined,
		alt: 'Adolfo — Portafolio Inmobiliario'
	},
	seo: {
		defaultTitle: 'Adolfo — Portafolio Inmobiliario',
		titleTemplate: '%s · Adolfo',
		defaultDescription:
			'Selección curada de residencias contemporáneas, villas y terrenos en diálogo con la naturaleza.',
		locale: 'es_MX',
		ogImage: '/images/demo/hero-residence.webp'
	}
};

export const navigationLinks = [
	{ href: '/', label: 'Inicio' },
	{ href: '/propiedades', label: 'Propiedades' },
	{ href: '/contacto', label: 'Contacto' }
] as const;
