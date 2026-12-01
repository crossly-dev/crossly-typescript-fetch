import { GetMarketVariantBookResponseDataBids, GetMarketVariantBookResponseDataBidsFromJSON, GetMarketVariantBookResponseDataBidsToJSON } from './GetMarketVariantBookResponseDataBids.ts';
export interface GetMarketVariantBookResponseData {
	condition: string;
	gradeKey?: string | null;
	bids: Array<GetMarketVariantBookResponseDataBids>;
	asks: Array<GetMarketVariantBookResponseDataBids>;
}
export function GetMarketVariantBookResponseDataFromJSON(json: any): GetMarketVariantBookResponseData {
	return GetMarketVariantBookResponseDataFromJSONTyped(json, false);
}
export function GetMarketVariantBookResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetMarketVariantBookResponseData {
	if (json == null) return json;
	return {
		'condition': json['condition'],
		'gradeKey': json['gradeKey'] ?? undefined,
		'bids': ((json['bids'] as Array<any>).map(GetMarketVariantBookResponseDataBidsFromJSON)),
		'asks': ((json['asks'] as Array<any>).map(GetMarketVariantBookResponseDataBidsFromJSON)),
	};
}
export function GetMarketVariantBookResponseDataToJSON(value?: GetMarketVariantBookResponseData | null): any {
	if (value == null) return value;
	return {
		'condition': value.condition,
		'gradeKey': value.gradeKey,
		'bids': ((value.bids as Array<any>).map(GetMarketVariantBookResponseDataBidsToJSON)),
		'asks': ((value.asks as Array<any>).map(GetMarketVariantBookResponseDataBidsToJSON)),
	};
}
