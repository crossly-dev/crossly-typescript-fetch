import { CreateWorldReportResponseData, CreateWorldReportResponseDataFromJSON, CreateWorldReportResponseDataToJSON } from './CreateWorldReportResponseData.ts';
export interface CreateWorldReportResponse {
	data: CreateWorldReportResponseData;
}
export function CreateWorldReportResponseFromJSON(json: any): CreateWorldReportResponse {
	return CreateWorldReportResponseFromJSONTyped(json, false);
}
export function CreateWorldReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateWorldReportResponse {
	if (json == null) return json;
	return {
		'data': CreateWorldReportResponseDataFromJSON(json['data']),
	};
}
export function CreateWorldReportResponseToJSON(value?: CreateWorldReportResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateWorldReportResponseDataToJSON(value.data),
	};
}
