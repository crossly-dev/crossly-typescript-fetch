import { CreateBuyerPackOpeningSellBackResponseData, CreateBuyerPackOpeningSellBackResponseDataFromJSON, CreateBuyerPackOpeningSellBackResponseDataToJSON } from './CreateBuyerPackOpeningSellBackResponseData.ts';
export interface CreateBuyerPackOpeningSellBackResponse {
	data: CreateBuyerPackOpeningSellBackResponseData;
}
export function CreateBuyerPackOpeningSellBackResponseFromJSON(json: any): CreateBuyerPackOpeningSellBackResponse {
	return CreateBuyerPackOpeningSellBackResponseFromJSONTyped(json, false);
}
export function CreateBuyerPackOpeningSellBackResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerPackOpeningSellBackResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerPackOpeningSellBackResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerPackOpeningSellBackResponseToJSON(value?: CreateBuyerPackOpeningSellBackResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerPackOpeningSellBackResponseDataToJSON(value.data),
	};
}
