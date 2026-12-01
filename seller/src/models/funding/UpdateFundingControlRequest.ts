import { exists, mapValues } from '../../runtime.ts';
import {
  UpdateFundingControlRequestAllowedUsesItem,
  UpdateFundingControlRequestAllowedUsesItemFromJSON,
  UpdateFundingControlRequestAllowedUsesItemFromJSONTyped,
  UpdateFundingControlRequestAllowedUsesItemToJSON,
} from './UpdateFundingControlRequestAllowedUsesItem.ts';

export interface UpdateFundingControlRequest {
  allowedUses?: Array<UpdateFundingControlRequestAllowedUsesItem> | null;
  allowedCounterpartyIds?: Array<string>;
  blockedCounterpartyIds?: Array<string>;
  approvalThresholdCents?: number | null;
  twoPersonRule?: boolean;
}

export function UpdateFundingControlRequestFromJSON(json: any): UpdateFundingControlRequest {
  return UpdateFundingControlRequestFromJSONTyped(json, false);
}

export function UpdateFundingControlRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateFundingControlRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'allowedUses': !exists(json, 'allowedUses') ? undefined : (json['allowedUses'] === null ? null : (json['allowedUses'] as Array<any>).map(UpdateFundingControlRequestAllowedUsesItemFromJSON)),
    'allowedCounterpartyIds': !exists(json, 'allowedCounterpartyIds') ? undefined : json['allowedCounterpartyIds'],
    'blockedCounterpartyIds': !exists(json, 'blockedCounterpartyIds') ? undefined : json['blockedCounterpartyIds'],
    'approvalThresholdCents': !exists(json, 'approvalThresholdCents') ? undefined : json['approvalThresholdCents'],
    'twoPersonRule': !exists(json, 'twoPersonRule') ? undefined : json['twoPersonRule'],
  };
}

export function UpdateFundingControlRequestToJSON(value?: UpdateFundingControlRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'allowedUses': value.allowedUses === undefined ? undefined : (value.allowedUses === null ? null : (value.allowedUses as Array<any>).map(UpdateFundingControlRequestAllowedUsesItemToJSON)),
    'allowedCounterpartyIds': value.allowedCounterpartyIds,
    'blockedCounterpartyIds': value.blockedCounterpartyIds,
    'approvalThresholdCents': value.approvalThresholdCents,
    'twoPersonRule': value.twoPersonRule,
  };
}

