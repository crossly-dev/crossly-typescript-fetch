import { GetAnalyticGoalResponseData, GetAnalyticGoalResponseDataFromJSON, GetAnalyticGoalResponseDataToJSON } from './GetAnalyticGoalResponseData.ts';
export interface GetAnalyticGoalResponse {
	data: GetAnalyticGoalResponseData;
}
export function GetAnalyticGoalResponseFromJSON(json: any): GetAnalyticGoalResponse {
	return GetAnalyticGoalResponseFromJSONTyped(json, false);
}
export function GetAnalyticGoalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticGoalResponse {
	if (json == null) return json;
	return {
		'data': GetAnalyticGoalResponseDataFromJSON(json['data']),
	};
}
export function GetAnalyticGoalResponseToJSON(value?: GetAnalyticGoalResponse | null): any {
	if (value == null) return value;
	return {
		'data': GetAnalyticGoalResponseDataToJSON(value.data),
	};
}
