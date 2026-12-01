import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketPartnerApplyResponsePartner,
  CreateVaultMarketPartnerApplyResponsePartnerFromJSON,
  CreateVaultMarketPartnerApplyResponsePartnerFromJSONTyped,
  CreateVaultMarketPartnerApplyResponsePartnerToJSON,
} from './CreateVaultMarketPartnerApplyResponsePartner.ts';

export interface CreateVaultMarketPartnerApplyResponse {
  partner: CreateVaultMarketPartnerApplyResponsePartner;
}

export function CreateVaultMarketPartnerApplyResponseFromJSON(json: any): CreateVaultMarketPartnerApplyResponse {
  return CreateVaultMarketPartnerApplyResponseFromJSONTyped(json, false);
}

export function CreateVaultMarketPartnerApplyResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketPartnerApplyResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'partner': CreateVaultMarketPartnerApplyResponsePartnerFromJSON(json['partner']),
  };
}

export function CreateVaultMarketPartnerApplyResponseToJSON(value?: CreateVaultMarketPartnerApplyResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'partner': CreateVaultMarketPartnerApplyResponsePartnerToJSON(value.partner),
  };
}

