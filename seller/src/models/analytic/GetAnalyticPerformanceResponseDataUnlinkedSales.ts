export interface GetAnalyticPerformanceResponseDataUnlinkedSales {
	count: number;
	netSalesCents: number;
}
export function GetAnalyticPerformanceResponseDataUnlinkedSalesFromJSON(json: any): GetAnalyticPerformanceResponseDataUnlinkedSales {
	return GetAnalyticPerformanceResponseDataUnlinkedSalesFromJSONTyped(json, false);
}
export function GetAnalyticPerformanceResponseDataUnlinkedSalesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticPerformanceResponseDataUnlinkedSales {
	if (json == null) return json;
	return {
		'count': json['count'],
		'netSalesCents': json['netSalesCents'],
	};
}
export function GetAnalyticPerformanceResponseDataUnlinkedSalesToJSON(value?: GetAnalyticPerformanceResponseDataUnlinkedSales | null): any {
	if (value == null) return value;
	return {
		'count': value.count,
		'netSalesCents': value.netSalesCents,
	};
}
