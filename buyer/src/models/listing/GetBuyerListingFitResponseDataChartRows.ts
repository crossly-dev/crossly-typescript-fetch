export interface GetBuyerListingFitResponseDataChartRows {
	key: string;
	label: string;
	inches: number;
}
export function GetBuyerListingFitResponseDataChartRowsFromJSON(json: any): GetBuyerListingFitResponseDataChartRows {
	return GetBuyerListingFitResponseDataChartRowsFromJSONTyped(json, false);
}
export function GetBuyerListingFitResponseDataChartRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerListingFitResponseDataChartRows {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
		'inches': json['inches'],
	};
}
export function GetBuyerListingFitResponseDataChartRowsToJSON(value?: GetBuyerListingFitResponseDataChartRows | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
		'inches': value.inches,
	};
}
