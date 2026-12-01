import { CreateEmailProviderTestResponseData, CreateEmailProviderTestResponseDataFromJSON, CreateEmailProviderTestResponseDataToJSON } from './CreateEmailProviderTestResponseData.ts';
export interface CreateEmailProviderTestResponse {
	data: CreateEmailProviderTestResponseData;
}
export function CreateEmailProviderTestResponseFromJSON(json: any): CreateEmailProviderTestResponse {
	return CreateEmailProviderTestResponseFromJSONTyped(json, false);
}
export function CreateEmailProviderTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateEmailProviderTestResponse {
	if (json == null) return json;
	return {
		'data': CreateEmailProviderTestResponseDataFromJSON(json['data']),
	};
}
export function CreateEmailProviderTestResponseToJSON(value?: CreateEmailProviderTestResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateEmailProviderTestResponseDataToJSON(value.data),
	};
}
