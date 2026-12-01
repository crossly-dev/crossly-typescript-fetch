export interface GetAnalyticPerformanceResponseDataTotals {
	listings: number;
	sold: number;
	unitsSold: number;
	netSalesCents: number;
	netProfitCents?: number | null;
}
export function GetAnalyticPerformanceResponseDataTotalsFromJSON(json: any): GetAnalyticPerformanceResponseDataTotals {
	return GetAnalyticPerformanceResponseDataTotalsFromJSONTyped(json, false);
}
export function GetAnalyticPerformanceResponseDataTotalsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticPerformanceResponseDataTotals {
	if (json == null) return json;
	return {
		'listings': json['listings'],
		'sold': json['sold'],
		'unitsSold': json['unitsSold'],
		'netSalesCents': json['netSalesCents'],
		'netProfitCents': json['netProfitCents'] ?? undefined,
	};
}
export function GetAnalyticPerformanceResponseDataTotalsToJSON(value?: GetAnalyticPerformanceResponseDataTotals | null): any {
	if (value == null) return value;
	return {
		'listings': value.listings,
		'sold': value.sold,
		'unitsSold': value.unitsSold,
		'netSalesCents': value.netSalesCents,
		'netProfitCents': value.netProfitCents,
	};
}
