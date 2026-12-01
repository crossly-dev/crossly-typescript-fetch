export interface GetBuyerVaultMarketHistoryResponseToday {
	since: any | null;
	previousCents: any | null;
	changeCents: any | null;
	changeBps?: any | null;
}
export function GetBuyerVaultMarketHistoryResponseTodayFromJSON(json: any): GetBuyerVaultMarketHistoryResponseToday {
	return GetBuyerVaultMarketHistoryResponseTodayFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketHistoryResponseTodayFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketHistoryResponseToday {
	if (json == null) return json;
	return {
		'since': json['since'],
		'previousCents': json['previousCents'],
		'changeCents': json['changeCents'],
		'changeBps': json['changeBps'] ?? undefined,
	};
}
export function GetBuyerVaultMarketHistoryResponseTodayToJSON(value?: GetBuyerVaultMarketHistoryResponseToday | null): any {
	if (value == null) return value;
	return {
		'since': value.since,
		'previousCents': value.previousCents,
		'changeCents': value.changeCents,
		'changeBps': value.changeBps,
	};
}
