import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketOptionChainResponseExpiries {
  day: string;
  cycle: string;
  contracts: number;
}

export function GetVaultMarketOptionChainResponseExpiriesFromJSON(json: any): GetVaultMarketOptionChainResponseExpiries {
  return GetVaultMarketOptionChainResponseExpiriesFromJSONTyped(json, false);
}

export function GetVaultMarketOptionChainResponseExpiriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketOptionChainResponseExpiries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'day': json['day'],
    'cycle': json['cycle'],
    'contracts': json['contracts'],
  };
}

export function GetVaultMarketOptionChainResponseExpiriesToJSON(value?: GetVaultMarketOptionChainResponseExpiries | null): any {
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

