import { CreateCosmAuctionResponseData, CreateCosmAuctionResponseDataFromJSON, CreateCosmAuctionResponseDataToJSON } from './CreateCosmAuctionResponseData.ts';
export interface CreateCosmAuctionResponse {
	data: CreateCosmAuctionResponseData;
}
export function CreateCosmAuctionResponseFromJSON(json: any): CreateCosmAuctionResponse {
	return CreateCosmAuctionResponseFromJSONTyped(json, false);
}
export function CreateCosmAuctionResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmAuctionResponse {
	if (json == null) return json;
	return {
		'data': CreateCosmAuctionResponseDataFromJSON(json['data']),
	};
}
export function CreateCosmAuctionResponseToJSON(value?: CreateCosmAuctionResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCosmAuctionResponseDataToJSON(value.data),
	};
}
