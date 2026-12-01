import { GetAnalyticGoalProgressResponseData, GetAnalyticGoalProgressResponseDataFromJSON, GetAnalyticGoalProgressResponseDataToJSON } from './GetAnalyticGoalProgressResponseData.ts';
export interface GetAnalyticGoalProgressResponse {
	data: GetAnalyticGoalProgressResponseData;
}
export function GetAnalyticGoalProgressResponseFromJSON(json: any): GetAnalyticGoalProgressResponse {
	return GetAnalyticGoalProgressResponseFromJSONTyped(json, false);
}
export function GetAnalyticGoalProgressResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticGoalProgressResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticGoalProgressResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticGoalProgressResponseToJSON(value?: GetAnalyticGoalProgressResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticGoalProgressResponseDataToJSON(value.data),
	};
}
