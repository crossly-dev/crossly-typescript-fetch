import { CreateBuyerActivityResponseData, CreateBuyerActivityResponseDataFromJSON, CreateBuyerActivityResponseDataToJSON } from './CreateBuyerActivityResponseData.ts';
export interface CreateBuyerActivityResponse {
	data: CreateBuyerActivityResponseData;
}
export function CreateBuyerActivityResponseFromJSON(json: any): CreateBuyerActivityResponse {
	return CreateBuyerActivityResponseFromJSONTyped(json, false);
}
export function CreateBuyerActivityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerActivityResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerActivityResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerActivityResponseToJSON(value?: CreateBuyerActivityResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerActivityResponseDataToJSON(value.data),
	};
}
