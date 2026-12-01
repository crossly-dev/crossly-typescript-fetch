import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketCapacityResponsePerKeyItem {
  bookKey: string;
  title: string;
  weightBps: number;
  targetCents: number;
  markCents: any | null;
  units: number;
  nowUnits: number;
  restUnits: number;
  restDays?: any | null;
  advUnits: number;
}

export function GetVaultMarketCapacityResponsePerKeyItemFromJSON(json: any): GetVaultMarketCapacityResponsePerKeyItem {
  return GetVaultMarketCapacityResponsePerKeyItemFromJSONTyped(json, false);
}

export function GetVaultMarketCapacityResponsePerKeyItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketCapacityResponsePerKeyItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'title': json['title'],
    'weightBps': json['weightBps'],
    'targetCents': json['targetCents'],
    'markCents': json['markCents'],
    'units': json['units'],
    'nowUnits': json['nowUnits'],
    'restUnits': json['restUnits'],
    'restDays': !exists(json, 'restDays') ? undefined : json['restDays'],
    'advUnits': json['advUnits'],
  };
}

export function GetVaultMarketCapacityResponsePerKeyItemToJSON(value?: GetVaultMarketCapacityResponsePerKeyItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'title': value.title,
    'weightBps': value.weightBps,
    'targetCents': value.targetCents,
    'markCents': value.markCents,
    'units': value.units,
    'nowUnits': value.nowUnits,
    'restUnits': value.restUnits,
    'restDays': value.restDays,
    'advUnits': value.advUnits,
  };
}

