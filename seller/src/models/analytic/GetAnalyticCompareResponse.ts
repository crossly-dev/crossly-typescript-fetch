import { GetAnalyticCompareResponseData, GetAnalyticCompareResponseDataFromJSON, GetAnalyticCompareResponseDataToJSON } from './GetAnalyticCompareResponseData.ts';
export interface GetAnalyticCompareResponse {
	data: GetAnalyticCompareResponseData;
}
export function GetAnalyticCompareResponseFromJSON(json: any): GetAnalyticCompareResponse {
	return GetAnalyticCompareResponseFromJSONTyped(json, false);
}
export function GetAnalyticCompareResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticCompareResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticCompareResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticCompareResponseToJSON(value?: GetAnalyticCompareResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticCompareResponseDataToJSON(value.data),
	};
}
