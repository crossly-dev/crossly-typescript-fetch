import { CreateCosmHandleResponseData, CreateCosmHandleResponseDataFromJSON, CreateCosmHandleResponseDataToJSON } from './CreateCosmHandleResponseData.ts';
export interface CreateCosmHandleResponse {
	data: CreateCosmHandleResponseData;
}
export function CreateCosmHandleResponseFromJSON(json: any): CreateCosmHandleResponse {
	return CreateCosmHandleResponseFromJSONTyped(json, false);
}
export function CreateCosmHandleResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateCosmHandleResponse {
	if (json == null) return json;
	return {
		'data': CreateCosmHandleResponseDataFromJSON(json['data']),
	};
}
export function CreateCosmHandleResponseToJSON(value?: CreateCosmHandleResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateCosmHandleResponseDataToJSON(value.data),
	};
}
