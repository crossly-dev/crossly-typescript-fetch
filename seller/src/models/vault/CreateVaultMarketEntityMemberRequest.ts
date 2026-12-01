import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketEntityMemberRequestLimits,
  CreateVaultMarketEntityMemberRequestLimitsFromJSON,
  CreateVaultMarketEntityMemberRequestLimitsFromJSONTyped,
  CreateVaultMarketEntityMemberRequestLimitsToJSON,
} from './CreateVaultMarketEntityMemberRequestLimits.ts';

export interface CreateVaultMarketEntityMemberRequest {
  email: string;
  role: CreateVaultMarketEntityMemberRequestRoleEnum;
  limits?: CreateVaultMarketEntityMemberRequestLimits | null;
  subaccountIds?: Array<string> | null;
}

export enum CreateVaultMarketEntityMemberRequestRoleEnum {
  Viewer = 'viewer',
  Trader = 'trader',
  Admin = 'admin',
  Ops = 'ops',
  Risk = 'risk'
}

export function CreateVaultMarketEntityMemberRequestFromJSON(json: any): CreateVaultMarketEntityMemberRequest {
  return CreateVaultMarketEntityMemberRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketEntityMemberRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntityMemberRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'email': json['email'],
    'role': json['role'],
    'limits': !exists(json, 'limits') ? undefined : CreateVaultMarketEntityMemberRequestLimitsFromJSON(json['limits']),
    'subaccountIds': !exists(json, 'subaccountIds') ? undefined : json['subaccountIds'],
  };
}

export function CreateVaultMarketEntityMemberRequestToJSON(value?: CreateVaultMarketEntityMemberRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'email': value.email,
    'role': value.role,
    'limits': CreateVaultMarketEntityMemberRequestLimitsToJSON(value.limits),
    'subaccountIds': value.subaccountIds,
  };
}

