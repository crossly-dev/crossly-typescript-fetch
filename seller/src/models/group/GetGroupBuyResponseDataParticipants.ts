import { exists, mapValues } from '../../runtime.ts';
export interface GetGroupBuyResponseDataParticipants {
  id: string;
  buyer: string;
  quantity: number;
  status: string;
  joinedAt: string;
  refundedCents: number;
  paidItemCents?: number | null;
}

export function GetGroupBuyResponseDataParticipantsFromJSON(json: any): GetGroupBuyResponseDataParticipants {
  return GetGroupBuyResponseDataParticipantsFromJSONTyped(json, false);
}

export function GetGroupBuyResponseDataParticipantsFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetGroupBuyResponseDataParticipants {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'buyer': json['buyer'],
    'quantity': json['quantity'],
    'status': json['status'],
    'joinedAt': json['joinedAt'],
    'refundedCents': json['refundedCents'],
    'paidItemCents': !exists(json, 'paidItemCents') ? undefined : json['paidItemCents'],
  };
}

export function GetGroupBuyResponseDataParticipantsToJSON(value?: GetGroupBuyResponseDataParticipants | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'buyer': value.buyer,
    'quantity': value.quantity,
    'status': value.status,
    'joinedAt': value.joinedAt,
    'refundedCents': value.refundedCents,
    'paidItemCents': value.paidItemCents,
  };
}

