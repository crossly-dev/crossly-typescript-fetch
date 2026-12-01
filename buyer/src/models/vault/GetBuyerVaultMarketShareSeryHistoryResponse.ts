import { GetBuyerVaultMarketShareSeryHistoryResponseAppraisals, GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsFromJSON, GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsToJSON } from './GetBuyerVaultMarketShareSeryHistoryResponseAppraisals.ts';
import { GetBuyerVaultMarketShareSeryHistoryResponseCandles, GetBuyerVaultMarketShareSeryHistoryResponseCandlesFromJSON, GetBuyerVaultMarketShareSeryHistoryResponseCandlesToJSON } from './GetBuyerVaultMarketShareSeryHistoryResponseCandles.ts';
export interface GetBuyerVaultMarketShareSeryHistoryResponse {
	seriesId: string;
	code: string;
	interval: GetBuyerVaultMarketShareSeryHistoryResponseIntervalEnum;
	offeringPriceCents: number;
	offeringAt?: string | null;
	tradingSince?: string | null;
	lastPriceCents: number;
	changeSinceOfferingBps?: number | null;
	trades: number;
	sharesTraded: number;
	high?: number | null;
	low?: number | null;
	candles: Array<GetBuyerVaultMarketShareSeryHistoryResponseCandles>;
	appraisals: Array<GetBuyerVaultMarketShareSeryHistoryResponseAppraisals>;
	note: string;
}
export enum GetBuyerVaultMarketShareSeryHistoryResponseIntervalEnum {
	_1d = '1d',
	_1w = '1w',
	_1h = '1h'
}
export function GetBuyerVaultMarketShareSeryHistoryResponseFromJSON(json: any): GetBuyerVaultMarketShareSeryHistoryResponse {
	return GetBuyerVaultMarketShareSeryHistoryResponseFromJSONTyped(json, false);
}
export function GetBuyerVaultMarketShareSeryHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketShareSeryHistoryResponse {
	if (json == null) return json;
	return {
		'seriesId': json['seriesId'],
		'code': json['code'],
		'interval': json['interval'],
		'offeringPriceCents': json['offeringPriceCents'],
		'offeringAt': json['offeringAt'] ?? undefined,
		'tradingSince': json['tradingSince'] ?? undefined,
		'lastPriceCents': json['lastPriceCents'],
		'changeSinceOfferingBps': json['changeSinceOfferingBps'] ?? undefined,
		'trades': json['trades'],
		'sharesTraded': json['sharesTraded'],
		'high': json['high'] ?? undefined,
		'low': json['low'] ?? undefined,
		'candles': ((json['candles'] as Array<any>).map(GetBuyerVaultMarketShareSeryHistoryResponseCandlesFromJSON)),
		'appraisals': ((json['appraisals'] as Array<any>).map(GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsFromJSON)),
		'note': json['note'],
	};
}
export function GetBuyerVaultMarketShareSeryHistoryResponseToJSON(value?: GetBuyerVaultMarketShareSeryHistoryResponse | null): any {
	if (value == null) return value;
	return {
		'seriesId': value.seriesId,
		'code': value.code,
		'interval': value.interval,
		'offeringPriceCents': value.offeringPriceCents,
		'offeringAt': value.offeringAt,
		'tradingSince': value.tradingSince,
		'lastPriceCents': value.lastPriceCents,
		'changeSinceOfferingBps': value.changeSinceOfferingBps,
		'trades': value.trades,
		'sharesTraded': value.sharesTraded,
		'high': value.high,
		'low': value.low,
		'candles': ((value.candles as Array<any>).map(GetBuyerVaultMarketShareSeryHistoryResponseCandlesToJSON)),
		'appraisals': ((value.appraisals as Array<any>).map(GetBuyerVaultMarketShareSeryHistoryResponseAppraisalsToJSON)),
		'note': value.note,
	};
}
