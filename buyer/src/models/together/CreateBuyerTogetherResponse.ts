import { CreateBuyerTogetherResponseData, CreateBuyerTogetherResponseDataFromJSON, CreateBuyerTogetherResponseDataToJSON } from './CreateBuyerTogetherResponseData.ts';
export interface CreateBuyerTogetherResponse {
	data: CreateBuyerTogetherResponseData;
}
export function CreateBuyerTogetherResponseFromJSON(json: any): CreateBuyerTogetherResponse {
	return CreateBuyerTogetherResponseFromJSONTyped(json, false);
}
export function CreateBuyerTogetherResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerTogetherResponse {
	if (json == null) return json;
	return {
		'data': CreateBuyerTogetherResponseDataFromJSON(json['data']),
	};
}
export function CreateBuyerTogetherResponseToJSON(value?: CreateBuyerTogetherResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateBuyerTogetherResponseDataToJSON(value.data),
	};
}
