export interface GetAnalyticProgramResponseDataTrendSeries {
	key: string;
	label: string;
}
export function GetAnalyticProgramResponseDataTrendSeriesFromJSON(json: any): GetAnalyticProgramResponseDataTrendSeries {
	return GetAnalyticProgramResponseDataTrendSeriesFromJSONTyped(json, false);
}
export function GetAnalyticProgramResponseDataTrendSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticProgramResponseDataTrendSeries {
	if (json == null) return json;
	return {
		'key': json['key'],
		'label': json['label'],
	};
}
export function GetAnalyticProgramResponseDataTrendSeriesToJSON(value?: GetAnalyticProgramResponseDataTrendSeries | null): any {
	if (value == null) return value;
	return {
		'key': value.key,
		'label': value.label,
	};
}
