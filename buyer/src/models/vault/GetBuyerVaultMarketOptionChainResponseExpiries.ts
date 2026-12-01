import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerVaultMarketOptionChainResponseExpiries {
  day: string;
  cycle: string;
  contracts: number;
}

export function GetBuyerVaultMarketOptionChainResponseExpiriesFromJSON(json: any): GetBuyerVaultMarketOptionChainResponseExpiries {
  return GetBuyerVaultMarketOptionChainResponseExpiriesFromJSONTyped(json, false);
}

export function GetBuyerVaultMarketOptionChainResponseExpiriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerVaultMarketOptionChainResponseExpiries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'cycle': json['cycle'],
    'contracts': json['contracts'],
  };
}

export function GetBuyerVaultMarketOptionChainResponseExpiriesToJSON(value?: GetBuyerVaultMarketOptionChainResponseExpiries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'day': value.day,
    'cycle': value.cycle,
    'contracts': value.contracts,
  };
}

