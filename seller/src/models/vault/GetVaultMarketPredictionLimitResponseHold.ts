export interface GetVaultMarketPredictionLimitResponseHold {
	until: string;
	reason?: string | null;
}
export function GetVaultMarketPredictionLimitResponseHoldFromJSON(json: any): GetVaultMarketPredictionLimitResponseHold {
	return GetVaultMarketPredictionLimitResponseHoldFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionLimitResponseHoldFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionLimitResponseHold {
	if (json == null) return json;
	return {
		'until': json['until'],
		'reason': json['reason'] ?? undefined,
	};
}
export function GetVaultMarketPredictionLimitResponseHoldToJSON(value?: GetVaultMarketPredictionLimitResponseHold | null): any {
	if (value == null) return value;
	return {
		'until': value.until,
		'reason': value.reason,
	};
}
