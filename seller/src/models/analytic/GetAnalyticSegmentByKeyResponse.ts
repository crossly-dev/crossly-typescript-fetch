import { GetAnalyticSegmentByKeyResponseData, GetAnalyticSegmentByKeyResponseDataFromJSON, GetAnalyticSegmentByKeyResponseDataToJSON } from './GetAnalyticSegmentByKeyResponseData.ts';
export interface GetAnalyticSegmentByKeyResponse {
	data: GetAnalyticSegmentByKeyResponseData;
}
export function GetAnalyticSegmentByKeyResponseFromJSON(json: any): GetAnalyticSegmentByKeyResponse {
	return GetAnalyticSegmentByKeyResponseFromJSONTyped(json, false);
}
export function GetAnalyticSegmentByKeyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticSegmentByKeyResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticSegmentByKeyResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticSegmentByKeyResponseToJSON(value?: GetAnalyticSegmentByKeyResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticSegmentByKeyResponseDataToJSON(value.data),
	};
}
