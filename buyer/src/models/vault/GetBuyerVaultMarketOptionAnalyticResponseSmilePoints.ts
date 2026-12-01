export interface GetBuyerVaultMarketOptionAnalyticResponseSmilePoints {
	strikeCents: number;
	iv: number;
	/** What the vol came from: the book's mid, the last trade, or the published daily price. */
	source?: string | null;
}
export function GetBuyerVaultMarketOptionAnalyticResponseSmilePointsFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseSmilePoints {
	return GetBuyerVaultMarketOptionAnalyticResponseSmilePointsFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionAnalyticResponseSmilePointsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseSmilePoints {
	if (json == null) return json;
	return {
		'strikeCents': json['strikeCents'],
		'iv': json['iv'],
		'source': json['source'] ?? undefined,
	};
}
export function GetBuyerVaultMarketOptionAnalyticResponseSmilePointsToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseSmilePoints | null): any {
	if (value == null) return value;
	return {
		'strikeCents': value.strikeCents,
		'iv': value.iv,
		'source': value.source,
	};
}
