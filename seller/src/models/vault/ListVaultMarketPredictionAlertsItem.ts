export interface ListVaultMarketPredictionAlertsItem {
	id: string;
	marketId: string;
	title: string;
	levelPercent: number;
	direction: string;
	firedAt?: string | null;
}
export function ListVaultMarketPredictionAlertsItemFromJSON(json: any): ListVaultMarketPredictionAlertsItem {
	return ListVaultMarketPredictionAlertsItemFromJSONTyped(json, false);
}
export function ListVaultMarketPredictionAlertsItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListVaultMarketPredictionAlertsItem {
	if (json == null) return json;
	return {
		'id': json['id'],
		'marketId': json['marketId'],
		'title': json['title'],
		'levelPercent': json['levelPercent'],
		'direction': json['direction'],
		'firedAt': json['firedAt'] ?? undefined,
	};
}
export function ListVaultMarketPredictionAlertsItemToJSON(value?: ListVaultMarketPredictionAlertsItem | null): any {
	if (value == null) return value;
	return {
		'id': value.id,
		'marketId': value.marketId,
		'title': value.title,
		'levelPercent': value.levelPercent,
		'direction': value.direction,
		'firedAt': value.firedAt,
	};
}
