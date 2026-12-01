import { GetStoryAnalyticResponseData, GetStoryAnalyticResponseDataFromJSON, GetStoryAnalyticResponseDataToJSON } from './GetStoryAnalyticResponseData.ts';
export interface GetStoryAnalyticResponse {
	data: GetStoryAnalyticResponseData;
}
export function GetStoryAnalyticResponseFromJSON(json: any): GetStoryAnalyticResponse {
	return GetStoryAnalyticResponseFromJSONTyped(json, false);
}
export function GetStoryAnalyticResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStoryAnalyticResponse {
	if (json == null) return json;
	return {
		'data': GetStoryAnalyticResponseDataFromJSON(json['data']),
	};
}
export function GetStoryAnalyticResponseToJSON(value?: GetStoryAnalyticResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetStoryAnalyticResponseDataToJSON(value.data),
	};
}
