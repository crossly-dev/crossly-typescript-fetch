export interface GetBuyerCatalogListingRentalResponseDataOptionsSeasonal {
	/** Inclusive YYYY-MM-DD. */
	start: string;
	end: string;
	label?: string | null;
	adjustBps: number;
}
export function GetBuyerCatalogListingRentalResponseDataOptionsSeasonalFromJSON(json: any): GetBuyerCatalogListingRentalResponseDataOptionsSeasonal {
	return GetBuyerCatalogListingRentalResponseDataOptionsSeasonalFromJSONTyped(json, false);
}
export function GetBuyerCatalogListingRentalResponseDataOptionsSeasonalFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerCatalogListingRentalResponseDataOptionsSeasonal {
	if (json == null) return json;
	return {
		'start': json['start'],
		'end': json['end'],
		'label': json['label'] ?? undefined,
		'adjustBps': json['adjustBps'],
	};
}
export function GetBuyerCatalogListingRentalResponseDataOptionsSeasonalToJSON(value?: GetBuyerCatalogListingRentalResponseDataOptionsSeasonal | null): any {
	if (value == null) return value;
	return {
		'start': value.start,
		'end': value.end,
		'label': value.label,
		'adjustBps': value.adjustBps,
	};
}
