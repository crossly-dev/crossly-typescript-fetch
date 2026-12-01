export interface GetMarketVariantBookResponseDataBids {
	priceCents: number;
	count: number;
}
export function GetMarketVariantBookResponseDataBidsFromJSON(json: any): GetMarketVariantBookResponseDataBids {
	return GetMarketVariantBookResponseDataBidsFromJSONTyped(json, false);
}
export function GetMarketVariantBookResponseDataBidsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketVariantBookResponseDataBids {
	if (json == null) return json;
	return {
		'priceCents': json['priceCents'],
		'count': json['count'],
	};
}
export function GetMarketVariantBookResponseDataBidsToJSON(value?: GetMarketVariantBookResponseDataBids | null): any {
	if (value == null) return value;
	return {
		'priceCents': value.priceCents,
		'count': value.count,
	};
}
