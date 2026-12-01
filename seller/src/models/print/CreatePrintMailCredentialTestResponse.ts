import { CreatePrintMailCredentialTestResponseData, CreatePrintMailCredentialTestResponseDataFromJSON, CreatePrintMailCredentialTestResponseDataToJSON } from './CreatePrintMailCredentialTestResponseData.ts';
export interface CreatePrintMailCredentialTestResponse {
	data: CreatePrintMailCredentialTestResponseData;
}
export function CreatePrintMailCredentialTestResponseFromJSON(json: any): CreatePrintMailCredentialTestResponse {
	return CreatePrintMailCredentialTestResponseFromJSONTyped(json, false);
}
export function CreatePrintMailCredentialTestResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailCredentialTestResponse {
	if (json == null) return json;
	return {
		'data': CreatePrintMailCredentialTestResponseDataFromJSON(json['data']),
	};
}
export function CreatePrintMailCredentialTestResponseToJSON(value?: CreatePrintMailCredentialTestResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreatePrintMailCredentialTestResponseDataToJSON(value.data),
	};
}
