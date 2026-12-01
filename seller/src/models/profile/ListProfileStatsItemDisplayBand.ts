export interface ListProfileStatsItemDisplayBand {
	min: number;
	max?: number | null;
}
export function ListProfileStatsItemDisplayBandFromJSON(json: any): ListProfileStatsItemDisplayBand {
	return ListProfileStatsItemDisplayBandFromJSONTyped(json, false);
}
export function ListProfileStatsItemDisplayBandFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListProfileStatsItemDisplayBand {
	if (json == null) return json;
	return {
		'min': json['min'],
		'max': json['max'] ?? undefined,
	};
}
export function ListProfileStatsItemDisplayBandToJSON(value?: ListProfileStatsItemDisplayBand | null): any {
	if (value == null) return value;
	return {
		'min': value.min,
		'max': value.max,
	};
}
