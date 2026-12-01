import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerSellerLoyaltyResponseDataMemberNextTier {
  id: string;
  name: string;
  description?: string | null;
  color: string;
  badge: string;
  threshold: number;
  perks: Array<{ [key: string]: any; }>;
}

export function GetBuyerSellerLoyaltyResponseDataMemberNextTierFromJSON(json: any): GetBuyerSellerLoyaltyResponseDataMemberNextTier {
  return GetBuyerSellerLoyaltyResponseDataMemberNextTierFromJSONTyped(json, false);
}

export function GetBuyerSellerLoyaltyResponseDataMemberNextTierFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerLoyaltyResponseDataMemberNextTier {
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

export function GetBuyerSellerLoyaltyResponseDataMemberNextTierToJSON(value?: GetBuyerSellerLoyaltyResponseDataMemberNextTier | null): any {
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

