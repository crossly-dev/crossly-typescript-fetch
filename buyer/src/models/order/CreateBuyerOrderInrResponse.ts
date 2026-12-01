import { CreateBuyerOrderInrResponseData, CreateBuyerOrderInrResponseDataFromJSON, CreateBuyerOrderInrResponseDataToJSON } from './CreateBuyerOrderInrResponseData.ts';
export interface CreateBuyerOrderInrResponse {
	data: CreateBuyerOrderInrResponseData;
}
export function CreateBuyerOrderInrResponseFromJSON(json: any): CreateBuyerOrderInrResponse {
	return CreateBuyerOrderInrResponseFromJSONTyped(json, false);
}
export function CreateBuyerOrderInrResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerOrderInrResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerOrderInrResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerOrderInrResponseToJSON(value?: CreateBuyerOrderInrResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerOrderInrResponseDataToJSON(value.data),
	};
}
