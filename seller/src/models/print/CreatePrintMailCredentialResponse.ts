import { ListPrintMailCredentialsItem, ListPrintMailCredentialsItemFromJSON, ListPrintMailCredentialsItemToJSON } from './ListPrintMailCredentialsItem.ts';
export interface CreatePrintMailCredentialResponse {
	data: ListPrintMailCredentialsItem;
}
export function CreatePrintMailCredentialResponseFromJSON(json: any): CreatePrintMailCredentialResponse {
	return CreatePrintMailCredentialResponseFromJSONTyped(json, false);
}
export function CreatePrintMailCredentialResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailCredentialResponse {
	if (json == null) return json;
	return {
		'data': ListPrintMailCredentialsItemFromJSON(json['data']),
	};
}
export function CreatePrintMailCredentialResponseToJSON(value?: CreatePrintMailCredentialResponse | null): any {
	if (value == null) return value;
	return {
		'data': ListPrintMailCredentialsItemToJSON(value.data),
	};
}
