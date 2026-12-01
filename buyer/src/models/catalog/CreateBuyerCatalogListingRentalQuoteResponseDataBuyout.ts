export interface CreateBuyerCatalogListingRentalQuoteResponseDataBuyout {
	enabled: boolean;
	priceCents?: number | null;
	creditBps: number;
}
export function CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutFromJSON(json: any): CreateBuyerCatalogListingRentalQuoteResponseDataBuyout {
	return CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutFromJSONTyped(json, false);
}
export function CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalQuoteResponseDataBuyout {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'priceCents': json['priceCents'] ?? undefined,
		'creditBps': json['creditBps'],
	};
}
export function CreateBuyerCatalogListingRentalQuoteResponseDataBuyoutToJSON(value?: CreateBuyerCatalogListingRentalQuoteResponseDataBuyout | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'priceCents': value.priceCents,
		'creditBps': value.creditBps,
	};
}
