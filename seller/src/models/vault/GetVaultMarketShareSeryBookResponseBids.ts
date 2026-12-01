export interface GetVaultMarketShareSeryBookResponseBids {
	priceCents: number;
	shares: number;
	orders: number;
}
export function GetVaultMarketShareSeryBookResponseBidsFromJSON(json: any): GetVaultMarketShareSeryBookResponseBids {
	return GetVaultMarketShareSeryBookResponseBidsFromJSONTyped(json, false);
}
export function GetVaultMarketShareSeryBookResponseBidsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketShareSeryBookResponseBids {
	if (json == null) return json;
	return {
		'priceCents': json['priceCents'],
		'shares': json['shares'],
		'orders': json['orders'],
	};
}
export function GetVaultMarketShareSeryBookResponseBidsToJSON(value?: GetVaultMarketShareSeryBookResponseBids | null): any {
	if (value == null) return value;
	return {
		'priceCents': value.priceCents,
		'shares': value.shares,
		'orders': value.orders,
	};
}
