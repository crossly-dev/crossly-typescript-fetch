import { GetCosmAuctionQuoteResponseData, GetCosmAuctionQuoteResponseDataFromJSON, GetCosmAuctionQuoteResponseDataToJSON } from './GetCosmAuctionQuoteResponseData.ts';
export interface GetCosmAuctionQuoteResponse {
	data: GetCosmAuctionQuoteResponseData;
}
export function GetCosmAuctionQuoteResponseFromJSON(json: any): GetCosmAuctionQuoteResponse {
	return GetCosmAuctionQuoteResponseFromJSONTyped(json, false);
}
export function GetCosmAuctionQuoteResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetCosmAuctionQuoteResponse {
	if (json == null) return json;
	return {
		'data': GetCosmAuctionQuoteResponseDataFromJSON(json['data']),
	};
}
export function GetCosmAuctionQuoteResponseToJSON(value?: GetCosmAuctionQuoteResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetCosmAuctionQuoteResponseDataToJSON(value.data),
	};
}
