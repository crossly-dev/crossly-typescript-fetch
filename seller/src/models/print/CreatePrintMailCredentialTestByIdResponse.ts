import { CreatePrintMailCredentialTestByIdResponseData, CreatePrintMailCredentialTestByIdResponseDataFromJSON, CreatePrintMailCredentialTestByIdResponseDataToJSON } from './CreatePrintMailCredentialTestByIdResponseData.ts';
export interface CreatePrintMailCredentialTestByIdResponse {
	data: CreatePrintMailCredentialTestByIdResponseData;
}
export function CreatePrintMailCredentialTestByIdResponseFromJSON(json: any): CreatePrintMailCredentialTestByIdResponse {
	return CreatePrintMailCredentialTestByIdResponseFromJSONTyped(json, false);
}
export function CreatePrintMailCredentialTestByIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailCredentialTestByIdResponse {
	if (json == null) return json;
	return {
		'data': CreatePrintMailCredentialTestByIdResponseDataFromJSON(json['data']),
	};
}
export function CreatePrintMailCredentialTestByIdResponseToJSON(value?: CreatePrintMailCredentialTestByIdResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreatePrintMailCredentialTestByIdResponseDataToJSON(value.data),
	};
}
