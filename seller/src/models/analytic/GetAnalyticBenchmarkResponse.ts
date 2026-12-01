import { GetAnalyticBenchmarkResponseData, GetAnalyticBenchmarkResponseDataFromJSON, GetAnalyticBenchmarkResponseDataToJSON } from './GetAnalyticBenchmarkResponseData.ts';
export interface GetAnalyticBenchmarkResponse {
	data: GetAnalyticBenchmarkResponseData;
}
export function GetAnalyticBenchmarkResponseFromJSON(json: any): GetAnalyticBenchmarkResponse {
	return GetAnalyticBenchmarkResponseFromJSONTyped(json, false);
}
export function GetAnalyticBenchmarkResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticBenchmarkResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticBenchmarkResponseToJSON(value?: GetAnalyticBenchmarkResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticBenchmarkResponseDataToJSON(value.data),
	};
}
