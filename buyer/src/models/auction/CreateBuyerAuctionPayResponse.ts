import { CreateBuyerAuctionPayResponseData, CreateBuyerAuctionPayResponseDataFromJSON, CreateBuyerAuctionPayResponseDataToJSON } from './CreateBuyerAuctionPayResponseData.ts';
export interface CreateBuyerAuctionPayResponse {
	data: CreateBuyerAuctionPayResponseData;
}
export function CreateBuyerAuctionPayResponseFromJSON(json: any): CreateBuyerAuctionPayResponse {
	return CreateBuyerAuctionPayResponseFromJSONTyped(json, false);
}
export function CreateBuyerAuctionPayResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAuctionPayResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerAuctionPayResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerAuctionPayResponseToJSON(value?: CreateBuyerAuctionPayResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerAuctionPayResponseDataToJSON(value.data),
	};
}
