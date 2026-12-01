export interface GetVaultMarketOptionAnalyticResponseSurfaceRows {
	day: string;
	years: number;
	atmIv?: number | null;
	ivs: Array<number>;
}
export function GetVaultMarketOptionAnalyticResponseSurfaceRowsFromJSON(json: any): GetVaultMarketOptionAnalyticResponseSurfaceRows {
	return GetVaultMarketOptionAnalyticResponseSurfaceRowsFromJSONTyped(json, false);
}
export function GetVaultMarketOptionAnalyticResponseSurfaceRowsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseSurfaceRows {
	if (json == null) return json;
	return {
		'day': json['day'],
		'years': json['years'],
		'atmIv': json['atmIv'] ?? undefined,
		'ivs': json['ivs'],
	};
}
export function GetVaultMarketOptionAnalyticResponseSurfaceRowsToJSON(value?: GetVaultMarketOptionAnalyticResponseSurfaceRows | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'years': value.years,
		'atmIv': value.atmIv,
		'ivs': value.ivs,
	};
}
