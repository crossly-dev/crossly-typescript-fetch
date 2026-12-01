import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPredictionEventResponseConversions,
  GetVaultMarketPredictionEventResponseConversionsFromJSON,
  GetVaultMarketPredictionEventResponseConversionsFromJSONTyped,
  GetVaultMarketPredictionEventResponseConversionsToJSON,
} from './GetVaultMarketPredictionEventResponseConversions.ts';
import {
  GetVaultMarketPredictionEventResponseMarkets,
  GetVaultMarketPredictionEventResponseMarketsFromJSON,
  GetVaultMarketPredictionEventResponseMarketsFromJSONTyped,
  GetVaultMarketPredictionEventResponseMarketsToJSON,
} from './GetVaultMarketPredictionEventResponseMarkets.ts';
import {
  GetVaultMarketPredictionEventResponseRisk,
  GetVaultMarketPredictionEventResponseRiskFromJSON,
  GetVaultMarketPredictionEventResponseRiskFromJSONTyped,
  GetVaultMarketPredictionEventResponseRiskToJSON,
} from './GetVaultMarketPredictionEventResponseRisk.ts';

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
  if ((json === undefined) || (json === null)) {
    return json;
  }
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
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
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

