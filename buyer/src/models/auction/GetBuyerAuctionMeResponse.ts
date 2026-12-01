import { GetBuyerAuctionMeResponseData, GetBuyerAuctionMeResponseDataFromJSON, GetBuyerAuctionMeResponseDataToJSON } from './GetBuyerAuctionMeResponseData.ts';
export interface GetBuyerAuctionMeResponse {
	data: GetBuyerAuctionMeResponseData;
}
export function GetBuyerAuctionMeResponseFromJSON(json: any): GetBuyerAuctionMeResponse {
	return GetBuyerAuctionMeResponseFromJSONTyped(json, false);
}
export function GetBuyerAuctionMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerAuctionMeResponse {
	if (json == null) return json;
	return {
		'data': GetBuyerAuctionMeResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerAuctionMeResponseToJSON(value?: GetBuyerAuctionMeResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerAuctionMeResponseDataToJSON(value.data),
	};
}
