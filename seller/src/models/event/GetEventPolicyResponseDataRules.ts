import { exists, mapValues } from '../../runtime.ts';
export interface GetEventPolicyResponseDataRules {
  id: string;
  scope: GetEventPolicyResponseDataRulesScopeEnum;
  /**
   * Platform id (scope `platform`) or OAuth app id (scope `app`); null for `global`.
   */
  scopeValue?: string | null;
  event: GetEventPolicyResponseDataRulesEventEnum;
  ownership: GetEventPolicyResponseDataRulesOwnershipEnum;
  action: GetEventPolicyResponseDataRulesActionEnum;
  updatedAt: string;
}

export enum GetEventPolicyResponseDataRulesScopeEnum {
  App = 'app',
  Platform = 'platform',
  Global = 'global'
}/**
*/
export enum GetEventPolicyResponseDataRulesEventEnum {
  Sale = 'sale',
  Message = 'message',
  Refunded = 'refunded',
  Offer = 'offer',
  OrderCancelled = 'order_cancelled',
  ReturnOpened = 'return_opened',
  LabelReady = 'label_ready',
  Shipped = 'shipped',
  Delivered = 'delivered',
  PayoutSent = 'payout_sent',
  ListingEnded = 'listing_ended'
}/**
*/
export enum GetEventPolicyResponseDataRulesOwnershipEnum {
  Crossly = 'crossly',
  Imported = 'imported',
  OtherTool = 'other_tool',
  AppManaged = 'app_managed',
  Untracked = 'untracked'
}/**
*/
export enum GetEventPolicyResponseDataRulesActionEnum {
  Record = 'record',
  Ignore = 'ignore',
  Notify = 'notify',
  Review = 'review',
  MarkEnded = 'mark_ended',
  Import = 'import',
  RecordAndDelist = 'record_and_delist',
  ImportAndRecord = 'import_and_record',
  MarkEndedAndDelist = 'mark_ended_and_delist',
  Apply = 'apply',
  ApplyAndRestock = 'apply_and_restock'
}

export function GetEventPolicyResponseDataRulesFromJSON(json: any): GetEventPolicyResponseDataRules {
  return GetEventPolicyResponseDataRulesFromJSONTyped(json, false);
}

export function GetEventPolicyResponseDataRulesFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEventPolicyResponseDataRules {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'scope': json['scope'],
    'scopeValue': !exists(json, 'scopeValue') ? undefined : json['scopeValue'],
    'event': json['event'],
    'ownership': json['ownership'],
    'action': json['action'],
    'updatedAt': json['updatedAt'],
  };
}

export function GetEventPolicyResponseDataRulesToJSON(value?: GetEventPolicyResponseDataRules | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'scope': value.scope,
    'scopeValue': value.scopeValue,
    'event': value.event,
    'ownership': value.ownership,
    'action': value.action,
    'updatedAt': value.updatedAt,
  };
}

