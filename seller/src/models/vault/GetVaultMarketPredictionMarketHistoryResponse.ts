import { GetVaultMarketPredictionMarketHistoryResponseCandles, GetVaultMarketPredictionMarketHistoryResponseCandlesFromJSON, GetVaultMarketPredictionMarketHistoryResponseCandlesToJSON } from './GetVaultMarketPredictionMarketHistoryResponseCandles.ts';
import { GetVaultMarketPredictionMarketHistoryResponseNow, GetVaultMarketPredictionMarketHistoryResponseNowFromJSON, GetVaultMarketPredictionMarketHistoryResponseNowToJSON } from './GetVaultMarketPredictionMarketHistoryResponseNow.ts';
import { GetVaultMarketPredictionMarketHistoryResponsePoints, GetVaultMarketPredictionMarketHistoryResponsePointsFromJSON, GetVaultMarketPredictionMarketHistoryResponsePointsToJSON } from './GetVaultMarketPredictionMarketHistoryResponsePoints.ts';
export interface GetVaultMarketPredictionMarketHistoryResponse {
	marketId: string;
	venue: GetVaultMarketPredictionMarketHistoryResponseVenueEnum;
	playMoney: boolean;
	range: GetVaultMarketPredictionMarketHistoryResponseRangeEnum;
	bucketMinutes: number;
	points: Array<GetVaultMarketPredictionMarketHistoryResponsePoints>;
	candles: Array<GetVaultMarketPredictionMarketHistoryResponseCandles>;
	now: GetVaultMarketPredictionMarketHistoryResponseNow;
	note: string;
}
export enum GetVaultMarketPredictionMarketHistoryResponseVenueEnum {
	Self = 'self',
	Partner = 'partner',
	Paper = 'paper'
}/**
*/
export enum GetVaultMarketPredictionMarketHistoryResponseRangeEnum {
	All = 'all',
	_1d = '1d',
	_1w = '1w',
	_1m = '1m'
}
export function GetVaultMarketPredictionMarketHistoryResponseFromJSON(json: any): GetVaultMarketPredictionMarketHistoryResponse {
	return GetVaultMarketPredictionMarketHistoryResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionMarketHistoryResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionMarketHistoryResponse {
	if (json == null) return json;
	return {
		'marketId': json['marketId'],
		'venue': json['venue'],
		'playMoney': json['playMoney'],
		'range': json['range'],
		'bucketMinutes': json['bucketMinutes'],
		'points': ((json['points'] as Array<any>).map(GetVaultMarketPredictionMarketHistoryResponsePointsFromJSON)),
		'candles': ((json['candles'] as Array<any>).map(GetVaultMarketPredictionMarketHistoryResponseCandlesFromJSON)),
		'now': GetVaultMarketPredictionMarketHistoryResponseNowFromJSON(json['now']),
		'note': json['note'],
	};
}
export function GetVaultMarketPredictionMarketHistoryResponseToJSON(value?: GetVaultMarketPredictionMarketHistoryResponse | null): any {
	if (value == null) return value;
	return {
		'marketId': value.marketId,
		'venue': value.venue,
		'playMoney': value.playMoney,
		'range': value.range,
		'bucketMinutes': value.bucketMinutes,
		'points': ((value.points as Array<any>).map(GetVaultMarketPredictionMarketHistoryResponsePointsToJSON)),
		'candles': ((value.candles as Array<any>).map(GetVaultMarketPredictionMarketHistoryResponseCandlesToJSON)),
		'now': GetVaultMarketPredictionMarketHistoryResponseNowToJSON(value.now),
		'note': value.note,
	};
}
