import { GetAnalyticPerformanceResponseData, GetAnalyticPerformanceResponseDataFromJSON, GetAnalyticPerformanceResponseDataToJSON } from './GetAnalyticPerformanceResponseData.ts';
export interface GetAnalyticPerformanceResponse {
	data: GetAnalyticPerformanceResponseData;
}
export function GetAnalyticPerformanceResponseFromJSON(json: any): GetAnalyticPerformanceResponse {
	return GetAnalyticPerformanceResponseFromJSONTyped(json, false);
}
export function GetAnalyticPerformanceResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticPerformanceResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticPerformanceResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticPerformanceResponseToJSON(value?: GetAnalyticPerformanceResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticPerformanceResponseDataToJSON(value.data),
	};
}
