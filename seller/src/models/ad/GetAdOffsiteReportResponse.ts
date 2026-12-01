import { GetAdOffsiteReportResponseData, GetAdOffsiteReportResponseDataFromJSON, GetAdOffsiteReportResponseDataToJSON } from './GetAdOffsiteReportResponseData.ts';
export interface GetAdOffsiteReportResponse {
	data: GetAdOffsiteReportResponseData;
}
export function GetAdOffsiteReportResponseFromJSON(json: any): GetAdOffsiteReportResponse {
	return GetAdOffsiteReportResponseFromJSONTyped(json, false);
}
export function GetAdOffsiteReportResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAdOffsiteReportResponse {
	if (json == null) return json;
	return {
		'data': GetAdOffsiteReportResponseDataFromJSON(json['data']),
	};
}
export function GetAdOffsiteReportResponseToJSON(value?: GetAdOffsiteReportResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAdOffsiteReportResponseDataToJSON(value.data),
	};
}
