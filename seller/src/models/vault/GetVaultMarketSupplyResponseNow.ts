import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketSupplyResponseNow {
  vaultUnits: number;
  authenticatedUnits: number;
}

export function GetVaultMarketSupplyResponseNowFromJSON(json: any): GetVaultMarketSupplyResponseNow {
  return GetVaultMarketSupplyResponseNowFromJSONTyped(json, false);
}

export function GetVaultMarketSupplyResponseNowFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyResponseNow {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultUnits': json['vaultUnits'],
    'authenticatedUnits': json['authenticatedUnits'],
  };
}

export function GetVaultMarketSupplyResponseNowToJSON(value?: GetVaultMarketSupplyResponseNow | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultUnits': value.vaultUnits,
    'authenticatedUnits': value.authenticatedUnits,
  };
}

