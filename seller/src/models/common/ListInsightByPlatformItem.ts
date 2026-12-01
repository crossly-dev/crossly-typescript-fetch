export interface ListInsightByPlatformItem {
	platform: string;
	sales: number;
	grossCents: number;
	avgDaysToSale?: number | null;
	avgSaleCents?: number | null;
	netCents: number;
	netProfitCents?: number | null;
}
export function ListInsightByPlatformItemFromJSON(json: any): ListInsightByPlatformItem {
	return ListInsightByPlatformItemFromJSONTyped(json, false);
}
export function ListInsightByPlatformItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListInsightByPlatformItem {
	if (json == null) return json;
	return {
		'platform': json['platform'],
		'sales': json['sales'],
		'grossCents': json['gross_cents'],
		'avgDaysToSale': json['avg_days_to_sale'] ?? undefined,
		'avgSaleCents': json['avg_sale_cents'] ?? undefined,
		'netCents': json['net_cents'],
		'netProfitCents': json['net_profit_cents'] ?? undefined,
	};
}
export function ListInsightByPlatformItemToJSON(value?: ListInsightByPlatformItem | null): any {
	if (value == null) return value;
	return {
		'platform': value.platform,
		'sales': value.sales,
		'gross_cents': value.grossCents,
		'avg_days_to_sale': value.avgDaysToSale,
		'avg_sale_cents': value.avgSaleCents,
		'net_cents': value.netCents,
		'net_profit_cents': value.netProfitCents,
	};
}
