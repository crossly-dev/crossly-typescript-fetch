import { exists, mapValues } from '../../runtime.ts';
import {
  CreateVaultMarketEntityMemberRequestLimits,
  CreateVaultMarketEntityMemberRequestLimitsFromJSON,
  CreateVaultMarketEntityMemberRequestLimitsFromJSONTyped,
  CreateVaultMarketEntityMemberRequestLimitsToJSON,
} from './CreateVaultMarketEntityMemberRequestLimits.ts';

export interface UpdateVaultMarketEntitySubaccountLimitRequest {
  limits?: CreateVaultMarketEntityMemberRequestLimits | null;
}

export function UpdateVaultMarketEntitySubaccountLimitRequestFromJSON(json: any): UpdateVaultMarketEntitySubaccountLimitRequest {
  return UpdateVaultMarketEntitySubaccountLimitRequestFromJSONTyped(json, false);
}

export function UpdateVaultMarketEntitySubaccountLimitRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateVaultMarketEntitySubaccountLimitRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'limits': !exists(json, 'limits') ? undefined : CreateVaultMarketEntityMemberRequestLimitsFromJSON(json['limits']),
  };
}

export function UpdateVaultMarketEntitySubaccountLimitRequestToJSON(value?: UpdateVaultMarketEntitySubaccountLimitRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'limits': CreateVaultMarketEntityMemberRequestLimitsToJSON(value.limits),
  };
}

