export interface CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiers {
	/** At least this many days before the start… */
	daysBefore: number;
	/** …the renter gets this share of the rent back (basis points, 10000 = all of it). */
	refundBps: number;
}
export function CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiersFromJSON(json: any): CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiers {
	return CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiersFromJSONTyped(json, false);
}
export function CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiersFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiers {
	if (json == null) return json;
	return {
		'daysBefore': json['daysBefore'],
		'refundBps': json['refundBps'],
	};
}
export function CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiersToJSON(value?: CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiers | null): any {
	if (value == null) return value;
	return {
		'daysBefore': value.daysBefore,
		'refundBps': value.refundBps,
	};
}
