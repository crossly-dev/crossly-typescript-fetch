import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerSellerLoyaltyResponseDataMemberStanding {
  spendCents: number;
  orders: number;
  points: number;
  balance?: number | null;
}

export function GetBuyerSellerLoyaltyResponseDataMemberStandingFromJSON(json: any): GetBuyerSellerLoyaltyResponseDataMemberStanding {
  return GetBuyerSellerLoyaltyResponseDataMemberStandingFromJSONTyped(json, false);
}

export function GetBuyerSellerLoyaltyResponseDataMemberStandingFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerLoyaltyResponseDataMemberStanding {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'spendCents': json['spendCents'],
    'orders': json['orders'],
    'points': json['points'],
    'balance': !exists(json, 'balance') ? undefined : json['balance'],
  };
}

export function GetBuyerSellerLoyaltyResponseDataMemberStandingToJSON(value?: GetBuyerSellerLoyaltyResponseDataMemberStanding | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'spendCents': value.spendCents,
    'orders': value.orders,
    'points': value.points,
    'balance': value.balance,
  };
}

