import { GetAnalyticSegmentResponseData, GetAnalyticSegmentResponseDataFromJSON, GetAnalyticSegmentResponseDataToJSON } from './GetAnalyticSegmentResponseData.ts';
export interface GetAnalyticSegmentResponse {
	data: GetAnalyticSegmentResponseData;
}
export function GetAnalyticSegmentResponseFromJSON(json: any): GetAnalyticSegmentResponse {
	return GetAnalyticSegmentResponseFromJSONTyped(json, false);
}
export function GetAnalyticSegmentResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticSegmentResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticSegmentResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticSegmentResponseToJSON(value?: GetAnalyticSegmentResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticSegmentResponseDataToJSON(value.data),
	};
}
