export interface ValueConfidence {
	value: string;
	confidence: number;
}
export function ValueConfidenceFromJSON(json: any): ValueConfidence {
	return ValueConfidenceFromJSONTyped(json, false);
}
export function ValueConfidenceFromJSONTyped(json: any, ignoreDiscriminator: boolean): ValueConfidence {
	if (json == null) return json;
	return {
		'value': json['value'],
		'confidence': json['confidence'],
	};
}
export function ValueConfidenceToJSON(value?: ValueConfidence | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'confidence': value.confidence,
	};
}
