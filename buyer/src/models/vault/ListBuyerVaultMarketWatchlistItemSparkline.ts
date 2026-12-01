export interface ListBuyerVaultMarketWatchlistItemSparkline {
	day: string;
	cents: number;
}
export function ListBuyerVaultMarketWatchlistItemSparklineFromJSON(json: any): ListBuyerVaultMarketWatchlistItemSparkline {
	return ListBuyerVaultMarketWatchlistItemSparklineFromJSONTyped(json, false);
}
export function ListBuyerVaultMarketWatchlistItemSparklineFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerVaultMarketWatchlistItemSparkline {
	if (json == null) return json;
	return {
		'day': json['day'],
		'cents': json['cents'],
	};
}
export function ListBuyerVaultMarketWatchlistItemSparklineToJSON(value?: ListBuyerVaultMarketWatchlistItemSparkline | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'cents': value.cents,
	};
}
