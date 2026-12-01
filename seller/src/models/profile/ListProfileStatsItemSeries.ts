export interface ListProfileStatsItemSeries {
	t: string;
	v: number;
}
export function ListProfileStatsItemSeriesFromJSON(json: any): ListProfileStatsItemSeries {
	return ListProfileStatsItemSeriesFromJSONTyped(json, false);
}
export function ListProfileStatsItemSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileStatsItemSeries {
	if (json == null) return json;
	return {
		't': json['t'],
		'v': json['v'],
	};
}
export function ListProfileStatsItemSeriesToJSON(value?: ListProfileStatsItemSeries | null): any {
	if (value == null) return value;
	return {
		't': value.t,
		'v': value.v,
	};
}
