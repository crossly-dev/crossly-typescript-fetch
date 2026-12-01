import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerSellerLoyaltyResponseDataMemberTier {
  id: string;
  name: string;
  description?: string | null;
  color: string;
  badge: string;
  threshold: number;
  perks: Array<{ [key: string]: any; }>;
}

export function GetBuyerSellerLoyaltyResponseDataMemberTierFromJSON(json: any): GetBuyerSellerLoyaltyResponseDataMemberTier {
  return GetBuyerSellerLoyaltyResponseDataMemberTierFromJSONTyped(json, false);
}

export function GetBuyerSellerLoyaltyResponseDataMemberTierFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerLoyaltyResponseDataMemberTier {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'id': json['id'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'color': json['color'],
    'badge': json['badge'],
    'threshold': json['threshold'],
    'perks': json['perks'],
  };
}

export function GetBuyerSellerLoyaltyResponseDataMemberTierToJSON(value?: GetBuyerSellerLoyaltyResponseDataMemberTier | null): any {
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
    'threshold': value.threshold,
    'perks': value.perks,
  };
}

