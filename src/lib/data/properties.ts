import type { Property } from '#lib/types/property.ts';

/**
 * INVENTARIO INMOBILIARIO LOCAL (CONTENIDO DE DEMOSTRACIÓN)
 *
 * Las fichas con `isDemo: true` son únicamente ilustrativas para validar el diseño.
 * Sustitúyelas por el inventario real de Adolfo y coloca sus fotos en
 * `static/images/propiedades/<slug>/`.
 */
export const demoProperties: Property[] = [
	{
		id: 'demo-casa-bosque-sereno',
		slug: 'casa-bosque-sereno',
		title: 'Casa Bosque Sereno',
		subtitle: 'Concreto aparente, cedro y piedra natural entre robles maduros.',
		description:
			'Dos niveles de líneas horizontales abiertos al jardín arbolado. Doble altura en estancia, pisos de travertino y luz natural continua.',
		editorialNotes: 'Implantación diseñada para preservar el arbolado y asegurar privacidad.',
		location: {
			zone: 'Zona boscosa',
			display: 'Entorno boscoso · Muestra'
		},
		price: undefined,
		currency: 'MXN',
		priceOnRequest: true,
		propertyType: 'residencia',
		operationType: 'venta',
		area: 420,
		landArea: 680,
		areaUnit: 'm²',
		bedrooms: 4,
		bathrooms: 4.5,
		parkingSpaces: 3,
		levels: 2,
		yearBuilt: 2025,
		distribution: [
			'Planta baja: estancia a doble altura, comedor, cocina en piedra, terraza con fogatero y jardín.',
			'Planta alta: recámara principal con vista al bosque, tres recámaras con baño y estudio.'
		],
		amenities: [
			'Terraza cubierta con fogatero',
			'Jardín maduro con vegetación nativa',
			'Estancia a doble altura',
			'Cocina con barra de piedra',
			'Ventanales piso a techo',
			'Cuarto de servicio'
		],
		images: [
			{
				src: '/images/demo/prop-1-exterior.webp',
				alt: 'Fachada de residencia en concreto aparente, cedro y cristal rodeada de robles',
				width: 1200,
				height: 896,
				caption: 'Fachada integrada al arbolado.'
			},
			{
				src: '/images/demo/prop-1-interior.webp',
				alt: 'Estancia a doble altura con pisos de travertino y vistas al bosque',
				width: 1200,
				height: 896,
				caption: 'Estancia principal con apertura al jardín.'
			},
			{
				src: '/images/demo/prop-1-terrace.webp',
				alt: 'Terraza techada con madera, piedra caliza y fogatero hacia el jardín',
				width: 1200,
				height: 896,
				caption: 'Terraza cubierta y fogatero.'
			}
		],
		featured: true,
		status: 'disponible',
		isDemo: true
	},
	{
		id: 'demo-villa-piedra-y-cal',
		slug: 'villa-piedra-y-cal',
		title: 'Villa Piedra y Cal',
		subtitle: 'Un nivel en cal natural, piedra local y espejo de agua entre olivos.',
		description:
			'Pabellón sereno articulado alrededor de un patio central y espejo de agua. Muros artesanales a la cal, viguería de roble y continuidad interior-exterior.',
		editorialNotes: 'Pensada para habitar en una sola planta con materiales de bajo mantenimiento.',
		location: {
			zone: 'Valle residencial',
			display: 'Valle residencial · Muestra'
		},
		price: undefined,
		currency: 'MXN',
		priceOnRequest: true,
		propertyType: 'villa',
		operationType: 'venta',
		area: 340,
		landArea: 950,
		areaUnit: 'm²',
		bedrooms: 3,
		bathrooms: 3.5,
		parkingSpaces: 2,
		levels: 1,
		yearBuilt: 2024,
		distribution: [
			'Zona social: cocina con isla en travertino, comedor con vigas de roble y estancia al espejo de agua.',
			'Ala privada: suite principal al jardín y dos habitaciones de huéspedes.'
		],
		amenities: [
			'Arquitectura en un solo nivel',
			'Espejo de agua en piedra oscura',
			'Isla monolítica de travertino',
			'Paisajismo de bajo consumo hídrico',
			'Viguería de roble natural',
			'Barda perimetral de piedra'
		],
		images: [
			{
				src: '/images/demo/prop-2-exterior.webp',
				alt: 'Villa de un nivel en piedra y cal arena con espejo de agua y olivos',
				width: 1200,
				height: 896,
				caption: 'Volumen principal y espejo de agua.'
			},
			{
				src: '/images/demo/prop-2-kitchen.webp',
				alt: 'Cocina y comedor minimalista con isla de travertino y vigas de roble',
				width: 1200,
				height: 896,
				caption: 'Cocina y comedor en travertino y roble.'
			},
			{
				src: '/images/demo/prop-2-bedroom.webp',
				alt: 'Recámara principal en tonos arena con cama de roble y vista a vegetación',
				width: 1200,
				height: 896,
				caption: 'Suite principal orientada al jardín.'
			}
		],
		featured: true,
		status: 'disponible',
		isDemo: true
	},
	{
		id: 'demo-penthouse-parque-alto',
		slug: 'penthouse-parque-alto',
		title: 'Penthouse Parque Alto',
		subtitle: 'Vistas directas a la copa de los árboles, nogal y terraza ajardinada.',
		description:
			'Residencia en altura frente a un parque consolidado. Interiores en piedra caliza y nogal con terraza perimetral privada.',
		editorialNotes: 'Practicidad urbana con calma visual y privacidad en altura.',
		location: {
			zone: 'Corredor parque',
			display: 'Frente a parque · Muestra'
		},
		price: undefined,
		currency: 'MXN',
		priceOnRequest: true,
		propertyType: 'penthouse',
		operationType: 'venta',
		area: 265,
		areaUnit: 'm²',
		bedrooms: 3,
		bathrooms: 3.5,
		parkingSpaces: 2,
		levels: 1,
		distribution: [
			'Área social: estancia panorámica al parque, comedor, cocina equipada y terraza privada.',
			'Área privada: recámara principal en piedra natural y dos recámaras secundarias.'
		],
		amenities: [
			'Terraza privada ajardinada',
			'Vistas francas a arbolado',
			'Cancelería piso a techo en bronce',
			'Carpintería integral en nogal',
			'Elevador directo',
			'Seguridad 24 horas'
		],
		images: [
			{
				src: '/images/demo/prop-3-living.webp',
				alt: 'Estancia de penthouse con paneles de nogal y ventanales hacia copas de árboles',
				width: 1200,
				height: 896,
				caption: 'Estancia panorámica frente al parque.'
			},
			{
				src: '/images/demo/prop-3-terrace.webp',
				alt: 'Terraza elevada con jardineras de concreto, gramíneas salvia y travertino',
				width: 1200,
				height: 896,
				caption: 'Terraza privada con vegetación perenne.'
			}
		],
		featured: true,
		status: 'disponible',
		isDemo: true
	},
	{
		id: 'demo-reserva-del-roble',
		slug: 'reserva-del-roble',
		title: 'Reserva del Roble',
		subtitle: 'Predio arbolado de topografía suave listo para proyecto residencial.',
		description:
			'Terreno residencial con robles y pinos maduros, afloramientos de piedra natural y orientación solar favorable para una casa de autor.',
		editorialNotes: 'Baja densidad habitacional y entorno boscoso conservado.',
		location: {
			zone: 'Reserva natural',
			display: 'Reserva arbolada · Muestra'
		},
		price: undefined,
		currency: 'MXN',
		priceOnRequest: true,
		propertyType: 'terreno',
		operationType: 'venta',
		area: 1450,
		landArea: 1450,
		areaUnit: 'm²',
		amenities: [
			'Arbolado maduro conservado',
			'Topografía suave de desplante',
			'Orientación solar favorable',
			'Acceso controlado',
			'Baja densidad habitacional'
		],
		images: [
			{
				src: '/images/demo/prop-4-main.webp',
				alt: 'Terreno residencial arbolado con robles, pinos y luz matutina',
				width: 1200,
				height: 896,
				caption: 'Arbolado maduro y topografía natural.'
			}
		],
		featured: true,
		status: 'disponible',
		isDemo: true
	}
];

/**
 * Fuente activa del portafolio.
 * Cuando exista inventario real, reemplaza `demoProperties` por el arreglo real.
 */
export const properties: Property[] = demoProperties;

export function getAllProperties(): Property[] {
	return properties;
}

export function getFeaturedProperties(): Property[] {
	return properties.filter((property) => property.featured);
}

export function getPropertyBySlug(slug: string): Property | undefined {
	return properties.find((property) => property.slug === slug);
}

export function getRelatedProperties(currentSlug: string, limit = 2): Property[] {
	return properties.filter((property) => property.slug !== currentSlug).slice(0, limit);
}
