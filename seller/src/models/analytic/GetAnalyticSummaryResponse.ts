export interface GetAnalyticSummaryResponse {
	days: number;
	sales: number;
	revenue: number;
	fees: number;
	pendingDetailsCount: number;
	unitsSold: number;
	netSalesCents: number;
	feesCents: number;
	netProfitCents?: number | null;
}
export function GetAnalyticSummaryResponseFromJSON(json: any): GetAnalyticSummaryResponse {
	return GetAnalyticSummaryResponseFromJSONTyped(json, false);
}
export function GetAnalyticSummaryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticSummaryResponse {
	if (json == null) return json;
	return {
		'days': json['days'],
		'sales': json['sales'],
		'revenue': json['revenue'],
		'fees': json['fees'],
		'pendingDetailsCount': json['pendingDetailsCount'],
		'unitsSold': json['unitsSold'],
		'netSalesCents': json['netSalesCents'],
		'feesCents': json['feesCents'],
		'netProfitCents': json['netProfitCents'] ?? undefined,
	};
}
export function GetAnalyticSummaryResponseToJSON(value?: GetAnalyticSummaryResponse | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
		'sales': value.sales,
		'revenue': value.revenue,
		'fees': value.fees,
		'pendingDetailsCount': value.pendingDetailsCount,
		'unitsSold': value.unitsSold,
		'netSalesCents': value.netSalesCents,
		'feesCents': value.feesCents,
		'netProfitCents': value.netProfitCents,
	};
}
