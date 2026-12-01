export interface GetStorefrontMerchResponseDataPriceRangeCents {
	min: number;
	max: number;
}
export function GetStorefrontMerchResponseDataPriceRangeCentsFromJSON(json: any): GetStorefrontMerchResponseDataPriceRangeCents {
	return GetStorefrontMerchResponseDataPriceRangeCentsFromJSONTyped(json, false);
}
export function GetStorefrontMerchResponseDataPriceRangeCentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetStorefrontMerchResponseDataPriceRangeCents {
	if (json == null) return json;
	return {
		'min': json['min'],
		'max': json['max'],
	};
}
export function GetStorefrontMerchResponseDataPriceRangeCentsToJSON(value?: GetStorefrontMerchResponseDataPriceRangeCents | null): any {
	if (value == null) return value;
	return {
		'min': value.min,
		'max': value.max,
	};
}
