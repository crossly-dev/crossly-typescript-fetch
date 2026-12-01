export interface ValueCount {
	value?: string | null;
	count: number;
}
export function ValueCountFromJSON(json: any): ValueCount {
	return ValueCountFromJSONTyped(json, false);
}
export function ValueCountFromJSONTyped(json: any, ignoreDiscriminator: boolean): ValueCount {
	if (json == null) return json;
	return {
		'value': json['value'] ?? undefined,
		'count': json['count'],
	};
}
export function ValueCountToJSON(value?: ValueCount | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'count': value.count,
	};
}
