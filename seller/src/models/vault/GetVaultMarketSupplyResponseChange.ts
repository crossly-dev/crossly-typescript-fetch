import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketSupplyResponseChange {
  vaultUnits: number;
  authenticatedUnits: number;
  since: string;
}

export function GetVaultMarketSupplyResponseChangeFromJSON(json: any): GetVaultMarketSupplyResponseChange {
  return GetVaultMarketSupplyResponseChangeFromJSONTyped(json, false);
}

export function GetVaultMarketSupplyResponseChangeFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketSupplyResponseChange {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'vaultUnits': json['vaultUnits'],
    'authenticatedUnits': json['authenticatedUnits'],
    'since': json['since'],
  };
}

export function GetVaultMarketSupplyResponseChangeToJSON(value?: GetVaultMarketSupplyResponseChange | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'vaultUnits': value.vaultUnits,
    'authenticatedUnits': value.authenticatedUnits,
    'since': value.since,
  };
}

