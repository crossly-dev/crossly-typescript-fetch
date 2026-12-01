export interface GetBuyerCatalogListingShippingResponseServices {
	id: string;
	name: string;
	cents: number;
	scope: string;
	costType: string;
	minDays?: number | null;
	maxDays?: number | null;
	/** Buyer pays: calculated: the carrier and service token the label is bought with, and the handling fee inside `cents`. */
	carrier?: string | null;
	carrierService?: string | null;
	handlingFeeCents?: number | null;
}
export function GetBuyerCatalogListingShippingResponseServicesFromJSON(json: any): GetBuyerCatalogListingShippingResponseServices {
	return GetBuyerCatalogListingShippingResponseServicesFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingShippingResponseServicesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingShippingResponseServices {
	if (json == null) return json;
	return {
		'id': json['id'],
		'name': json['name'],
		'cents': json['cents'],
		'scope': json['scope'],
		'costType': json['costType'],
		'minDays': json['minDays'] ?? undefined,
		'maxDays': json['maxDays'] ?? undefined,
		'carrier': json['carrier'] ?? undefined,
		'carrierService': json['carrierService'] ?? undefined,
		'handlingFeeCents': json['handlingFeeCents'] ?? undefined,
	};
}
export function GetBuyerCatalogListingShippingResponseServicesToJSON(value?: GetBuyerCatalogListingShippingResponseServices | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'name': value.name,
		'cents': value.cents,
		'scope': value.scope,
		'costType': value.costType,
		'minDays': value.minDays,
		'maxDays': value.maxDays,
		'carrier': value.carrier,
		'carrierService': value.carrierService,
		'handlingFeeCents': value.handlingFeeCents,
	};
}
