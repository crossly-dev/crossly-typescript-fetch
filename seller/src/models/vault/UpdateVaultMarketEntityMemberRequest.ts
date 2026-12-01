import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketEntityMemberRequestLimits,
  CreateVaultMarketEntityMemberRequestLimitsFromJSON,
  CreateVaultMarketEntityMemberRequestLimitsFromJSONTyped,
  CreateVaultMarketEntityMemberRequestLimitsToJSON,
} from './CreateVaultMarketEntityMemberRequestLimits.ts';

export interface UpdateVaultMarketEntityMemberRequest {
  role?: UpdateVaultMarketEntityMemberRequestRoleEnum;
  limits?: CreateVaultMarketEntityMemberRequestLimits | null;
  subaccountIds?: Array<string> | null;
}

export enum UpdateVaultMarketEntityMemberRequestRoleEnum {
  Viewer = 'viewer',
  Trader = 'trader',
  Admin = 'admin',
  Ops = 'ops',
  Risk = 'risk'
}

export function UpdateVaultMarketEntityMemberRequestFromJSON(json: any): UpdateVaultMarketEntityMemberRequest {
  return UpdateVaultMarketEntityMemberRequestFromJSONTyped(json, false);
}

export function UpdateVaultMarketEntityMemberRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketEntityMemberRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'role': !exists(json, 'role') ? undefined : json['role'],
    'limits': !exists(json, 'limits') ? undefined : CreateVaultMarketEntityMemberRequestLimitsFromJSON(json['limits']),
    'subaccountIds': !exists(json, 'subaccountIds') ? undefined : json['subaccountIds'],
  };
}

export function UpdateVaultMarketEntityMemberRequestToJSON(value?: UpdateVaultMarketEntityMemberRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'role': value.role,
    'limits': CreateVaultMarketEntityMemberRequestLimitsToJSON(value.limits),
    'subaccountIds': value.subaccountIds,
  };
}

