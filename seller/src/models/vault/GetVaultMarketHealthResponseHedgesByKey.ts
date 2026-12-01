import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketHealthResponseHedgesByKey {
  bookKey: string;
  flooredUnits: number;
  floorCents?: number | null;
  cappedUnits: number;
  capCents?: number | null;
}

export function GetVaultMarketHealthResponseHedgesByKeyFromJSON(json: any): GetVaultMarketHealthResponseHedgesByKey {
  return GetVaultMarketHealthResponseHedgesByKeyFromJSONTyped(json, false);
}

export function GetVaultMarketHealthResponseHedgesByKeyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketHealthResponseHedgesByKey {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bookKey': json['bookKey'],
    'flooredUnits': json['flooredUnits'],
    'floorCents': !exists(json, 'floorCents') ? undefined : json['floorCents'],
    'cappedUnits': json['cappedUnits'],
    'capCents': !exists(json, 'capCents') ? undefined : json['capCents'],
  };
}

export function GetVaultMarketHealthResponseHedgesByKeyToJSON(value?: GetVaultMarketHealthResponseHedgesByKey | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bookKey': value.bookKey,
    'flooredUnits': value.flooredUnits,
    'floorCents': value.floorCents,
    'cappedUnits': value.cappedUnits,
    'capCents': value.capCents,
  };
}

