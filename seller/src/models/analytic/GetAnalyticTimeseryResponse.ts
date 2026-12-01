import { GetAnalyticTimeseryResponseSeries, GetAnalyticTimeseryResponseSeriesFromJSON, GetAnalyticTimeseryResponseSeriesToJSON } from './GetAnalyticTimeseryResponseSeries.ts';
export interface GetAnalyticTimeseryResponse {
	days: number;
	granularity: GetAnalyticTimeseryResponseGranularityEnum;
	series: Array<GetAnalyticTimeseryResponseSeries>;
}
export enum GetAnalyticTimeseryResponseGranularityEnum {
	Day = 'day',
	Week = 'week',
	Month = 'month'
}
export function GetAnalyticTimeseryResponseFromJSON(json: any): GetAnalyticTimeseryResponse {
	return GetAnalyticTimeseryResponseFromJSONTyped(json, false);
}
export function GetAnalyticTimeseryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetAnalyticTimeseryResponse {
	if (json == null) return json;
	return {
		'days': json['days'],
		'granularity': json['granularity'],
		'series': ((json['series'] as Array<any>).map(GetAnalyticTimeseryResponseSeriesFromJSON)),
	};
}
export function GetAnalyticTimeseryResponseToJSON(value?: GetAnalyticTimeseryResponse | null): any {
	if (value == null) return value;
	return {
		'days': value.days,
		'granularity': value.granularity,
		'series': ((value.series as Array<any>).map(GetAnalyticTimeseryResponseSeriesToJSON)),
	};
}
