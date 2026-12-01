import { CreateBuyerTotalRequestResponseData, CreateBuyerTotalRequestResponseDataFromJSON, CreateBuyerTotalRequestResponseDataToJSON } from './CreateBuyerTotalRequestResponseData.ts';
export interface CreateBuyerTotalRequestResponse {
	data: CreateBuyerTotalRequestResponseData;
}
export function CreateBuyerTotalRequestResponseFromJSON(json: any): CreateBuyerTotalRequestResponse {
	return CreateBuyerTotalRequestResponseFromJSONTyped(json, false);
}
export function CreateBuyerTotalRequestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerTotalRequestResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerTotalRequestResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerTotalRequestResponseToJSON(value?: CreateBuyerTotalRequestResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerTotalRequestResponseDataToJSON(value.data),
	};
}
