import { GetPrintMailEstimateResponseData, GetPrintMailEstimateResponseDataFromJSON, GetPrintMailEstimateResponseDataToJSON } from './GetPrintMailEstimateResponseData.ts';
export interface GetPrintMailEstimateResponse {
	data: GetPrintMailEstimateResponseData;
}
export function GetPrintMailEstimateResponseFromJSON(json: any): GetPrintMailEstimateResponse {
	return GetPrintMailEstimateResponseFromJSONTyped(json, false);
}
export function GetPrintMailEstimateResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPrintMailEstimateResponse {
	if (json == null) return json;
	return {
		'data': GetPrintMailEstimateResponseDataFromJSON(json['data']),
	};
}
export function GetPrintMailEstimateResponseToJSON(value?: GetPrintMailEstimateResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetPrintMailEstimateResponseDataToJSON(value.data),
	};
}
