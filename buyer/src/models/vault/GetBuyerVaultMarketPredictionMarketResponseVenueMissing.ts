export interface GetBuyerVaultMarketPredictionMarketResponseVenueMissing {
	self: Array<string>;
	partner: Array<string>;
	live: Array<string>;
}
export function GetBuyerVaultMarketPredictionMarketResponseVenueMissingFromJSON(json: any): GetBuyerVaultMarketPredictionMarketResponseVenueMissing {
	return GetBuyerVaultMarketPredictionMarketResponseVenueMissingFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketPredictionMarketResponseVenueMissingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionMarketResponseVenueMissing {
	if (json == null) return json;
	return {
		'self': json['self'],
		'partner': json['partner'],
		'live': json['live'],
	};
}
export function GetBuyerVaultMarketPredictionMarketResponseVenueMissingToJSON(value?: GetBuyerVaultMarketPredictionMarketResponseVenueMissing | null): any {
	if (value == null) return value;
	return {
		'self': value.self,
		'partner': value.partner,
		'live': value.live,
	};
}
