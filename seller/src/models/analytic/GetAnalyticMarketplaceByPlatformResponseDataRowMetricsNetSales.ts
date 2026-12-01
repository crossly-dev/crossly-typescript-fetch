export interface GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales {
	value?: number | null;
	n?: number | null;
	delta: { [key: string]: any; };
}
export function GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSON(json: any): GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales {
	return GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSONTyped(json, false);
}
export function GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales {
	if (json == null) return json;
	return {
		'value': json['value'] ?? undefined,
		'n': json['n'] ?? undefined,
		'delta': json['delta'],
	};
}
export function GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSalesToJSON(value?: GetAnalyticMarketplaceByPlatformResponseDataRowMetricsNetSales | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'n': value.n,
		'delta': value.delta,
	};
}
