import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketNavResponseHoldingsLiquidation {
  advUnits: number;
  proceedsCents: number;
  unitsSold: number;
  unitsUnsold: number;
  paceCapUnits: number;
}

export function GetVaultMarketNavResponseHoldingsLiquidationFromJSON(json: any): GetVaultMarketNavResponseHoldingsLiquidation {
  return GetVaultMarketNavResponseHoldingsLiquidationFromJSONTyped(json, false);
}

export function GetVaultMarketNavResponseHoldingsLiquidationFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketNavResponseHoldingsLiquidation {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'advUnits': json['advUnits'],
    'proceedsCents': json['proceedsCents'],
    'unitsSold': json['unitsSold'],
    'unitsUnsold': json['unitsUnsold'],
    'paceCapUnits': json['paceCapUnits'],
  };
}

export function GetVaultMarketNavResponseHoldingsLiquidationToJSON(value?: GetVaultMarketNavResponseHoldingsLiquidation | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'advUnits': value.advUnits,
    'proceedsCents': value.proceedsCents,
    'unitsSold': value.unitsSold,
    'unitsUnsold': value.unitsUnsold,
    'paceCapUnits': value.paceCapUnits,
  };
}

