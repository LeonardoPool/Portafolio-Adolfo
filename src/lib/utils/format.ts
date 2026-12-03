import { siteConfig } from '#lib/data/site-config.ts';
import type {
	CurrencyCode,
	OperationType,
	Property,
	PropertyStatus,
	PropertyType
} from '#lib/types/property.ts';

const propertyTypeLabels: Record<PropertyType, string> = {
	casa: 'Casa',
	departamento: 'Departamento',
	penthouse: 'Penthouse',
	villa: 'Villa',
	terreno: 'Terreno',
	residencia: 'Residencia'
};

const operationTypeLabels: Record<OperationType, string> = {
	venta: 'Venta',
	renta: 'Renta',
	preventa: 'Preventa',
	privada: 'Cartera privada'
};

const statusLabels: Record<PropertyStatus, string> = {
	disponible: 'Disponible',
	reservada: 'Reservada',
	vendida: 'Vendida',
	proximamente: 'Próximamente'
};

export function formatPropertyType(type?: PropertyType): string {
	return type ? propertyTypeLabels[type] : 'Propiedad';
}

export function formatOperationType(operation?: OperationType): string {
	return operation ? operationTypeLabels[operation] : '';
}

export function formatPropertyStatus(status?: PropertyStatus): string {
	return status ? statusLabels[status] : '';
}

export function formatPrice(
	price?: number,
	currency: CurrencyCode = 'MXN',
	priceOnRequest = false
): string {
	if (priceOnRequest || typeof price !== 'number') {
		return 'Precio bajo consulta';
	}

	const formatted = new Intl.NumberFormat('es-MX', {
		style: 'currency',
		currency,
		maximumFractionDigits: 0
	}).format(price);

	return `${formatted} ${currency}`;
}

export function formatArea(area?: number, unit: 'm²' | 'ha' = 'm²'): string | null {
	if (typeof area !== 'number') return null;
	const formatted = new Intl.NumberFormat('es-MX', {
		maximumFractionDigits: unit === 'ha' ? 2 : 0
	}).format(area);
	return `${formatted} ${unit}`;
}

export function buildPropertyInquiryMessage(property?: Pick<Property, 'title' | 'location'>): string {
	if (!property) {
		return siteConfig.whatsapp.defaultMessage;
	}

	const locationSuffix = property.location?.display ? ` (${property.location.display})` : '';
	return `Hola Adolfo, me interesa recibir más información sobre "${property.title}"${locationSuffix}.`;
}

/**
 * Generates a direct WhatsApp URL only when a real number is configured in site-config.ts.
 * Returns null if no real number has been provided yet so fake numbers are never exposed.
 */
export function buildWhatsAppUrl(property?: Pick<Property, 'title' | 'location'>): string | null {
	const rawNumber = siteConfig.whatsapp.number?.replace(/\D/g, '');
	if (!rawNumber) {
		return null;
	}

	const message = buildPropertyInquiryMessage(property);
	return `https://wa.me/${rawNumber}?text=${encodeURIComponent(message)}`;
}

export function hasConfiguredWhatsApp(): boolean {
	return Boolean(siteConfig.whatsapp.number?.replace(/\D/g, ''));
}
