import { CreateWorldGameReportResponseData, CreateWorldGameReportResponseDataFromJSON, CreateWorldGameReportResponseDataToJSON } from './CreateWorldGameReportResponseData.ts';
export interface CreateWorldGameReportResponse {
	data: CreateWorldGameReportResponseData;
}
export function CreateWorldGameReportResponseFromJSON(json: any): CreateWorldGameReportResponse {
	return CreateWorldGameReportResponseFromJSONTyped(json, false);
}
export function CreateWorldGameReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldGameReportResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldGameReportResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldGameReportResponseToJSON(value?: CreateWorldGameReportResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldGameReportResponseDataToJSON(value.data),
	};
}
