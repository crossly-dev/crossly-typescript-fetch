import { CreateConnectionStoreCopyResponseData, CreateConnectionStoreCopyResponseDataFromJSON, CreateConnectionStoreCopyResponseDataToJSON } from './CreateConnectionStoreCopyResponseData.ts';
export interface CreateConnectionStoreCopyResponse {
	data: CreateConnectionStoreCopyResponseData;
}
export function CreateConnectionStoreCopyResponseFromJSON(json: any): CreateConnectionStoreCopyResponse {
	return CreateConnectionStoreCopyResponseFromJSONTyped(json, false);
}
export function CreateConnectionStoreCopyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateConnectionStoreCopyResponse {
	if (json == null) return json;
	return {
		'data': CreateConnectionStoreCopyResponseDataFromJSON(json['data']),
	};
}
export function CreateConnectionStoreCopyResponseToJSON(value?: CreateConnectionStoreCopyResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateConnectionStoreCopyResponseDataToJSON(value.data),
	};
}
