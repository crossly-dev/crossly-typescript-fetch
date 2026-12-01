import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketMarketResponseOpenInterest {
  shorts: number;
  longs: number;
}

export function GetVaultMarketMarketResponseOpenInterestFromJSON(json: any): GetVaultMarketMarketResponseOpenInterest {
  return GetVaultMarketMarketResponseOpenInterestFromJSONTyped(json, false);
}

export function GetVaultMarketMarketResponseOpenInterestFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketMarketResponseOpenInterest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'shorts': json['shorts'],
    'longs': json['longs'],
  };
}

export function GetVaultMarketMarketResponseOpenInterestToJSON(value?: GetVaultMarketMarketResponseOpenInterest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'shorts': value.shorts,
    'longs': value.longs,
  };
}

