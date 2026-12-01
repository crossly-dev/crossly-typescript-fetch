import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketItemLocationResponseEligibility {
  eligible: boolean;
  reason: any | null;
  code?: string;
}

export function GetVaultMarketItemLocationResponseEligibilityFromJSON(json: any): GetVaultMarketItemLocationResponseEligibility {
  return GetVaultMarketItemLocationResponseEligibilityFromJSONTyped(json, false);
}

export function GetVaultMarketItemLocationResponseEligibilityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketItemLocationResponseEligibility {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'eligible': json['eligible'],
    'reason': json['reason'],
    'code': !exists(json, 'code') ? undefined : json['code'],
  };
}

export function GetVaultMarketItemLocationResponseEligibilityToJSON(value?: GetVaultMarketItemLocationResponseEligibility | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'eligible': value.eligible,
    'reason': value.reason,
    'code': value.code,
  };
}

