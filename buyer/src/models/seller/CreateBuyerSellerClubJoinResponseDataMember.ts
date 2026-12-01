import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerSellerClubJoinResponseDataMemberNext,
  CreateBuyerSellerClubJoinResponseDataMemberNextFromJSON,
  CreateBuyerSellerClubJoinResponseDataMemberNextFromJSONTyped,
  CreateBuyerSellerClubJoinResponseDataMemberNextToJSON,
} from './CreateBuyerSellerClubJoinResponseDataMemberNext.ts';

export interface CreateBuyerSellerClubJoinResponseDataMember {
  spendCents: number;
  tier?: string | null;
  discountBps: number;
  next?: CreateBuyerSellerClubJoinResponseDataMemberNext | null;
  joinedAt: string;
}

export function CreateBuyerSellerClubJoinResponseDataMemberFromJSON(json: any): CreateBuyerSellerClubJoinResponseDataMember {
  return CreateBuyerSellerClubJoinResponseDataMemberFromJSONTyped(json, false);
}

export function CreateBuyerSellerClubJoinResponseDataMemberFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerSellerClubJoinResponseDataMember {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'spendCents': json['spendCents'],
    'tier': !exists(json, 'tier') ? undefined : json['tier'],
    'discountBps': json['discountBps'],
    'next': !exists(json, 'next') ? undefined : CreateBuyerSellerClubJoinResponseDataMemberNextFromJSON(json['next']),
    'joinedAt': json['joinedAt'],
  };
}

export function CreateBuyerSellerClubJoinResponseDataMemberToJSON(value?: CreateBuyerSellerClubJoinResponseDataMember | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'spendCents': value.spendCents,
    'tier': value.tier,
    'discountBps': value.discountBps,
    'next': CreateBuyerSellerClubJoinResponseDataMemberNextToJSON(value.next),
    'joinedAt': value.joinedAt,
  };
}

