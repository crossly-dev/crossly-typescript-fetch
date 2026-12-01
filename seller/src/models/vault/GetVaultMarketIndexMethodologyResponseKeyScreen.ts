import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketIndexMethodologyResponseKeyScreen {
  minTrades90d: number;
  minBuyers90d: number;
  minSellers90d: number;
}

export function GetVaultMarketIndexMethodologyResponseKeyScreenFromJSON(json: any): GetVaultMarketIndexMethodologyResponseKeyScreen {
  return GetVaultMarketIndexMethodologyResponseKeyScreenFromJSONTyped(json, false);
}

export function GetVaultMarketIndexMethodologyResponseKeyScreenFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketIndexMethodologyResponseKeyScreen {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'minTrades90d': json['minTrades90d'],
    'minBuyers90d': json['minBuyers90d'],
    'minSellers90d': json['minSellers90d'],
  };
}

export function GetVaultMarketIndexMethodologyResponseKeyScreenToJSON(value?: GetVaultMarketIndexMethodologyResponseKeyScreen | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'minTrades90d': value.minTrades90d,
    'minBuyers90d': value.minBuyers90d,
    'minSellers90d': value.minSellers90d,
  };
}

