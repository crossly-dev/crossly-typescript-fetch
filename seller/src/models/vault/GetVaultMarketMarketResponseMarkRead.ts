import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketMarkResponseImpliedFrom,
  GetVaultMarketMarkResponseImpliedFromFromJSON,
  GetVaultMarketMarkResponseImpliedFromFromJSONTyped,
  GetVaultMarketMarkResponseImpliedFromToJSON,
} from './GetVaultMarketMarkResponseImpliedFrom.ts';

export interface GetVaultMarketMarketResponseMarkRead {
  cents?: number | null;
  quality: GetVaultMarketMarketResponseMarkReadQualityEnum;
  confidenceBps?: number | null;
  asOf?: Date | null;
  source: string;
  seasoned: boolean;
  usableForRisk: boolean;
  /**
   * Whether the mark may back a loan at all (C marks carry 0 LTV).
   */
  ltvAllowed: boolean;
  impliedFrom?: GetVaultMarketMarkResponseImpliedFrom | null;
}

export enum GetVaultMarketMarketResponseMarkReadQualityEnum {
  None = 'none',
  C = 'C',
  A = 'A',
  B = 'B'
}

export function GetVaultMarketMarketResponseMarkReadFromJSON(json: any): GetVaultMarketMarketResponseMarkRead {
  return GetVaultMarketMarketResponseMarkReadFromJSONTyped(json, false);
}

export function GetVaultMarketMarketResponseMarkReadFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketResponseMarkRead {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'cents': !exists(json, 'cents') ? undefined : json['cents'],
    'quality': json['quality'],
    'confidenceBps': !exists(json, 'confidenceBps') ? undefined : json['confidenceBps'],
    'asOf': !exists(json, 'asOf') ? undefined : (json['asOf'] === null ? null : new Date(json['asOf'])),
    'source': json['source'],
    'seasoned': json['seasoned'],
    'usableForRisk': json['usableForRisk'],
    'ltvAllowed': json['ltvAllowed'],
    'impliedFrom': !exists(json, 'impliedFrom') ? undefined : GetVaultMarketMarkResponseImpliedFromFromJSON(json['impliedFrom']),
  };
}

export function GetVaultMarketMarketResponseMarkReadToJSON(value?: GetVaultMarketMarketResponseMarkRead | null): any {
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
    'asOf': value.asOf === undefined ? undefined : (value.asOf === null ? null : value.asOf.toISOString()),
    'source': value.source,
    'seasoned': value.seasoned,
    'usableForRisk': value.usableForRisk,
    'ltvAllowed': value.ltvAllowed,
    'impliedFrom': GetVaultMarketMarkResponseImpliedFromToJSON(value.impliedFrom),
  };
}

