import { exists, mapValues } from '../../runtime.ts';
import {
  GetEventPolicyResponseDataMatrixAllowedItem,
  GetEventPolicyResponseDataMatrixAllowedItemFromJSON,
  GetEventPolicyResponseDataMatrixAllowedItemFromJSONTyped,
  GetEventPolicyResponseDataMatrixAllowedItemToJSON,
} from './GetEventPolicyResponseDataMatrixAllowedItem.ts';
import {
  GetEventPolicyResponseDataMatrixEffective,
  GetEventPolicyResponseDataMatrixEffectiveFromJSON,
  GetEventPolicyResponseDataMatrixEffectiveFromJSONTyped,
  GetEventPolicyResponseDataMatrixEffectiveToJSON,
} from './GetEventPolicyResponseDataMatrixEffective.ts';

export interface GetEventPolicyResponseDataMatrix {
  event: GetEventPolicyResponseDataMatrixEventEnum;
  ownership: GetEventPolicyResponseDataMatrixOwnershipEnum;
  allowed: Array<GetEventPolicyResponseDataMatrixAllowedItem>;
  effective: GetEventPolicyResponseDataMatrixEffective;
}

export enum GetEventPolicyResponseDataMatrixEventEnum {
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
export enum GetEventPolicyResponseDataMatrixOwnershipEnum {
  Crossly = 'crossly',
  Imported = 'imported',
  OtherTool = 'other_tool',
  AppManaged = 'app_managed',
  Untracked = 'untracked'
}

export function GetEventPolicyResponseDataMatrixFromJSON(json: any): GetEventPolicyResponseDataMatrix {
  return GetEventPolicyResponseDataMatrixFromJSONTyped(json, false);
}

export function GetEventPolicyResponseDataMatrixFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetEventPolicyResponseDataMatrix {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'event': json['event'],
    'ownership': json['ownership'],
    'allowed': ((json['allowed'] as Array<any>).map(GetEventPolicyResponseDataMatrixAllowedItemFromJSON)),
    'effective': GetEventPolicyResponseDataMatrixEffectiveFromJSON(json['effective']),
  };
}

export function GetEventPolicyResponseDataMatrixToJSON(value?: GetEventPolicyResponseDataMatrix | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'event': value.event,
    'ownership': value.ownership,
    'allowed': ((value.allowed as Array<any>).map(GetEventPolicyResponseDataMatrixAllowedItemToJSON)),
    'effective': GetEventPolicyResponseDataMatrixEffectiveToJSON(value.effective),
  };
}

