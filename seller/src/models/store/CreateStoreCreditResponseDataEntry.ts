import { exists, mapValues } from '../../runtime.ts';
export interface CreateStoreCreditResponseDataEntry {
  id: string;
  deltaCents: number;
  reason: CreateStoreCreditResponseDataEntryReasonEnum;
  refType?: string | null;
  refId?: string | null;
  remainingCents: number;
  expiresAt?: string | null;
  note?: string | null;
  createdBy?: string | null;
  createdAt: string;
}

export enum CreateStoreCreditResponseDataEntryReasonEnum {
  GiftCard = 'gift_card',
  Return = 'return',
  Expiry = 'expiry',
  LoyaltyReward = 'loyalty_reward',
  Goodwill = 'goodwill',
  OrderSpend = 'order_spend',
  OrderRefund = 'order_refund',
  Adjust = 'adjust'
}

export function CreateStoreCreditResponseDataEntryFromJSON(json: any): CreateStoreCreditResponseDataEntry {
  return CreateStoreCreditResponseDataEntryFromJSONTyped(json, false);
}

export function CreateStoreCreditResponseDataEntryFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateStoreCreditResponseDataEntry {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'deltaCents': json['deltaCents'],
    'reason': json['reason'],
    'refType': !exists(json, 'refType') ? undefined : json['refType'],
    'refId': !exists(json, 'refId') ? undefined : json['refId'],
    'remainingCents': json['remainingCents'],
    'expiresAt': !exists(json, 'expiresAt') ? undefined : json['expiresAt'],
    'note': !exists(json, 'note') ? undefined : json['note'],
    'createdBy': !exists(json, 'createdBy') ? undefined : json['createdBy'],
    'createdAt': json['createdAt'],
  };
}

export function CreateStoreCreditResponseDataEntryToJSON(value?: CreateStoreCreditResponseDataEntry | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'deltaCents': value.deltaCents,
    'reason': value.reason,
    'refType': value.refType,
    'refId': value.refId,
    'remainingCents': value.remainingCents,
    'expiresAt': value.expiresAt,
    'note': value.note,
    'createdBy': value.createdBy,
    'createdAt': value.createdAt,
  };
}

