export interface CreateAiMagicListingResponsePriceRangeValue {
	low: number;
	high: number;
}
export function CreateAiMagicListingResponsePriceRangeValueFromJSON(json: any): CreateAiMagicListingResponsePriceRangeValue {
	return CreateAiMagicListingResponsePriceRangeValueFromJSONTyped(json, false);
}
export function CreateAiMagicListingResponsePriceRangeValueFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateAiMagicListingResponsePriceRangeValue {
	if (json == null) return json;
	return {
		'low': json['low'],
		'high': json['high'],
	};
}
export function CreateAiMagicListingResponsePriceRangeValueToJSON(value?: CreateAiMagicListingResponsePriceRangeValue | null): any {
	if (value == null) return value;
	return {
		'low': value.low,
		'high': value.high,
	};
}
