export interface GetVaultMarketIndexFeedResponseConstituents {
	bookKey: string;
	markCents?: number | null;
	markDay?: string | null;
	quality: string;
	source: string;
	tradeCount: number;
	confidenceBps?: number | null;
	asOf?: string | null;
	stale: boolean;
	pricedToday: boolean;
	inRatio: boolean;
}
export function GetVaultMarketIndexFeedResponseConstituentsFromJSON(json: any): GetVaultMarketIndexFeedResponseConstituents {
	return GetVaultMarketIndexFeedResponseConstituentsFromJSONTyped(json, false);
}
export function GetVaultMarketIndexFeedResponseConstituentsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexFeedResponseConstituents {
	if (json == null) return json;
	return {
		'bookKey': json['bookKey'],
		'markCents': json['markCents'] ?? undefined,
		'markDay': json['markDay'] ?? undefined,
		'quality': json['quality'],
		'source': json['source'],
		'tradeCount': json['tradeCount'],
		'confidenceBps': json['confidenceBps'] ?? undefined,
		'asOf': json['asOf'] ?? undefined,
		'stale': json['stale'],
		'pricedToday': json['pricedToday'],
		'inRatio': json['inRatio'],
	};
}
export function GetVaultMarketIndexFeedResponseConstituentsToJSON(value?: GetVaultMarketIndexFeedResponseConstituents | null): any {
	if (value == null) return value;
	return {
		'bookKey': value.bookKey,
		'markCents': value.markCents,
		'markDay': value.markDay,
		'quality': value.quality,
		'source': value.source,
		'tradeCount': value.tradeCount,
		'confidenceBps': value.confidenceBps,
		'asOf': value.asOf,
		'stale': value.stale,
		'pricedToday': value.pricedToday,
		'inRatio': value.inRatio,
	};
}
