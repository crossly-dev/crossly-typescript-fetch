import { CreateBuyerAuctionRetractResponseData, CreateBuyerAuctionRetractResponseDataFromJSON, CreateBuyerAuctionRetractResponseDataToJSON } from './CreateBuyerAuctionRetractResponseData.ts';
export interface CreateBuyerAuctionRetractResponse {
	data: CreateBuyerAuctionRetractResponseData;
}
export function CreateBuyerAuctionRetractResponseFromJSON(json: any): CreateBuyerAuctionRetractResponse {
	return CreateBuyerAuctionRetractResponseFromJSONTyped(json, false);
}
export function CreateBuyerAuctionRetractResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerAuctionRetractResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerAuctionRetractResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerAuctionRetractResponseToJSON(value?: CreateBuyerAuctionRetractResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerAuctionRetractResponseDataToJSON(value.data),
	};
}
