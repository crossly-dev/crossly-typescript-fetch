import { CreateBuyerPackOpenResponseData, CreateBuyerPackOpenResponseDataFromJSON, CreateBuyerPackOpenResponseDataToJSON } from './CreateBuyerPackOpenResponseData.ts';
export interface CreateBuyerPackOpenResponse {
	data: CreateBuyerPackOpenResponseData;
}
export function CreateBuyerPackOpenResponseFromJSON(json: any): CreateBuyerPackOpenResponse {
	return CreateBuyerPackOpenResponseFromJSONTyped(json, false);
}
export function CreateBuyerPackOpenResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPackOpenResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerPackOpenResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerPackOpenResponseToJSON(value?: CreateBuyerPackOpenResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerPackOpenResponseDataToJSON(value.data),
	};
}
