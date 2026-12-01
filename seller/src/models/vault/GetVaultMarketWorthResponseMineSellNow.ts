import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketWorthResponseMineSellNow {
  proceedsCents: number;
  units: number;
  lowestCents?: number | null;
}

export function GetVaultMarketWorthResponseMineSellNowFromJSON(json: any): GetVaultMarketWorthResponseMineSellNow {
  return GetVaultMarketWorthResponseMineSellNowFromJSONTyped(json, false);
}

export function GetVaultMarketWorthResponseMineSellNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketWorthResponseMineSellNow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'proceedsCents': json['proceedsCents'],
    'units': json['units'],
    'lowestCents': !exists(json, 'lowestCents') ? undefined : json['lowestCents'],
  };
}

export function GetVaultMarketWorthResponseMineSellNowToJSON(value?: GetVaultMarketWorthResponseMineSellNow | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'proceedsCents': value.proceedsCents,
    'units': value.units,
    'lowestCents': value.lowestCents,
  };
}

