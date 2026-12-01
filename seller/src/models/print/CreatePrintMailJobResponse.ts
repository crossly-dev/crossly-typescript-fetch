import { CreatePrintMailJobResponseData, CreatePrintMailJobResponseDataFromJSON, CreatePrintMailJobResponseDataToJSON } from './CreatePrintMailJobResponseData.ts';
export interface CreatePrintMailJobResponse {
	data: CreatePrintMailJobResponseData;
}
export function CreatePrintMailJobResponseFromJSON(json: any): CreatePrintMailJobResponse {
	return CreatePrintMailJobResponseFromJSONTyped(json, false);
}
export function CreatePrintMailJobResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreatePrintMailJobResponse {
	if (json == null) return json;
	return {
		'data': CreatePrintMailJobResponseDataFromJSON(json['data']),
	};
}
export function CreatePrintMailJobResponseToJSON(value?: CreatePrintMailJobResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreatePrintMailJobResponseDataToJSON(value.data),
	};
}
