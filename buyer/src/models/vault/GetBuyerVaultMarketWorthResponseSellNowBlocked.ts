export interface GetBuyerVaultMarketWorthResponseSellNowBlocked {
	bookKey: string;
	reason: string;
}
export function GetBuyerVaultMarketWorthResponseSellNowBlockedFromJSON(json: any): GetBuyerVaultMarketWorthResponseSellNowBlocked {
	return GetBuyerVaultMarketWorthResponseSellNowBlockedFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketWorthResponseSellNowBlockedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketWorthResponseSellNowBlocked {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'reason': json['reason'],
	};
}
export function GetBuyerVaultMarketWorthResponseSellNowBlockedToJSON(value?: GetBuyerVaultMarketWorthResponseSellNowBlocked | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'reason': value.reason,
	};
}
