import { CreateWorldSpaceResponseData, CreateWorldSpaceResponseDataFromJSON, CreateWorldSpaceResponseDataToJSON } from './CreateWorldSpaceResponseData.ts';
export interface CreateWorldSpaceResponse {
	data: CreateWorldSpaceResponseData;
}
export function CreateWorldSpaceResponseFromJSON(json: any): CreateWorldSpaceResponse {
	return CreateWorldSpaceResponseFromJSONTyped(json, false);
}
export function CreateWorldSpaceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldSpaceResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldSpaceResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldSpaceResponseToJSON(value?: CreateWorldSpaceResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldSpaceResponseDataToJSON(value.data),
	};
}
