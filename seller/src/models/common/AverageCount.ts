/** 1172 ratings: average stars (null before the first) and how many. */
export interface AverageCount {
	average?: number | null;
	count: number;
}
export function AverageCountFromJSON(json: any): AverageCount {
	return AverageCountFromJSONTyped(json, false);
}
export function AverageCountFromJSONTyped(json: any, ignoreDiscriminator: boolean): AverageCount {
	if (json == null) return json;
	return {
		'average': json['average'] ?? undefined,
		'count': json['count'],
	};
}
export function AverageCountToJSON(value?: AverageCount | null): any {
	if (value == null) return value;
	return {
		'average': value.average,
		'count': value.count,
	};
}
