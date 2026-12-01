import { GetLiveStreamAnalyticResponseData, GetLiveStreamAnalyticResponseDataFromJSON, GetLiveStreamAnalyticResponseDataToJSON } from './GetLiveStreamAnalyticResponseData.ts';
export interface GetLiveStreamAnalyticResponse {
	data: GetLiveStreamAnalyticResponseData;
}
export function GetLiveStreamAnalyticResponseFromJSON(json: any): GetLiveStreamAnalyticResponse {
	return GetLiveStreamAnalyticResponseFromJSONTyped(json, false);
}
export function GetLiveStreamAnalyticResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLiveStreamAnalyticResponse {
	if (json == null) return json;
	return {
		'data': GetLiveStreamAnalyticResponseDataFromJSON(json['data']),
	};
}
export function GetLiveStreamAnalyticResponseToJSON(value?: GetLiveStreamAnalyticResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetLiveStreamAnalyticResponseDataToJSON(value.data),
	};
}
