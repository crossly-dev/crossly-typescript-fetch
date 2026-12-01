import { CreateWorldPlaceItemWantResponseData, CreateWorldPlaceItemWantResponseDataFromJSON, CreateWorldPlaceItemWantResponseDataToJSON } from './CreateWorldPlaceItemWantResponseData.ts';
export interface CreateWorldPlaceItemWantResponse {
	data: CreateWorldPlaceItemWantResponseData;
}
export function CreateWorldPlaceItemWantResponseFromJSON(json: any): CreateWorldPlaceItemWantResponse {
	return CreateWorldPlaceItemWantResponseFromJSONTyped(json, false);
}
export function CreateWorldPlaceItemWantResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldPlaceItemWantResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldPlaceItemWantResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldPlaceItemWantResponseToJSON(value?: CreateWorldPlaceItemWantResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldPlaceItemWantResponseDataToJSON(value.data),
	};
}
