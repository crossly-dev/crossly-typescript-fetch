export interface GetAnalyticOverviewResponseDataByStore {
	storeId: string;
	name: string;
	orders: number;
	netSalesCents: number;
	netProfitCents: number;
}
export function GetAnalyticOverviewResponseDataByStoreFromJSON(json: any): GetAnalyticOverviewResponseDataByStore {
	return GetAnalyticOverviewResponseDataByStoreFromJSONTyped(json, false);
}
export function GetAnalyticOverviewResponseDataByStoreFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticOverviewResponseDataByStore {
	if (json == null) return json;
	return {
		'storeId': json['storeId'],
		'name': json['name'],
		'orders': json['orders'],
		'netSalesCents': json['netSalesCents'],
		'netProfitCents': json['netProfitCents'],
	};
}
export function GetAnalyticOverviewResponseDataByStoreToJSON(value?: GetAnalyticOverviewResponseDataByStore | null): any {
	if (value == null) return value;
	return {
		'storeId': value.storeId,
		'name': value.name,
		'orders': value.orders,
		'netSalesCents': value.netSalesCents,
		'netProfitCents': value.netProfitCents,
	};
}
