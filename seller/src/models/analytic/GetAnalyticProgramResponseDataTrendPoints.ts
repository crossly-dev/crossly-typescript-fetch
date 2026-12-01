export interface GetAnalyticProgramResponseDataTrendPoints {
	day: string;
	values: { [key: string]: any; };
}
export function GetAnalyticProgramResponseDataTrendPointsFromJSON(json: any): GetAnalyticProgramResponseDataTrendPoints {
	return GetAnalyticProgramResponseDataTrendPointsFromJSONTyped(json, false);
}
export function GetAnalyticProgramResponseDataTrendPointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticProgramResponseDataTrendPoints {
	if (json == null) return json;
	return {
		'day': json['day'],
		'values': json['values'],
	};
}
export function GetAnalyticProgramResponseDataTrendPointsToJSON(value?: GetAnalyticProgramResponseDataTrendPoints | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'values': value.values,
	};
}
