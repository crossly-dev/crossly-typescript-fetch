export interface LowCentsHighCents {
	lowCents: number;
	highCents: number;
}
export function LowCentsHighCentsFromJSON(json: any): LowCentsHighCents {
	return LowCentsHighCentsFromJSONTyped(json, false);
}
export function LowCentsHighCentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): LowCentsHighCents {
	if (json == null) return json;
	return {
		'lowCents': json['lowCents'],
		'highCents': json['highCents'],
	};
}
export function LowCentsHighCentsToJSON(value?: LowCentsHighCents | null): any {
	if (value == null) return value;
	return {
		'lowCents': value.lowCents,
		'highCents': value.highCents,
	};
}
