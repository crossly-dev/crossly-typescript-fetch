export interface GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMove {
	oneSigmaCents?: number | null;
	straddleCents?: number | null;
	lowCents?: number | null;
	highCents?: number | null;
	pct?: number | null;
}
export function GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMoveFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMove {
	return GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMoveFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMoveFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMove {
	if (json == null) return json;
	return {
		'oneSigmaCents': json['oneSigmaCents'] ?? undefined,
		'straddleCents': json['straddleCents'] ?? undefined,
		'lowCents': json['lowCents'] ?? undefined,
		'highCents': json['highCents'] ?? undefined,
		'pct': json['pct'] ?? undefined,
	};
}
export function GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMoveToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMove | null): any {
	if (value == null) return value;
	return {
		'oneSigmaCents': value.oneSigmaCents,
		'straddleCents': value.straddleCents,
		'lowCents': value.lowCents,
		'highCents': value.highCents,
		'pct': value.pct,
	};
}
