import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMove,
  GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMoveFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMoveFromJSONTyped,
  GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMoveToJSON,
} from './GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMove.ts';
import {
  GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterest,
  GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterestFromJSON,
  GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterestFromJSONTyped,
  GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterestToJSON,
} from './GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterest.ts';

export interface GetBuyerVaultMarketOptionAnalyticResponseExpiries {
  day: string;
  daysLeft: number;
  atmIv?: number | null;
  expectedMove?: GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMove | null;
  openInterest: GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterest;
  volume30d: GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterest;
  points: number;
}

export function GetBuyerVaultMarketOptionAnalyticResponseExpiriesFromJSON(json: any): GetBuyerVaultMarketOptionAnalyticResponseExpiries {
  return GetBuyerVaultMarketOptionAnalyticResponseExpiriesFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionAnalyticResponseExpiriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionAnalyticResponseExpiries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'daysLeft': json['daysLeft'],
    'atmIv': !exists(json, 'atmIv') ? undefined : json['atmIv'],
    'expectedMove': !exists(json, 'expectedMove') ? undefined : GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMoveFromJSON(json['expectedMove']),
    'openInterest': GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterestFromJSON(json['openInterest']),
    'volume30d': GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterestFromJSON(json['volume30d']),
    'points': json['points'],
  };
}

export function GetBuyerVaultMarketOptionAnalyticResponseExpiriesToJSON(value?: GetBuyerVaultMarketOptionAnalyticResponseExpiries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'daysLeft': value.daysLeft,
    'atmIv': value.atmIv,
    'expectedMove': GetBuyerVaultMarketOptionAnalyticResponseExpiriesExpectedMoveToJSON(value.expectedMove),
    'openInterest': GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterestToJSON(value.openInterest),
    'volume30d': GetBuyerVaultMarketOptionAnalyticResponseExpiriesOpenInterestToJSON(value.volume30d),
    'points': value.points,
  };
}

