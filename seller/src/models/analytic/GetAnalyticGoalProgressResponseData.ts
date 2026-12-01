import { GetAnalyticGoalProgressResponseDataRows, GetAnalyticGoalProgressResponseDataRowsFromJSON, GetAnalyticGoalProgressResponseDataRowsToJSON } from './GetAnalyticGoalProgressResponseDataRows.ts';
export interface GetAnalyticGoalProgressResponseData {
	rows: Array<GetAnalyticGoalProgressResponseDataRows>;
	asOf: string;
}
export function GetAnalyticGoalProgressResponseDataFromJSON(json: any): GetAnalyticGoalProgressResponseData {
	return GetAnalyticGoalProgressResponseDataFromJSONTyped(json, false);
}
export function GetAnalyticGoalProgressResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticGoalProgressResponseData {
	if (json == null) return json;
	return {
		'rows': ((json['rows'] as Array<any>).map(GetAnalyticGoalProgressResponseDataRowsFromJSON)),
		'asOf': json['asOf'],
	};
}
export function GetAnalyticGoalProgressResponseDataToJSON(value?: GetAnalyticGoalProgressResponseData | null): any {
	if (value == null) return value;
	return {
		'rows': ((value.rows as Array<any>).map(GetAnalyticGoalProgressResponseDataRowsToJSON)),
		'asOf': value.asOf,
	};
}
