import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketModeResponseExplain {
  pro: string;
  simple: string;
}

export function GetVaultMarketModeResponseExplainFromJSON(json: any): GetVaultMarketModeResponseExplain {
  return GetVaultMarketModeResponseExplainFromJSONTyped(json, false);
}

export function GetVaultMarketModeResponseExplainFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketModeResponseExplain {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'pro': json['pro'],
    'simple': json['simple'],
  };
}

export function GetVaultMarketModeResponseExplainToJSON(value?: GetVaultMarketModeResponseExplain | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'pro': value.pro,
    'simple': value.simple,
  };
}

