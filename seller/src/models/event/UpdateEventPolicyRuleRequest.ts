import { exists, mapValues } from '../../runtime.ts';
export interface UpdateEventPolicyRuleRequest {
  scope: UpdateEventPolicyRuleRequestScopeEnum;
  scopeValue?: string | null;
  event: UpdateEventPolicyRuleRequestEventEnum;
  ownership: UpdateEventPolicyRuleRequestOwnershipEnum;
  action: UpdateEventPolicyRuleRequestActionEnum;
}

export enum UpdateEventPolicyRuleRequestScopeEnum {
  Global = 'global',
  Platform = 'platform',
  App = 'app'
}/**
*/
export enum UpdateEventPolicyRuleRequestEventEnum {
  Sale = 'sale',
  ListingEnded = 'listing_ended',
  Offer = 'offer',
  OrderCancelled = 'order_cancelled',
  LabelReady = 'label_ready',
  Shipped = 'shipped',
  Delivered = 'delivered',
  Refunded = 'refunded',
  ReturnOpened = 'return_opened',
  PayoutSent = 'payout_sent',
  Message = 'message'
}/**
*/
export enum UpdateEventPolicyRuleRequestOwnershipEnum {
  Crossly = 'crossly',
  Imported = 'imported',
  AppManaged = 'app_managed',
  OtherTool = 'other_tool',
  Untracked = 'untracked'
}/**
*/
export enum UpdateEventPolicyRuleRequestActionEnum {
  Ignore = 'ignore',
  Notify = 'notify',
  Review = 'review',
  Record = 'record',
  RecordAndDelist = 'record_and_delist',
  ImportAndRecord = 'import_and_record',
  MarkEnded = 'mark_ended',
  MarkEndedAndDelist = 'mark_ended_and_delist',
  Import = 'import',
  Apply = 'apply',
  ApplyAndRestock = 'apply_and_restock'
}

export function UpdateEventPolicyRuleRequestFromJSON(json: any): UpdateEventPolicyRuleRequest {
  return UpdateEventPolicyRuleRequestFromJSONTyped(json, false);
}

export function UpdateEventPolicyRuleRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateEventPolicyRuleRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'scope': json['scope'],
    'scopeValue': !exists(json, 'scopeValue') ? undefined : json['scopeValue'],
    'event': json['event'],
    'ownership': json['ownership'],
    'action': json['action'],
  };
}

export function UpdateEventPolicyRuleRequestToJSON(value?: UpdateEventPolicyRuleRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'scope': value.scope,
    'scopeValue': value.scopeValue,
    'event': value.event,
    'ownership': value.ownership,
    'action': value.action,
  };
}

