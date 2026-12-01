import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketCapacityResponsePerKeyItem,
  GetVaultMarketCapacityResponsePerKeyItemFromJSON,
  GetVaultMarketCapacityResponsePerKeyItemFromJSONTyped,
  GetVaultMarketCapacityResponsePerKeyItemToJSON,
} from './GetVaultMarketCapacityResponsePerKeyItem.ts';

export interface GetVaultMarketCapacityResponse {
  index: string;
  notionalCents: number;
  bandBps: number;
  participation: number;
  constituents: number;
  fillableNowCents: number;
  fillableNowBps: number;
  /**
   * Whole units only: what the basket buys at the marks (a key's share under one unit's price buys none).
   */
  plannedCents: number;
  daysToComplete: number;
  unpriced: Array<string>;
  perKey: Array<GetVaultMarketCapacityResponsePerKeyItem>;
  notes: Array<string>;
}

export function GetVaultMarketCapacityResponseFromJSON(json: any): GetVaultMarketCapacityResponse {
  return GetVaultMarketCapacityResponseFromJSONTyped(json, false);
}

export function GetVaultMarketCapacityResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCapacityResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'index': json['index'],
    'notionalCents': json['notionalCents'],
    'bandBps': json['bandBps'],
    'participation': json['participation'],
    'constituents': json['constituents'],
    'fillableNowCents': json['fillableNowCents'],
    'fillableNowBps': json['fillableNowBps'],
    'plannedCents': json['plannedCents'],
    'daysToComplete': json['daysToComplete'],
    'unpriced': json['unpriced'],
    'perKey': ((json['perKey'] as Array<any>).map(GetVaultMarketCapacityResponsePerKeyItemFromJSON)),
    'notes': json['notes'],
  };
}

export function GetVaultMarketCapacityResponseToJSON(value?: GetVaultMarketCapacityResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'index': value.index,
    'notionalCents': value.notionalCents,
    'bandBps': value.bandBps,
    'participation': value.participation,
    'constituents': value.constituents,
    'fillableNowCents': value.fillableNowCents,
    'fillableNowBps': value.fillableNowBps,
    'plannedCents': value.plannedCents,
    'daysToComplete': value.daysToComplete,
    'unpriced': value.unpriced,
    'perKey': ((value.perKey as Array<any>).map(GetVaultMarketCapacityResponsePerKeyItemToJSON)),
    'notes': value.notes,
  };
}

