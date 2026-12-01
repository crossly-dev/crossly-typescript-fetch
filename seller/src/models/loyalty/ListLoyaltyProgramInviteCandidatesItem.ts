import { exists, mapValues } from '../../runtime.ts';
export interface ListLoyaltyProgramInviteCandidatesItem {
  buyerUserId: string;
  name: string;
  orders: number;
  spendCents: number;
  lastPurchaseAt?: string | null;
}

export function ListLoyaltyProgramInviteCandidatesItemFromJSON(json: any): ListLoyaltyProgramInviteCandidatesItem {
  return ListLoyaltyProgramInviteCandidatesItemFromJSONTyped(json, false);
}

export function ListLoyaltyProgramInviteCandidatesItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyProgramInviteCandidatesItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buyerUserId': json['buyerUserId'],
    'name': json['name'],
    'orders': json['orders'],
    'spendCents': json['spendCents'],
    'lastPurchaseAt': !exists(json, 'lastPurchaseAt') ? undefined : json['lastPurchaseAt'],
  };
}

export function ListLoyaltyProgramInviteCandidatesItemToJSON(value?: ListLoyaltyProgramInviteCandidatesItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buyerUserId': value.buyerUserId,
    'name': value.name,
    'orders': value.orders,
    'spendCents': value.spendCents,
    'lastPurchaseAt': value.lastPurchaseAt,
  };
}

