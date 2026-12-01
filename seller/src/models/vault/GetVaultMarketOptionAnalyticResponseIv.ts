import { GetVaultMarketOptionAnalyticResponseIvHistory, GetVaultMarketOptionAnalyticResponseIvHistoryFromJSON, GetVaultMarketOptionAnalyticResponseIvHistoryToJSON } from './GetVaultMarketOptionAnalyticResponseIvHistory.ts';
export interface GetVaultMarketOptionAnalyticResponseIv {
	current?: number | null;
	frontExpiry?: string | null;
	rank?: number | null;
	percentile?: number | null;
	historyDays: number;
	low?: number | null;
	high?: number | null;
	history: Array<GetVaultMarketOptionAnalyticResponseIvHistory>;
}
export function GetVaultMarketOptionAnalyticResponseIvFromJSON(json: any): GetVaultMarketOptionAnalyticResponseIv {
	return GetVaultMarketOptionAnalyticResponseIvFromJSONTyped(json, false);
}
export function GetVaultMarketOptionAnalyticResponseIvFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionAnalyticResponseIv {
	if (json == null) return json;
	return {
		'current': json['current'] ?? undefined,
		'frontExpiry': json['frontExpiry'] ?? undefined,
		'rank': json['rank'] ?? undefined,
		'percentile': json['percentile'] ?? undefined,
		'historyDays': json['historyDays'],
		'low': json['low'] ?? undefined,
		'high': json['high'] ?? undefined,
		'history': ((json['history'] as Array<any>).map(GetVaultMarketOptionAnalyticResponseIvHistoryFromJSON)),
	};
}
export function GetVaultMarketOptionAnalyticResponseIvToJSON(value?: GetVaultMarketOptionAnalyticResponseIv | null): any {
	if (value == null) return value;
	return {
		'current': value.current,
		'frontExpiry': value.frontExpiry,
		'rank': value.rank,
		'percentile': value.percentile,
		'historyDays': value.historyDays,
		'low': value.low,
		'high': value.high,
		'history': ((value.history as Array<any>).map(GetVaultMarketOptionAnalyticResponseIvHistoryToJSON)),
	};
}
