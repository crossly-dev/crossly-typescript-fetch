import { exists, mapValues } from '../../runtime.ts';
export interface GetVaultMarketPartnerMeResponseIdentity {
  verified: boolean;
  status?: string | null;
}

export function GetVaultMarketPartnerMeResponseIdentityFromJSON(json: any): GetVaultMarketPartnerMeResponseIdentity {
  return GetVaultMarketPartnerMeResponseIdentityFromJSONTyped(json, false);
}

export function GetVaultMarketPartnerMeResponseIdentityFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPartnerMeResponseIdentity {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'verified': json['verified'],
    'status': !exists(json, 'status') ? undefined : json['status'],
  };
}

export function GetVaultMarketPartnerMeResponseIdentityToJSON(value?: GetVaultMarketPartnerMeResponseIdentity | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'verified': value.verified,
    'status': value.status,
  };
}

