import { exists, mapValues } from '../../runtime.ts';
import {
  GetVaultMarketPartnerMeResponseIdentity,
  GetVaultMarketPartnerMeResponseIdentityFromJSON,
  GetVaultMarketPartnerMeResponseIdentityFromJSONTyped,
  GetVaultMarketPartnerMeResponseIdentityToJSON,
} from './GetVaultMarketPartnerMeResponseIdentity.ts';
import {
  GetVaultMarketPartnerMeResponsePartnership,
  GetVaultMarketPartnerMeResponsePartnershipFromJSON,
  GetVaultMarketPartnerMeResponsePartnershipFromJSONTyped,
  GetVaultMarketPartnerMeResponsePartnershipToJSON,
} from './GetVaultMarketPartnerMeResponsePartnership.ts';

export interface GetVaultMarketPartnerMeResponse {
  partnership?: GetVaultMarketPartnerMeResponsePartnership | null;
  identity: GetVaultMarketPartnerMeResponseIdentity;
}

export function GetVaultMarketPartnerMeResponseFromJSON(json: any): GetVaultMarketPartnerMeResponse {
  return GetVaultMarketPartnerMeResponseFromJSONTyped(json, false);
}

export function GetVaultMarketPartnerMeResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetVaultMarketPartnerMeResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'partnership': !exists(json, 'partnership') ? undefined : GetVaultMarketPartnerMeResponsePartnershipFromJSON(json['partnership']),
    'identity': GetVaultMarketPartnerMeResponseIdentityFromJSON(json['identity']),
  };
}

export function GetVaultMarketPartnerMeResponseToJSON(value?: GetVaultMarketPartnerMeResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'partnership': GetVaultMarketPartnerMeResponsePartnershipToJSON(value.partnership),
    'identity': GetVaultMarketPartnerMeResponseIdentityToJSON(value.identity),
  };
}

