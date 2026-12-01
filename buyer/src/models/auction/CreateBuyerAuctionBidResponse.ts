import { CreateBuyerAuctionBidResponseData, CreateBuyerAuctionBidResponseDataFromJSON, CreateBuyerAuctionBidResponseDataToJSON } from './CreateBuyerAuctionBidResponseData.ts';
export interface CreateBuyerAuctionBidResponse {
	data: CreateBuyerAuctionBidResponseData;
}
export function CreateBuyerAuctionBidResponseFromJSON(json: any): CreateBuyerAuctionBidResponse {
	return CreateBuyerAuctionBidResponseFromJSONTyped(json, false);
}
export function CreateBuyerAuctionBidResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAuctionBidResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerAuctionBidResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerAuctionBidResponseToJSON(value?: CreateBuyerAuctionBidResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerAuctionBidResponseDataToJSON(value.data),
	};
}
