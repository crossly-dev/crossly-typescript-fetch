import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketWorthResponseMarkImpliedFrom,
  GetVaultMarketWorthResponseMarkImpliedFromFromJSON,
  GetVaultMarketWorthResponseMarkImpliedFromFromJSONTyped,
  GetVaultMarketWorthResponseMarkImpliedFromToJSON,
} from './GetVaultMarketWorthResponseMarkImpliedFrom.ts';

export interface GetVaultMarketWorthResponseMark {
  cents?: number | null;
  quality: GetVaultMarketWorthResponseMarkQualityEnum;
  confidenceBps?: number | null;
  /**
   * ± band in cents around the mark (cents x confidence), or null.
   */
  bandCents?: number | null;
  asOf?: string | null;
  seasoned: boolean;
  usableForRisk: boolean;
  impliedFrom?: GetVaultMarketWorthResponseMarkImpliedFrom | null;
}

export enum GetVaultMarketWorthResponseMarkQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketWorthResponseMarkFromJSON(json: any): GetVaultMarketWorthResponseMark {
  return GetVaultMarketWorthResponseMarkFromJSONTyped(json, false);
}

export function GetVaultMarketWorthResponseMarkFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorthResponseMark {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': !exists(json, 'cents') ? undefined : json['cents'],
    'quality': json['quality'],
    'confidenceBps': !exists(json, 'confidenceBps') ? undefined : json['confidenceBps'],
    'bandCents': !exists(json, 'bandCents') ? undefined : json['bandCents'],
    'asOf': !exists(json, 'asOf') ? undefined : json['asOf'],
    'seasoned': json['seasoned'],
    'usableForRisk': json['usableForRisk'],
    'impliedFrom': !exists(json, 'impliedFrom') ? undefined : GetVaultMarketWorthResponseMarkImpliedFromFromJSON(json['impliedFrom']),
  };
}

export function GetVaultMarketWorthResponseMarkToJSON(value?: GetVaultMarketWorthResponseMark | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'cents': value.cents,
    'quality': value.quality,
    'confidenceBps': value.confidenceBps,
    'bandCents': value.bandCents,
    'asOf': value.asOf,
    'seasoned': value.seasoned,
    'usableForRisk': value.usableForRisk,
    'impliedFrom': GetVaultMarketWorthResponseMarkImpliedFromToJSON(value.impliedFrom),
  };
}

