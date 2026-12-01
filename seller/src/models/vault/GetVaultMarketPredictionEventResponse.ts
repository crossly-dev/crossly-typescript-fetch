import { exists } from '../../runtime.ts';
import { GetVaultMarketPredictionEventResponseConversions, GetVaultMarketPredictionEventResponseConversionsFromJSON, GetVaultMarketPredictionEventResponseConversionsToJSON } from './GetVaultMarketPredictionEventResponseConversions.ts';
import { GetVaultMarketPredictionEventResponseMarkets, GetVaultMarketPredictionEventResponseMarketsFromJSON, GetVaultMarketPredictionEventResponseMarketsToJSON } from './GetVaultMarketPredictionEventResponseMarkets.ts';
import { GetVaultMarketPredictionEventResponseRisk, GetVaultMarketPredictionEventResponseRiskFromJSON, GetVaultMarketPredictionEventResponseRiskToJSON } from './GetVaultMarketPredictionEventResponseRisk.ts';
export interface GetVaultMarketPredictionEventResponse {
	eventId: string;
	expiryDay: string;
	seriesCode: string;
	unit: GetVaultMarketPredictionEventResponseUnitEnum;
	venue: GetVaultMarketPredictionEventResponseVenueEnum;
	playMoney: boolean;
	bucketSet: boolean;
	markets: Array<GetVaultMarketPredictionEventResponseMarkets>;
	risk: GetVaultMarketPredictionEventResponseRisk;
	mergeableSets: number;
	conversions?: GetVaultMarketPredictionEventResponseConversions | null;
	note: string;
}
export enum GetVaultMarketPredictionEventResponseUnitEnum {
	Cents = 'cents',
	Points = 'points'
}/**
*/
export enum GetVaultMarketPredictionEventResponseVenueEnum {
	Self = 'self',
	Partner = 'partner',
	Paper = 'paper'
}
export function GetVaultMarketPredictionEventResponseFromJSON(json: any): GetVaultMarketPredictionEventResponse {
	return GetVaultMarketPredictionEventResponseFromJSONTyped(json, false);
}
export function GetVaultMarketPredictionEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionEventResponse {
	if (json == null) return json;
	return {
		'eventId': json['eventId'],
		'expiryDay': json['expiryDay'],
		'seriesCode': json['seriesCode'],
		'unit': json['unit'],
		'venue': json['venue'],
		'playMoney': json['playMoney'],
		'bucketSet': json['bucketSet'],
		'markets': ((json['markets'] as Array<any>).map(GetVaultMarketPredictionEventResponseMarketsFromJSON)),
		'risk': GetVaultMarketPredictionEventResponseRiskFromJSON(json['risk']),
		'mergeableSets': json['mergeableSets'],
		'conversions': !exists(json, 'conversions') ? undefined : GetVaultMarketPredictionEventResponseConversionsFromJSON(json['conversions']),
		'note': json['note'],
	};
}
export function GetVaultMarketPredictionEventResponseToJSON(value?: GetVaultMarketPredictionEventResponse | null): any {
	if (value == null) return value;
	return {
		'eventId': value.eventId,
		'expiryDay': value.expiryDay,
		'seriesCode': value.seriesCode,
		'unit': value.unit,
		'venue': value.venue,
		'playMoney': value.playMoney,
		'bucketSet': value.bucketSet,
		'markets': ((value.markets as Array<any>).map(GetVaultMarketPredictionEventResponseMarketsToJSON)),
		'risk': GetVaultMarketPredictionEventResponseRiskToJSON(value.risk),
		'mergeableSets': value.mergeableSets,
		'conversions': GetVaultMarketPredictionEventResponseConversionsToJSON(value.conversions),
		'note': value.note,
	};
}
