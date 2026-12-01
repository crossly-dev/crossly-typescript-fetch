import { ListPrintMailCredentialsItem, ListPrintMailCredentialsItemFromJSON, ListPrintMailCredentialsItemToJSON } from './ListPrintMailCredentialsItem.ts';
export interface CreatePrintMailCredentialTestByIdResponseData {
	ok: boolean;
	mode?: CreatePrintMailCredentialTestByIdResponseDataModeEnum;
	/** One sanitized line (spec SE4). */
	message: string;
	credential: ListPrintMailCredentialsItem;
}
export enum CreatePrintMailCredentialTestByIdResponseDataModeEnum {
	Live = 'live',
	Test = 'test'
}
export function CreatePrintMailCredentialTestByIdResponseDataFromJSON(json: any): CreatePrintMailCredentialTestByIdResponseData {
	return CreatePrintMailCredentialTestByIdResponseDataFromJSONTyped(json, false);
}
export function CreatePrintMailCredentialTestByIdResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailCredentialTestByIdResponseData {
	if (json == null) return json;
	return {
		'ok': json['ok'],
		'mode': json['mode'] ?? undefined,
		'message': json['message'],
		'credential': ListPrintMailCredentialsItemFromJSON(json['credential']),
	};
}
export function CreatePrintMailCredentialTestByIdResponseDataToJSON(value?: CreatePrintMailCredentialTestByIdResponseData | null): any {
	if (value == null) return value;
	return {
		'ok': value.ok,
		'mode': value.mode,
		'message': value.message,
		'credential': ListPrintMailCredentialsItemToJSON(value.credential),
	};
}
