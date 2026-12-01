import { exists, mapValues } from '../../runtime.ts';
export interface ListLoyaltyMembersItem {
  buyerUserId: string;
  name: string;
  spendCents: number;
  orders: number;
  tier?: string | null;
  joinedAt: string;
}

export function ListLoyaltyMembersItemFromJSON(json: any): ListLoyaltyMembersItem {
  return ListLoyaltyMembersItemFromJSONTyped(json, false);
}

export function ListLoyaltyMembersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyMembersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'buyerUserId': json['buyerUserId'],
    'name': json['name'],
    'spendCents': json['spendCents'],
    'orders': json['orders'],
    'tier': !exists(json, 'tier') ? undefined : json['tier'],
    'joinedAt': json['joinedAt'],
  };
}

export function ListLoyaltyMembersItemToJSON(value?: ListLoyaltyMembersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'buyerUserId': value.buyerUserId,
    'name': value.name,
    'spendCents': value.spendCents,
    'orders': value.orders,
    'tier': value.tier,
    'joinedAt': value.joinedAt,
  };
}

