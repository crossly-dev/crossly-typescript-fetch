import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketNavResponseHoldingsBid {
  bestCents: number;
  depthUnits: number;
  proceedsCents: number;
  unitsFilled: number;
}

export function GetVaultMarketNavResponseHoldingsBidFromJSON(json: any): GetVaultMarketNavResponseHoldingsBid {
  return GetVaultMarketNavResponseHoldingsBidFromJSONTyped(json, false);
}

export function GetVaultMarketNavResponseHoldingsBidFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketNavResponseHoldingsBid {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'bestCents': json['bestCents'],
    'depthUnits': json['depthUnits'],
    'proceedsCents': json['proceedsCents'],
    'unitsFilled': json['unitsFilled'],
  };
}

export function GetVaultMarketNavResponseHoldingsBidToJSON(value?: GetVaultMarketNavResponseHoldingsBid | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'bestCents': value.bestCents,
    'depthUnits': value.depthUnits,
    'proceedsCents': value.proceedsCents,
    'unitsFilled': value.unitsFilled,
  };
}

