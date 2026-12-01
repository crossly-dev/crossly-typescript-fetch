import { exists, mapValues } from '../../runtime.ts';
export interface ListLoyaltyProgramMembersItem {
  id: string;
  buyerUserId: string;
  name: string;
  tierId?: string | null;
  tierName?: string | null;
  spendCents: number;
  orders: number;
  points: number;
  graceUntil?: string | null;
  overridden: boolean;
  joinedAt: string;
}

export function ListLoyaltyProgramMembersItemFromJSON(json: any): ListLoyaltyProgramMembersItem {
  return ListLoyaltyProgramMembersItemFromJSONTyped(json, false);
}

export function ListLoyaltyProgramMembersItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListLoyaltyProgramMembersItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'buyerUserId': json['buyerUserId'],
    'name': json['name'],
    'tierId': !exists(json, 'tierId') ? undefined : json['tierId'],
    'tierName': !exists(json, 'tierName') ? undefined : json['tierName'],
    'spendCents': json['spendCents'],
    'orders': json['orders'],
    'points': json['points'],
    'graceUntil': !exists(json, 'graceUntil') ? undefined : json['graceUntil'],
    'overridden': json['overridden'],
    'joinedAt': json['joinedAt'],
  };
}

export function ListLoyaltyProgramMembersItemToJSON(value?: ListLoyaltyProgramMembersItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'buyerUserId': value.buyerUserId,
    'name': value.name,
    'tierId': value.tierId,
    'tierName': value.tierName,
    'spendCents': value.spendCents,
    'orders': value.orders,
    'points': value.points,
    'graceUntil': value.graceUntil,
    'overridden': value.overridden,
    'joinedAt': value.joinedAt,
  };
}

