export interface GetAnalyticSegmentByKeyResponseDataPriceBands {
	band: string;
	unitsSold: number;
	sellThroughRate?: number | null;
	n: number;
}
export function GetAnalyticSegmentByKeyResponseDataPriceBandsFromJSON(json: any): GetAnalyticSegmentByKeyResponseDataPriceBands {
	return GetAnalyticSegmentByKeyResponseDataPriceBandsFromJSONTyped(json, false);
}
export function GetAnalyticSegmentByKeyResponseDataPriceBandsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticSegmentByKeyResponseDataPriceBands {
	if (json == null) return json;
	return {
		'band': json['band'],
		'unitsSold': json['unitsSold'],
		'sellThroughRate': json['sellThroughRate'] ?? undefined,
		'n': json['n'],
	};
}
export function GetAnalyticSegmentByKeyResponseDataPriceBandsToJSON(value?: GetAnalyticSegmentByKeyResponseDataPriceBands | null): any {
	if (value == null) return value;
	return {
		'band': value.band,
		'unitsSold': value.unitsSold,
		'sellThroughRate': value.sellThroughRate,
		'n': value.n,
	};
}
