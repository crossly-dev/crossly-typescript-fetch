import { exists, mapValues } from '../../runtime.ts';
import {
  GetFundingControlResponseDataPolicyAllowedUsesItem,
  GetFundingControlResponseDataPolicyAllowedUsesItemFromJSON,
  GetFundingControlResponseDataPolicyAllowedUsesItemFromJSONTyped,
  GetFundingControlResponseDataPolicyAllowedUsesItemToJSON,
} from './GetFundingControlResponseDataPolicyAllowedUsesItem.ts';

export interface GetFundingControlResponseDataPolicy {
  allowedUses?: Array<GetFundingControlResponseDataPolicyAllowedUsesItem> | null;
  allowedCounterpartyIds: Array<string>;
  blockedCounterpartyIds: Array<string>;
  approvalThresholdCents?: number | null;
  twoPersonRule: boolean;
  updatedAt?: string | null;
}

export function GetFundingControlResponseDataPolicyFromJSON(json: any): GetFundingControlResponseDataPolicy {
  return GetFundingControlResponseDataPolicyFromJSONTyped(json, false);
}

export function GetFundingControlResponseDataPolicyFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetFundingControlResponseDataPolicy {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'allowedUses': !exists(json, 'allowedUses') ? undefined : (json['allowedUses'] === null ? null : (json['allowedUses'] as Array<any>).map(GetFundingControlResponseDataPolicyAllowedUsesItemFromJSON)),
    'allowedCounterpartyIds': json['allowedCounterpartyIds'],
    'blockedCounterpartyIds': json['blockedCounterpartyIds'],
    'approvalThresholdCents': !exists(json, 'approvalThresholdCents') ? undefined : json['approvalThresholdCents'],
    'twoPersonRule': json['twoPersonRule'],
    'updatedAt': !exists(json, 'updatedAt') ? undefined : json['updatedAt'],
  };
}

export function GetFundingControlResponseDataPolicyToJSON(value?: GetFundingControlResponseDataPolicy | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'allowedUses': value.allowedUses === undefined ? undefined : (value.allowedUses === null ? null : (value.allowedUses as Array<any>).map(GetFundingControlResponseDataPolicyAllowedUsesItemToJSON)),
    'allowedCounterpartyIds': value.allowedCounterpartyIds,
    'blockedCounterpartyIds': value.blockedCounterpartyIds,
    'approvalThresholdCents': value.approvalThresholdCents,
    'twoPersonRule': value.twoPersonRule,
    'updatedAt': value.updatedAt,
  };
}

