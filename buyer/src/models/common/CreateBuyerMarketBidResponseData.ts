export interface CreateBuyerMarketBidResponseData {
	bid: { [key: string]: any; };
	match?: { [key: string]: any; } | null;
}
export function CreateBuyerMarketBidResponseDataFromJSON(json: any): CreateBuyerMarketBidResponseData {
	return CreateBuyerMarketBidResponseDataFromJSONTyped(json, false);
}
export function CreateBuyerMarketBidResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerMarketBidResponseData {
	if (json == null) return json;
	return {
		'bid': json['bid'],
		'match': json['match'] ?? undefined,
	};
}
export function CreateBuyerMarketBidResponseDataToJSON(value?: CreateBuyerMarketBidResponseData | null): any {
	if (value == null) return value;
	return {
		'bid': value.bid,
		'match': value.match,
	};
}
