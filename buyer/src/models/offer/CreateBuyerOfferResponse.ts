import { CreateBuyerOfferResponseData, CreateBuyerOfferResponseDataFromJSON, CreateBuyerOfferResponseDataToJSON } from './CreateBuyerOfferResponseData.ts';
export interface CreateBuyerOfferResponse {
	data: CreateBuyerOfferResponseData;
}
export function CreateBuyerOfferResponseFromJSON(json: any): CreateBuyerOfferResponse {
	return CreateBuyerOfferResponseFromJSONTyped(json, false);
}
export function CreateBuyerOfferResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOfferResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerOfferResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerOfferResponseToJSON(value?: CreateBuyerOfferResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerOfferResponseDataToJSON(value.data),
	};
}
