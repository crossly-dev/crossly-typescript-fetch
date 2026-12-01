import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerSellerLoyaltyResponseDataMemberNextTier,
  GetBuyerSellerLoyaltyResponseDataMemberNextTierFromJSON,
  GetBuyerSellerLoyaltyResponseDataMemberNextTierFromJSONTyped,
  GetBuyerSellerLoyaltyResponseDataMemberNextTierToJSON,
} from './GetBuyerSellerLoyaltyResponseDataMemberNextTier.ts';

export interface GetBuyerSellerLoyaltyResponseDataMemberNext {
  tier: GetBuyerSellerLoyaltyResponseDataMemberNextTier;
  toNext: number;
  progressPct: number;
  how: string;
}

export function GetBuyerSellerLoyaltyResponseDataMemberNextFromJSON(json: any): GetBuyerSellerLoyaltyResponseDataMemberNext {
  return GetBuyerSellerLoyaltyResponseDataMemberNextFromJSONTyped(json, false);
}

export function GetBuyerSellerLoyaltyResponseDataMemberNextFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerLoyaltyResponseDataMemberNext {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'tier': GetBuyerSellerLoyaltyResponseDataMemberNextTierFromJSON(json['tier']),
    'toNext': json['toNext'],
    'progressPct': json['progressPct'],
    'how': json['how'],
  };
}

export function GetBuyerSellerLoyaltyResponseDataMemberNextToJSON(value?: GetBuyerSellerLoyaltyResponseDataMemberNext | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'tier': GetBuyerSellerLoyaltyResponseDataMemberNextTierToJSON(value.tier),
    'toNext': value.toNext,
    'progressPct': value.progressPct,
    'how': value.how,
  };
}

