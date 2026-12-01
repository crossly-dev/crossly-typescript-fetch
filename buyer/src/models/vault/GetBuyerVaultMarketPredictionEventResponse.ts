import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketPredictionEventResponseConversions,
  GetBuyerVaultMarketPredictionEventResponseConversionsFromJSON,
  GetBuyerVaultMarketPredictionEventResponseConversionsFromJSONTyped,
  GetBuyerVaultMarketPredictionEventResponseConversionsToJSON,
} from './GetBuyerVaultMarketPredictionEventResponseConversions.ts';
import {
  GetBuyerVaultMarketPredictionEventResponseMarkets,
  GetBuyerVaultMarketPredictionEventResponseMarketsFromJSON,
  GetBuyerVaultMarketPredictionEventResponseMarketsFromJSONTyped,
  GetBuyerVaultMarketPredictionEventResponseMarketsToJSON,
} from './GetBuyerVaultMarketPredictionEventResponseMarkets.ts';
import {
  GetBuyerVaultMarketPredictionEventResponseRisk,
  GetBuyerVaultMarketPredictionEventResponseRiskFromJSON,
  GetBuyerVaultMarketPredictionEventResponseRiskFromJSONTyped,
  GetBuyerVaultMarketPredictionEventResponseRiskToJSON,
} from './GetBuyerVaultMarketPredictionEventResponseRisk.ts';

export interface GetBuyerVaultMarketPredictionEventResponse {
  eventId: string;
  expiryDay: string;
  seriesCode: string;
  unit: GetBuyerVaultMarketPredictionEventResponseUnitEnum;
  venue: GetBuyerVaultMarketPredictionEventResponseVenueEnum;
  playMoney: boolean;
  bucketSet: boolean;
  markets: Array<GetBuyerVaultMarketPredictionEventResponseMarkets>;
  risk: GetBuyerVaultMarketPredictionEventResponseRisk;
  mergeableSets: number;
  conversions?: GetBuyerVaultMarketPredictionEventResponseConversions | null;
  note: string;
}

export enum GetBuyerVaultMarketPredictionEventResponseUnitEnum {
  Cents = 'cents',
  Points = 'points'
}/**
*/
export enum GetBuyerVaultMarketPredictionEventResponseVenueEnum {
  Self = 'self',
  Partner = 'partner',
  Paper = 'paper'
}

export function GetBuyerVaultMarketPredictionEventResponseFromJSON(json: any): GetBuyerVaultMarketPredictionEventResponse {
  return GetBuyerVaultMarketPredictionEventResponseFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketPredictionEventResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketPredictionEventResponse {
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
    'markets': ((json['markets'] as Array<any>).map(GetBuyerVaultMarketPredictionEventResponseMarketsFromJSON)),
    'risk': GetBuyerVaultMarketPredictionEventResponseRiskFromJSON(json['risk']),
    'mergeableSets': json['mergeableSets'],
    'conversions': !exists(json, 'conversions') ? undefined : GetBuyerVaultMarketPredictionEventResponseConversionsFromJSON(json['conversions']),
    'note': json['note'],
  };
}

export function GetBuyerVaultMarketPredictionEventResponseToJSON(value?: GetBuyerVaultMarketPredictionEventResponse | null): any {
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
    'markets': ((value.markets as Array<any>).map(GetBuyerVaultMarketPredictionEventResponseMarketsToJSON)),
    'risk': GetBuyerVaultMarketPredictionEventResponseRiskToJSON(value.risk),
    'mergeableSets': value.mergeableSets,
    'conversions': GetBuyerVaultMarketPredictionEventResponseConversionsToJSON(value.conversions),
    'note': value.note,
  };
}

