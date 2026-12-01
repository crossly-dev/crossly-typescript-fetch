import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexMethodologyResponseWeightings {
  equal: string;
  vaultCap: string;
  turnover: string;
  mark: string;
}

export function GetVaultMarketIndexMethodologyResponseWeightingsFromJSON(json: any): GetVaultMarketIndexMethodologyResponseWeightings {
  return GetVaultMarketIndexMethodologyResponseWeightingsFromJSONTyped(json, false);
}

export function GetVaultMarketIndexMethodologyResponseWeightingsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexMethodologyResponseWeightings {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'equal': json['equal'],
    'vaultCap': json['vault_cap'],
    'turnover': json['turnover'],
    'mark': json['mark'],
  };
}

export function GetVaultMarketIndexMethodologyResponseWeightingsToJSON(value?: GetVaultMarketIndexMethodologyResponseWeightings | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'equal': value.equal,
    'vault_cap': value.vaultCap,
    'turnover': value.turnover,
    'mark': value.mark,
  };
}

