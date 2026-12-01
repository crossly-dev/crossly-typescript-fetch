export interface GetPricingSettingResponseData {
	matchOwnPrices: boolean;
	acceptsLayaway: boolean;
}
export function GetPricingSettingResponseDataFromJSON(json: any): GetPricingSettingResponseData {
	return GetPricingSettingResponseDataFromJSONTyped(json, false);
}
export function GetPricingSettingResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetPricingSettingResponseData {
	if (json == null) return json;
	return {
		'matchOwnPrices': json['matchOwnPrices'],
		'acceptsLayaway': json['acceptsLayaway'],
	};
}
export function GetPricingSettingResponseDataToJSON(value?: GetPricingSettingResponseData | null): any {
	if (value == null) return value;
	return {
		'matchOwnPrices': value.matchOwnPrices,
		'acceptsLayaway': value.acceptsLayaway,
	};
}
