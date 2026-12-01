import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerSellerLoyaltyResponseDataMemberHistory,
  GetBuyerSellerLoyaltyResponseDataMemberHistoryFromJSON,
  GetBuyerSellerLoyaltyResponseDataMemberHistoryFromJSONTyped,
  GetBuyerSellerLoyaltyResponseDataMemberHistoryToJSON,
} from './GetBuyerSellerLoyaltyResponseDataMemberHistory.ts';
import {
  GetBuyerSellerLoyaltyResponseDataMemberNext,
  GetBuyerSellerLoyaltyResponseDataMemberNextFromJSON,
  GetBuyerSellerLoyaltyResponseDataMemberNextFromJSONTyped,
  GetBuyerSellerLoyaltyResponseDataMemberNextToJSON,
} from './GetBuyerSellerLoyaltyResponseDataMemberNext.ts';
import {
  GetBuyerSellerLoyaltyResponseDataMemberPerks,
  GetBuyerSellerLoyaltyResponseDataMemberPerksFromJSON,
  GetBuyerSellerLoyaltyResponseDataMemberPerksFromJSONTyped,
  GetBuyerSellerLoyaltyResponseDataMemberPerksToJSON,
} from './GetBuyerSellerLoyaltyResponseDataMemberPerks.ts';
import {
  GetBuyerSellerLoyaltyResponseDataMemberStanding,
  GetBuyerSellerLoyaltyResponseDataMemberStandingFromJSON,
  GetBuyerSellerLoyaltyResponseDataMemberStandingFromJSONTyped,
  GetBuyerSellerLoyaltyResponseDataMemberStandingToJSON,
} from './GetBuyerSellerLoyaltyResponseDataMemberStanding.ts';
import {
  GetBuyerSellerLoyaltyResponseDataMemberTier,
  GetBuyerSellerLoyaltyResponseDataMemberTierFromJSON,
  GetBuyerSellerLoyaltyResponseDataMemberTierFromJSONTyped,
  GetBuyerSellerLoyaltyResponseDataMemberTierToJSON,
} from './GetBuyerSellerLoyaltyResponseDataMemberTier.ts';

export interface GetBuyerSellerLoyaltyResponseDataMember {
  standing: GetBuyerSellerLoyaltyResponseDataMemberStanding;
  value: number;
  tier?: GetBuyerSellerLoyaltyResponseDataMemberTier | null;
  next?: GetBuyerSellerLoyaltyResponseDataMemberNext | null;
  graceUntil?: string | null;
  joinedAt: string;
  perks: Array<GetBuyerSellerLoyaltyResponseDataMemberPerks>;
  history: Array<GetBuyerSellerLoyaltyResponseDataMemberHistory>;
  id?: string | null;
}

export function GetBuyerSellerLoyaltyResponseDataMemberFromJSON(json: any): GetBuyerSellerLoyaltyResponseDataMember {
  return GetBuyerSellerLoyaltyResponseDataMemberFromJSONTyped(json, false);
}

export function GetBuyerSellerLoyaltyResponseDataMemberFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerLoyaltyResponseDataMember {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'standing': GetBuyerSellerLoyaltyResponseDataMemberStandingFromJSON(json['standing']),
    'value': json['value'],
    'tier': !exists(json, 'tier') ? undefined : GetBuyerSellerLoyaltyResponseDataMemberTierFromJSON(json['tier']),
    'next': !exists(json, 'next') ? undefined : GetBuyerSellerLoyaltyResponseDataMemberNextFromJSON(json['next']),
    'graceUntil': !exists(json, 'graceUntil') ? undefined : json['graceUntil'],
    'joinedAt': json['joinedAt'],
    'perks': ((json['perks'] as Array<any>).map(GetBuyerSellerLoyaltyResponseDataMemberPerksFromJSON)),
    'history': ((json['history'] as Array<any>).map(GetBuyerSellerLoyaltyResponseDataMemberHistoryFromJSON)),
    'id': !exists(json, 'id') ? undefined : json['id'],
  };
}

export function GetBuyerSellerLoyaltyResponseDataMemberToJSON(value?: GetBuyerSellerLoyaltyResponseDataMember | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'standing': GetBuyerSellerLoyaltyResponseDataMemberStandingToJSON(value.standing),
    'value': value.value,
    'tier': GetBuyerSellerLoyaltyResponseDataMemberTierToJSON(value.tier),
    'next': GetBuyerSellerLoyaltyResponseDataMemberNextToJSON(value.next),
    'graceUntil': value.graceUntil,
    'joinedAt': value.joinedAt,
    'perks': ((value.perks as Array<any>).map(GetBuyerSellerLoyaltyResponseDataMemberPerksToJSON)),
    'history': ((value.history as Array<any>).map(GetBuyerSellerLoyaltyResponseDataMemberHistoryToJSON)),
    'id': value.id,
  };
}

