import { GetAnalyticBenchmarkSharingResponseData, GetAnalyticBenchmarkSharingResponseDataFromJSON, GetAnalyticBenchmarkSharingResponseDataToJSON } from './GetAnalyticBenchmarkSharingResponseData.ts';
export interface GetAnalyticBenchmarkSharingResponse {
	data: GetAnalyticBenchmarkSharingResponseData;
}
export function GetAnalyticBenchmarkSharingResponseFromJSON(json: any): GetAnalyticBenchmarkSharingResponse {
	return GetAnalyticBenchmarkSharingResponseFromJSONTyped(json, false);
}
export function GetAnalyticBenchmarkSharingResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticBenchmarkSharingResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticBenchmarkSharingResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticBenchmarkSharingResponseToJSON(value?: GetAnalyticBenchmarkSharingResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticBenchmarkSharingResponseDataToJSON(value.data),
	};
}
