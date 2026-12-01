export interface GetVaultMarketOptionAnalyticResponseExpiriesExpectedMove {
	oneSigmaCents?: number | null;
	straddleCents?: number | null;
	lowCents?: number | null;
	highCents?: number | null;
	pct?: number | null;
}
export function GetVaultMarketOptionAnalyticResponseExpiriesExpectedMoveFromJSON(json: any): GetVaultMarketOptionAnalyticResponseExpiriesExpectedMove {
	return GetVaultMarketOptionAnalyticResponseExpiriesExpectedMoveFromJSONTyped(json, false);
}
export function GetVaultMarketOptionAnalyticResponseExpiriesExpectedMoveFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseExpiriesExpectedMove {
	if (json == null) return json;
	return {
		'oneSigmaCents': json['oneSigmaCents'] ?? undefined,
		'straddleCents': json['straddleCents'] ?? undefined,
		'lowCents': json['lowCents'] ?? undefined,
		'highCents': json['highCents'] ?? undefined,
		'pct': json['pct'] ?? undefined,
	};
}
export function GetVaultMarketOptionAnalyticResponseExpiriesExpectedMoveToJSON(value?: GetVaultMarketOptionAnalyticResponseExpiriesExpectedMove | null): any {
	if (value == null) return value;
	return {
		'oneSigmaCents': value.oneSigmaCents,
		'straddleCents': value.straddleCents,
		'lowCents': value.lowCents,
		'highCents': value.highCents,
		'pct': value.pct,
	};
}
