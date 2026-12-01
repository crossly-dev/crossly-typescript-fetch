import { CreateWorldOutfitApplyResponseData, CreateWorldOutfitApplyResponseDataFromJSON, CreateWorldOutfitApplyResponseDataToJSON } from './CreateWorldOutfitApplyResponseData.ts';
export interface CreateWorldOutfitApplyResponse {
	data: CreateWorldOutfitApplyResponseData;
}
export function CreateWorldOutfitApplyResponseFromJSON(json: any): CreateWorldOutfitApplyResponse {
	return CreateWorldOutfitApplyResponseFromJSONTyped(json, false);
}
export function CreateWorldOutfitApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldOutfitApplyResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldOutfitApplyResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldOutfitApplyResponseToJSON(value?: CreateWorldOutfitApplyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldOutfitApplyResponseDataToJSON(value.data),
	};
}
