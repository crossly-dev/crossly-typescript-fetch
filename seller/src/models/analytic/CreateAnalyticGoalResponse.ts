import { CreateAnalyticGoalResponseData, CreateAnalyticGoalResponseDataFromJSON, CreateAnalyticGoalResponseDataToJSON } from './CreateAnalyticGoalResponseData.ts';
export interface CreateAnalyticGoalResponse {
	data: CreateAnalyticGoalResponseData;
}
export function CreateAnalyticGoalResponseFromJSON(json: any): CreateAnalyticGoalResponse {
	return CreateAnalyticGoalResponseFromJSONTyped(json, false);
}
export function CreateAnalyticGoalResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAnalyticGoalResponse {
	if (json == null) return json;
	return {
		'data': CreateAnalyticGoalResponseDataFromJSON(json['data']),
	};
}
export function CreateAnalyticGoalResponseToJSON(value?: CreateAnalyticGoalResponse | null): any {
	if (value == null) return value;
	return {
		'data': CreateAnalyticGoalResponseDataToJSON(value.data),
	};
}
