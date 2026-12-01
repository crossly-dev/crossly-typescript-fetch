export interface GetBuyerVaultMarketOptionAnalyticResponseSmileFitted {
	strikeCents: number;
	iv?: number | null;
}
export function GetBuyerVaultMarketOptionAnalyticResponseSmileFittedFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseSmileFitted {
	return GetBuyerVaultMarketOptionAnalyticResponseSmileFittedFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionAnalyticResponseSmileFittedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseSmileFitted {
	if (json == null) return json;
	return {
		'strikeCents': json['strikeCents'],
		'iv': json['iv'] ?? undefined,
	};
}
export function GetBuyerVaultMarketOptionAnalyticResponseSmileFittedToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseSmileFitted | null): any {
	if (value == null) return value;
	return {
		'strikeCents': value.strikeCents,
		'iv': value.iv,
	};
}
