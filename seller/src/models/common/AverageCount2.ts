export interface AverageCount2 {
	average?: number | null;
	count: number;
}
export function AverageCount2FromJSON(json: any): AverageCount2 {
	return AverageCount2FromJSONTyped(json, false);
}
export function AverageCount2FromJSONTyped(json: any, ignoreDiscriminator: boolean): AverageCount2 {
	if (json == null) return json;
	return {
		'average': json['average'] ?? undefined,
		'count': json['count'],
	};
}
export function AverageCount2ToJSON(value?: AverageCount2 | null): any {
	if (value == null) return value;
	return {
		'average': value.average,
		'count': value.count,
	};
}
