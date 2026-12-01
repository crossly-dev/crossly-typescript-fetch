import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPredictionWillItHitResponseExpiries {
  expiryDay: string;
  markets: Array<{ [key: string]: any; }>;
}

export function GetVaultMarketPredictionWillItHitResponseExpiriesFromJSON(json: any): GetVaultMarketPredictionWillItHitResponseExpiries {
  return GetVaultMarketPredictionWillItHitResponseExpiriesFromJSONTyped(json, false);
}

export function GetVaultMarketPredictionWillItHitResponseExpiriesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPredictionWillItHitResponseExpiries {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'expiryDay': json['expiryDay'],
    'markets': json['markets'],
  };
}

export function GetVaultMarketPredictionWillItHitResponseExpiriesToJSON(value?: GetVaultMarketPredictionWillItHitResponseExpiries | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'expiryDay': value.expiryDay,
    'markets': value.markets,
  };
}

