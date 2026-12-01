import { CreateAnalyticGoalResponseData, CreateAnalyticGoalResponseDataFromJSON, CreateAnalyticGoalResponseDataToJSON } from './CreateAnalyticGoalResponseData.ts';
export interface GetAnalyticGoalResponseData {
	rows: Array<CreateAnalyticGoalResponseData>;
}
export function GetAnalyticGoalResponseDataFromJSON(json: any): GetAnalyticGoalResponseData {
	return GetAnalyticGoalResponseDataFromJSONTyped(json, false);
}
export function GetAnalyticGoalResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticGoalResponseData {
	if (json == null) return json;
	return {
		'rows': ((json['rows'] as Array<any>).map(CreateAnalyticGoalResponseDataFromJSON)),
	};
}
export function GetAnalyticGoalResponseDataToJSON(value?: GetAnalyticGoalResponseData | null): any {
	if (value == null) return value;
	return {
		'rows': ((value.rows as Array<any>).map(CreateAnalyticGoalResponseDataToJSON)),
	};
}
