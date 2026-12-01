export interface InCentsOutCents {
	inCents: number;
	outCents: number;
}
export function InCentsOutCentsFromJSON(json: any): InCentsOutCents {
	return InCentsOutCentsFromJSONTyped(json, false);
}
export function InCentsOutCentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): InCentsOutCents {
	if (json == null) return json;
	return {
		'inCents': json['inCents'],
		'outCents': json['outCents'],
	};
}
export function InCentsOutCentsToJSON(value?: InCentsOutCents | null): any {
	if (value == null) return value;
	return {
		'inCents': value.inCents,
		'outCents': value.outCents,
	};
}
