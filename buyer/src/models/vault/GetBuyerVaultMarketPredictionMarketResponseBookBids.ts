export interface GetBuyerVaultMarketPredictionMarketResponseBookBids {
	priceCents: number;
	contracts: number;
	orders: number;
}
export function GetBuyerVaultMarketPredictionMarketResponseBookBidsFromJSON(json: any): GetBuyerVaultMarketPredictionMarketResponseBookBids {
	return GetBuyerVaultMarketPredictionMarketResponseBookBidsFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketPredictionMarketResponseBookBidsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionMarketResponseBookBids {
	if (json == null) return json;
	return {
		'priceCents': json['priceCents'],
		'contracts': json['contracts'],
		'orders': json['orders'],
	};
}
export function GetBuyerVaultMarketPredictionMarketResponseBookBidsToJSON(value?: GetBuyerVaultMarketPredictionMarketResponseBookBids | null): any {
	if (value == null) return value;
	return {
		'priceCents': value.priceCents,
		'contracts': value.contracts,
		'orders': value.orders,
	};
}
