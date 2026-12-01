export interface ListVaultMarketPredictionForecastsItem {
	marketId: string;
	title: string;
	probabilityBps: number;
	note?: string | null;
	updatedAt: string;
	marketStatus: string;
	outcome?: string | null;
}
export function ListVaultMarketPredictionForecastsItemFromJSON(json: any): ListVaultMarketPredictionForecastsItem {
	return ListVaultMarketPredictionForecastsItemFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionForecastsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionForecastsItem {
	if (json == null) return json;
	return {
		'marketId': json['marketId'],
		'title': json['title'],
		'probabilityBps': json['probabilityBps'],
		'note': json['note'] ?? undefined,
		'updatedAt': json['updatedAt'],
		'marketStatus': json['marketStatus'],
		'outcome': json['outcome'] ?? undefined,
	};
}
export function ListVaultMarketPredictionForecastsItemToJSON(value?: ListVaultMarketPredictionForecastsItem | null): any {
	if (value == null) return value;
	return {
		'marketId': value.marketId,
		'title': value.title,
		'probabilityBps': value.probabilityBps,
		'note': value.note,
		'updatedAt': value.updatedAt,
		'marketStatus': value.marketStatus,
		'outcome': value.outcome,
	};
}
