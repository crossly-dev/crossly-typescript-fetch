export interface CreateAiCategorizeResponseColors {
	value: Array<string>;
	confidence: number;
}
export function CreateAiCategorizeResponseColorsFromJSON(json: any): CreateAiCategorizeResponseColors {
	return CreateAiCategorizeResponseColorsFromJSONTyped(json, false);
}
export function CreateAiCategorizeResponseColorsFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiCategorizeResponseColors {
	if (json == null) return json;
	return {
		'value': json['value'],
		'confidence': json['confidence'],
	};
}
export function CreateAiCategorizeResponseColorsToJSON(value?: CreateAiCategorizeResponseColors | null): any {
	if (value == null) return value;
	return {
		'value': value.value,
		'confidence': value.confidence,
	};
}
