import { CreateBuyerOfferRespondResponseData, CreateBuyerOfferRespondResponseDataFromJSON, CreateBuyerOfferRespondResponseDataToJSON } from './CreateBuyerOfferRespondResponseData.ts';
export interface CreateBuyerOfferRespondResponse {
	data: CreateBuyerOfferRespondResponseData;
}
export function CreateBuyerOfferRespondResponseFromJSON(json: any): CreateBuyerOfferRespondResponse {
	return CreateBuyerOfferRespondResponseFromJSONTyped(json, false);
}
export function CreateBuyerOfferRespondResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOfferRespondResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerOfferRespondResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerOfferRespondResponseToJSON(value?: CreateBuyerOfferRespondResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerOfferRespondResponseDataToJSON(value.data),
	};
}
