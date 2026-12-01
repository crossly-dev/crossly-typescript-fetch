/** A raise waiting out its 24 hours. */
export interface GetVaultMarketPredictionLimitResponsePending {
	dailyLossLimitCents?: number | null;
	excludedUntil?: string | null;
	effectiveAt: string;
}
export function GetVaultMarketPredictionLimitResponsePendingFromJSON(json: any): GetVaultMarketPredictionLimitResponsePending {
	return GetVaultMarketPredictionLimitResponsePendingFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionLimitResponsePendingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionLimitResponsePending {
	if (json == null) return json;
	return {
		'dailyLossLimitCents': json['dailyLossLimitCents'] ?? undefined,
		'excludedUntil': json['excludedUntil'] ?? undefined,
		'effectiveAt': json['effectiveAt'],
	};
}
export function GetVaultMarketPredictionLimitResponsePendingToJSON(value?: GetVaultMarketPredictionLimitResponsePending | null): any {
	if (value == null) return value;
	return {
		'dailyLossLimitCents': value.dailyLossLimitCents,
		'excludedUntil': value.excludedUntil,
		'effectiveAt': value.effectiveAt,
	};
}
