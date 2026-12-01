import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketEntityMemberRequestLimits,
  CreateVaultMarketEntityMemberRequestLimitsFromJSON,
  CreateVaultMarketEntityMemberRequestLimitsFromJSONTyped,
  CreateVaultMarketEntityMemberRequestLimitsToJSON,
} from './CreateVaultMarketEntityMemberRequestLimits.ts';

export interface CreateVaultMarketEntitySubaccountRequest {
  name: string;
  strategyTag?: string | null;
  limits?: CreateVaultMarketEntityMemberRequestLimits | null;
}

export function CreateVaultMarketEntitySubaccountRequestFromJSON(json: any): CreateVaultMarketEntitySubaccountRequest {
  return CreateVaultMarketEntitySubaccountRequestFromJSONTyped(json, false);
}

export function CreateVaultMarketEntitySubaccountRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateVaultMarketEntitySubaccountRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'name': json['name'],
    'strategyTag': !exists(json, 'strategyTag') ? undefined : json['strategyTag'],
    'limits': !exists(json, 'limits') ? undefined : CreateVaultMarketEntityMemberRequestLimitsFromJSON(json['limits']),
  };
}

export function CreateVaultMarketEntitySubaccountRequestToJSON(value?: CreateVaultMarketEntitySubaccountRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'name': value.name,
    'strategyTag': value.strategyTag,
    'limits': CreateVaultMarketEntityMemberRequestLimitsToJSON(value.limits),
  };
}

