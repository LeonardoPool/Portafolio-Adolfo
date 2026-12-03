export type PropertyType =
	| 'casa'
	| 'departamento'
	| 'penthouse'
	| 'villa'
	| 'terreno'
	| 'residencia';

export type OperationType = 'venta' | 'renta' | 'preventa' | 'privada';

export type PropertyStatus = 'disponible' | 'reservada' | 'vendida' | 'proximamente';

export type CurrencyCode = 'MXN' | 'USD' | 'EUR';

export interface PropertyImage {
	src: string;
	alt: string;
	width: number;
	height: number;
	caption?: string;
}

export interface PropertyLocation {
	zone: string;
	city?: string;
	region?: string;
	/** Short display label, e.g. "Zona Boscosa · Valle" */
	display: string;
}

export interface Property {
	id: string;
	slug: string;
	title: string;
	subtitle?: string;
	description: string;
	editorialNotes?: string;
	location?: PropertyLocation;
	price?: number;
	currency?: CurrencyCode;
	priceOnRequest?: boolean;
	propertyType?: PropertyType;
	operationType?: OperationType;
	/** Primary built or lot surface area in square meters */
	area?: number;
	/** Optional land/lot surface area in square meters */
	landArea?: number;
	areaUnit?: 'm²' | 'ha';
	bedrooms?: number;
	bathrooms?: number;
	parkingSpaces?: number;
	levels?: number;
	yearBuilt?: number;
	amenities?: string[];
	distribution?: string[];
	images: PropertyImage[];
	featured?: boolean;
	status?: PropertyStatus;
	/**
	 * Marks demonstration records clearly so sample items are never mistaken
	 * for live inventory and can be swapped out cleanly in src/lib/data/properties.ts.
	 */
	isDemo?: boolean;
}

export interface SocialLink {
	platform: 'instagram' | 'linkedin' | 'facebook' | 'youtube' | 'web';
	label: string;
	url: string;
}

export interface SiteConfig {
	/** Provisional commercial name until confirmed by Adolfo */
	brandName: string;
	brandShort: string;
	brandMonogram: string;
	advisorName: string;
	advisorRole: string;
	tagline: string;
	description: string;
	/** Base production URL used for canonical links, Open Graph, and sitemap */
	siteUrl: string;
	operatingLocation?: string;
	/** Set to Adolfo's real phone number when provided (e.g. "+52 55 0000 0000") */
	phone?: string;
	whatsapp: {
		/**
		 * International format digits only, without "+" or spaces (e.g. "5215512345678").
		 * Left null intentionally until Adolfo confirms his real number.
		 */
		number: string | null;
		defaultMessage: string;
	};
	/** Set to Adolfo's real email address when provided */
	email?: string;
	/** Set to Adolfo's real social profiles when provided */
	socials: SocialLink[];
	logo?: {
		src?: string;
		alt: string;
	};
	seo: {
		defaultTitle: string;
		titleTemplate: string;
		defaultDescription: string;
		locale: string;
		ogImage: string;
	};
}
