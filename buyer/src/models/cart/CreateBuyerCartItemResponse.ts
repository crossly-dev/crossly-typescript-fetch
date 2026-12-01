import { CreateBuyerCartItemResponseData, CreateBuyerCartItemResponseDataFromJSON, CreateBuyerCartItemResponseDataToJSON } from './CreateBuyerCartItemResponseData.ts';
export interface CreateBuyerCartItemResponse {
	data: CreateBuyerCartItemResponseData;
}
export function CreateBuyerCartItemResponseFromJSON(json: any): CreateBuyerCartItemResponse {
	return CreateBuyerCartItemResponseFromJSONTyped(json, false);
}
export function CreateBuyerCartItemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerCartItemResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerCartItemResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerCartItemResponseToJSON(value?: CreateBuyerCartItemResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerCartItemResponseDataToJSON(value.data),
	};
}
