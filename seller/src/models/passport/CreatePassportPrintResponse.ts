import { CreatePassportPrintResponseData, CreatePassportPrintResponseDataFromJSON, CreatePassportPrintResponseDataToJSON } from './CreatePassportPrintResponseData.ts';
export interface CreatePassportPrintResponse {
	data: CreatePassportPrintResponseData;
}
export function CreatePassportPrintResponseFromJSON(json: any): CreatePassportPrintResponse {
	return CreatePassportPrintResponseFromJSONTyped(json, false);
}
export function CreatePassportPrintResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePassportPrintResponse {
	if (json == null) return json;
	return {
		'data': CreatePassportPrintResponseDataFromJSON(json['data']),
	};
}
export function CreatePassportPrintResponseToJSON(value?: CreatePassportPrintResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreatePassportPrintResponseDataToJSON(value.data),
	};
}
