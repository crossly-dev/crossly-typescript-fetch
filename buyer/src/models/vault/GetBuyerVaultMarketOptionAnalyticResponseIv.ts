import { GetBuyerVaultMarketOptionAnalyticResponseIvHistory, GetBuyerVaultMarketOptionAnalyticResponseIvHistoryFromJSON, GetBuyerVaultMarketOptionAnalyticResponseIvHistoryToJSON } from './GetBuyerVaultMarketOptionAnalyticResponseIvHistory.ts';
export interface GetBuyerVaultMarketOptionAnalyticResponseIv {
	current?: number | null;
	frontExpiry?: string | null;
	rank?: number | null;
	percentile?: number | null;
	historyDays: number;
	low?: number | null;
	high?: number | null;
	history: Array<GetBuyerVaultMarketOptionAnalyticResponseIvHistory>;
}
export function GetBuyerVaultMarketOptionAnalyticResponseIvFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseIv {
	return GetBuyerVaultMarketOptionAnalyticResponseIvFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketOptionAnalyticResponseIvFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseIv {
	if (json == null) return json;
	return {
		'current': json['current'] ?? undefined,
		'frontExpiry': json['frontExpiry'] ?? undefined,
		'rank': json['rank'] ?? undefined,
		'percentile': json['percentile'] ?? undefined,
		'historyDays': json['historyDays'],
		'low': json['low'] ?? undefined,
		'high': json['high'] ?? undefined,
		'history': ((json['history'] as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseIvHistoryFromJSON)),
	};
}
export function GetBuyerVaultMarketOptionAnalyticResponseIvToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseIv | null): any {
	if (value == null) return value;
	return {
		'current': value.current,
		'frontExpiry': value.frontExpiry,
		'rank': value.rank,
		'percentile': value.percentile,
		'historyDays': value.historyDays,
		'low': value.low,
		'high': value.high,
		'history': ((value.history as Array<any>).map(GetBuyerVaultMarketOptionAnalyticResponseIvHistoryToJSON)),
	};
}
