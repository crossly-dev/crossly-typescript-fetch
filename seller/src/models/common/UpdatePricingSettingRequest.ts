export interface UpdatePricingSettingRequest {
	matchOwnPrices?: boolean;
	acceptsLayaway?: boolean;
}
export function UpdatePricingSettingRequestFromJSON(json: any): UpdatePricingSettingRequest {
	return UpdatePricingSettingRequestFromJSONTyped(json, false);
}
export function UpdatePricingSettingRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdatePricingSettingRequest {
	if (json == null) return json;
	return {
		'matchOwnPrices': json['matchOwnPrices'] ?? undefined,
		'acceptsLayaway': json['acceptsLayaway'] ?? undefined,
	};
}
export function UpdatePricingSettingRequestToJSON(value?: UpdatePricingSettingRequest | null): any {
	if (value == null) return value;
	return {
		'matchOwnPrices': value.matchOwnPrices,
		'acceptsLayaway': value.acceptsLayaway,
	};
}
