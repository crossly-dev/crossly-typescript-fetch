/** A booking that starts within `withinDays` of today gets `bps` off. */
export interface GetBuyerCatalogListingRentalResponseDataOptionsLastMinute {
	withinDays: number;
	bps: number;
}
export function GetBuyerCatalogListingRentalResponseDataOptionsLastMinuteFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsLastMinute {
	return GetBuyerCatalogListingRentalResponseDataOptionsLastMinuteFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingRentalResponseDataOptionsLastMinuteFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsLastMinute {
	if (json == null) return json;
	return {
		'withinDays': json['withinDays'],
		'bps': json['bps'],
	};
}
export function GetBuyerCatalogListingRentalResponseDataOptionsLastMinuteToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsLastMinute | null): any {
	if (value == null) return value;
	return {
		'withinDays': value.withinDays,
		'bps': value.bps,
	};
}
