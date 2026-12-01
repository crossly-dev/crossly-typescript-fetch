import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketAccountResponseIdentity {
  verified: boolean;
  status?: string | null;
  retry: boolean;
}

export function GetVaultMarketAccountResponseIdentityFromJSON(json: any): GetVaultMarketAccountResponseIdentity {
  return GetVaultMarketAccountResponseIdentityFromJSONTyped(json, false);
}

export function GetVaultMarketAccountResponseIdentityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketAccountResponseIdentity {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'verified': json['verified'],
    'status': !exists(json, 'status') ? undefined : json['status'],
    'retry': json['retry'],
  };
}

export function GetVaultMarketAccountResponseIdentityToJSON(value?: GetVaultMarketAccountResponseIdentity | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'verified': value.verified,
    'status': value.status,
    'retry': value.retry,
  };
}

