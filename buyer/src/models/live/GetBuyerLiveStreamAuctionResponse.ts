import { exists } from '../../runtime.ts';
import { GetBuyerLiveStreamAuctionResponseData, GetBuyerLiveStreamAuctionResponseDataFromJSON, GetBuyerLiveStreamAuctionResponseDataToJSON } from './GetBuyerLiveStreamAuctionResponseData.ts';
export interface GetBuyerLiveStreamAuctionResponse {
	data?: GetBuyerLiveStreamAuctionResponseData | null;
}
export function GetBuyerLiveStreamAuctionResponseFromJSON(json: any): GetBuyerLiveStreamAuctionResponse {
	return GetBuyerLiveStreamAuctionResponseFromJSONTyped(json, false);
}
export function GetBuyerLiveStreamAuctionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerLiveStreamAuctionResponse {
	if (json == null) return json;
	return {
		'data': !exists(json, 'data') ? undefined : GetBuyerLiveStreamAuctionResponseDataFromJSON(json['data']),
	};
}
export function GetBuyerLiveStreamAuctionResponseToJSON(value?: GetBuyerLiveStreamAuctionResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetBuyerLiveStreamAuctionResponseDataToJSON(value.data),
	};
}
