import { CreateWorldOutfitResponseData, CreateWorldOutfitResponseDataFromJSON, CreateWorldOutfitResponseDataToJSON } from './CreateWorldOutfitResponseData.ts';
export interface CreateWorldOutfitResponse {
	data: CreateWorldOutfitResponseData;
}
export function CreateWorldOutfitResponseFromJSON(json: any): CreateWorldOutfitResponse {
	return CreateWorldOutfitResponseFromJSONTyped(json, false);
}
export function CreateWorldOutfitResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldOutfitResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldOutfitResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldOutfitResponseToJSON(value?: CreateWorldOutfitResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldOutfitResponseDataToJSON(value.data),
	};
}
