import { CreateBuyerMarketBidResponseData, CreateBuyerMarketBidResponseDataFromJSON, CreateBuyerMarketBidResponseDataToJSON } from './CreateBuyerMarketBidResponseData.ts';
export interface CreateBuyerMarketBidResponse {
	data: CreateBuyerMarketBidResponseData;
}
export function CreateBuyerMarketBidResponseFromJSON(json: any): CreateBuyerMarketBidResponse {
	return CreateBuyerMarketBidResponseFromJSONTyped(json, false);
}
export function CreateBuyerMarketBidResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerMarketBidResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerMarketBidResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerMarketBidResponseToJSON(value?: CreateBuyerMarketBidResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerMarketBidResponseDataToJSON(value.data),
	};
}
