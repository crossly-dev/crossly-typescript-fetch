export interface GetVaultMarketIndexFeedSettlementResponseSeries {
	day: string;
	value?: number | null;
	n: number;
	complete: boolean;
	windowDays: number;
	closes: Array<{ [key: string]: any; }>;
	feedVersion: string;
}
export function GetVaultMarketIndexFeedSettlementResponseSeriesFromJSON(json: any): GetVaultMarketIndexFeedSettlementResponseSeries {
	return GetVaultMarketIndexFeedSettlementResponseSeriesFromJSONTyped(json, false);
}
export function GetVaultMarketIndexFeedSettlementResponseSeriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexFeedSettlementResponseSeries {
	if (json == null) return json;
	return {
		'day': json['day'],
		'value': json['value'] ?? undefined,
		'n': json['n'],
		'complete': json['complete'],
		'windowDays': json['windowDays'],
		'closes': json['closes'],
		'feedVersion': json['feedVersion'],
	};
}
export function GetVaultMarketIndexFeedSettlementResponseSeriesToJSON(value?: GetVaultMarketIndexFeedSettlementResponseSeries | null): any {
	if (value == null) return value;
	return {
		'day': value.day,
		'value': value.value,
		'n': value.n,
		'complete': value.complete,
		'windowDays': value.windowDays,
		'closes': value.closes,
		'feedVersion': value.feedVersion,
	};
}
