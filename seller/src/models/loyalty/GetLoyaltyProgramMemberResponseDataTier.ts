import { exists, mapValues } from '../../runtime.ts';
export interface GetLoyaltyProgramMemberResponseDataTier {
  id: string;
  name: string;
  description?: string | null;
  color: string;
  badge: string;
  minSpendCents: number;
  minOrders: number;
  minPoints: number;
  perks: Array<any>;
  sort: number;
}

export function GetLoyaltyProgramMemberResponseDataTierFromJSON(json: any): GetLoyaltyProgramMemberResponseDataTier {
  return GetLoyaltyProgramMemberResponseDataTierFromJSONTyped(json, false);
}

export function GetLoyaltyProgramMemberResponseDataTierFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetLoyaltyProgramMemberResponseDataTier {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'color': json['color'],
    'badge': json['badge'],
    'minSpendCents': json['minSpendCents'],
    'minOrders': json['minOrders'],
    'minPoints': json['minPoints'],
    'perks': json['perks'],
    'sort': json['sort'],
  };
}

export function GetLoyaltyProgramMemberResponseDataTierToJSON(value?: GetLoyaltyProgramMemberResponseDataTier | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'id': value.id,
    'name': value.name,
    'description': value.description,
    'color': value.color,
    'badge': value.badge,
    'minSpendCents': value.minSpendCents,
    'minOrders': value.minOrders,
    'minPoints': value.minPoints,
    'perks': value.perks,
    'sort': value.sort,
  };
}

