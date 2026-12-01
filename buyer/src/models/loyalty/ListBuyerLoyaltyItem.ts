import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerSellerLoyaltyResponseDataMember,
  GetBuyerSellerLoyaltyResponseDataMemberFromJSON,
  GetBuyerSellerLoyaltyResponseDataMemberFromJSONTyped,
  GetBuyerSellerLoyaltyResponseDataMemberToJSON,
} from '../seller/GetBuyerSellerLoyaltyResponseDataMember.ts';
import {
  GetBuyerSellerLoyaltyResponseDataMemberNextTier,
  GetBuyerSellerLoyaltyResponseDataMemberNextTierFromJSON,
  GetBuyerSellerLoyaltyResponseDataMemberNextTierFromJSONTyped,
  GetBuyerSellerLoyaltyResponseDataMemberNextTierToJSON,
} from '../seller/GetBuyerSellerLoyaltyResponseDataMemberNextTier.ts';

export interface ListBuyerLoyaltyItem {
  clubId: string;
  sellerUserId: string;
  sellerName: string;
  store?: { [key: string]: any; } | null;
  name: string;
  description?: string | null;
  qualification: ListBuyerLoyaltyItemQualificationEnum;
  joinMode: string;
  tiers: Array<GetBuyerSellerLoyaltyResponseDataMemberNextTier>;
  member?: GetBuyerSellerLoyaltyResponseDataMember | null;
}

export enum ListBuyerLoyaltyItemQualificationEnum {
  Orders = 'orders',
  Points = 'points',
  Spend = 'spend'
}

export function ListBuyerLoyaltyItemFromJSON(json: any): ListBuyerLoyaltyItem {
  return ListBuyerLoyaltyItemFromJSONTyped(json, false);
}

export function ListBuyerLoyaltyItemFromJSONTyped(json: any, ignoreDiscriminator: boolean): ListBuyerLoyaltyItem {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'clubId': json['clubId'],
    'sellerUserId': json['sellerUserId'],
    'sellerName': json['sellerName'],
    'store': !exists(json, 'store') ? undefined : json['store'],
    'name': json['name'],
    'description': !exists(json, 'description') ? undefined : json['description'],
    'qualification': json['qualification'],
    'joinMode': json['joinMode'],
    'tiers': ((json['tiers'] as Array<any>).map(GetBuyerSellerLoyaltyResponseDataMemberNextTierFromJSON)),
    'member': !exists(json, 'member') ? undefined : GetBuyerSellerLoyaltyResponseDataMemberFromJSON(json['member']),
  };
}

export function ListBuyerLoyaltyItemToJSON(value?: ListBuyerLoyaltyItem | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'clubId': value.clubId,
    'sellerUserId': value.sellerUserId,
    'sellerName': value.sellerName,
    'store': value.store,
    'name': value.name,
    'description': value.description,
    'qualification': value.qualification,
    'joinMode': value.joinMode,
    'tiers': ((value.tiers as Array<any>).map(GetBuyerSellerLoyaltyResponseDataMemberNextTierToJSON)),
    'member': GetBuyerSellerLoyaltyResponseDataMemberToJSON(value.member),
  };
}

