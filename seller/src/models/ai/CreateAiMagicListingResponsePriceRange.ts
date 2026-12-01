import { CreateAiMagicListingResponsePriceRangeValue, CreateAiMagicListingResponsePriceRangeValueFromJSON, CreateAiMagicListingResponsePriceRangeValueToJSON } from './CreateAiMagicListingResponsePriceRangeValue.ts';
export interface CreateAiMagicListingResponsePriceRange {
	value: CreateAiMagicListingResponsePriceRangeValue;
	confidence: number;
}
export function CreateAiMagicListingResponsePriceRangeFromJSON(json: any): CreateAiMagicListingResponsePriceRange {
	return CreateAiMagicListingResponsePriceRangeFromJSONTyped(json, false);
}
export function CreateAiMagicListingResponsePriceRangeFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiMagicListingResponsePriceRange {
	if (json == null) return json;
	return {
		'value': CreateAiMagicListingResponsePriceRangeValueFromJSON(json['value']),
		'confidence': json['confidence'],
	};
}
export function CreateAiMagicListingResponsePriceRangeToJSON(value?: CreateAiMagicListingResponsePriceRange | null): any {
	if (value == null) return value;
	return {
		'value': CreateAiMagicListingResponsePriceRangeValueToJSON(value.value),
		'confidence': value.confidence,
	};
}
