/** The renter can buy the deposit down: pay `feeCents` (per day when perDay) and the deposit drops to `depositAfterCents`. */
export interface GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiver {
	enabled: boolean;
	feeCents: number;
	perDay: boolean;
	depositAfterCents: number;
}
export function GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiverFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiver {
	return GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiverFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiverFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiver {
	if (json == null) return json;
	return {
		'enabled': json['enabled'],
		'feeCents': json['feeCents'],
		'perDay': json['perDay'],
		'depositAfterCents': json['depositAfterCents'],
	};
}
export function GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiverToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsDamageWaiver | null): any {
	if (value == null) return value;
	return {
		'enabled': value.enabled,
		'feeCents': value.feeCents,
		'perDay': value.perDay,
		'depositAfterCents': value.depositAfterCents,
	};
}
