import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerLoyaltyRewardResponseDataItems,
  GetBuyerLoyaltyRewardResponseDataItemsFromJSON,
  GetBuyerLoyaltyRewardResponseDataItemsFromJSONTyped,
  GetBuyerLoyaltyRewardResponseDataItemsToJSON,
} from './GetBuyerLoyaltyRewardResponseDataItems.ts';
import {
  GetBuyerLoyaltyRewardResponseDataRedeemed,
  GetBuyerLoyaltyRewardResponseDataRedeemedFromJSON,
  GetBuyerLoyaltyRewardResponseDataRedeemedFromJSONTyped,
  GetBuyerLoyaltyRewardResponseDataRedeemedToJSON,
} from './GetBuyerLoyaltyRewardResponseDataRedeemed.ts';

export interface GetBuyerLoyaltyRewardResponseData {
  clubId: string;
  clubName: string;
  member: boolean;
  balance: number;
  items: Array<GetBuyerLoyaltyRewardResponseDataItems>;
  redeemed: Array<GetBuyerLoyaltyRewardResponseDataRedeemed>;
}

export function GetBuyerLoyaltyRewardResponseDataFromJSON(json: any): GetBuyerLoyaltyRewardResponseData {
  return GetBuyerLoyaltyRewardResponseDataFromJSONTyped(json, false);
}

export function GetBuyerLoyaltyRewardResponseDataFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerLoyaltyRewardResponseData {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'clubId': json['clubId'],
    'clubName': json['clubName'],
    'member': json['member'],
    'balance': json['balance'],
    'items': ((json['items'] as Array<any>).map(GetBuyerLoyaltyRewardResponseDataItemsFromJSON)),
    'redeemed': ((json['redeemed'] as Array<any>).map(GetBuyerLoyaltyRewardResponseDataRedeemedFromJSON)),
  };
}

export function GetBuyerLoyaltyRewardResponseDataToJSON(value?: GetBuyerLoyaltyRewardResponseData | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'clubId': value.clubId,
    'clubName': value.clubName,
    'member': value.member,
    'balance': value.balance,
    'items': ((value.items as Array<any>).map(GetBuyerLoyaltyRewardResponseDataItemsToJSON)),
    'redeemed': ((value.redeemed as Array<any>).map(GetBuyerLoyaltyRewardResponseDataRedeemedToJSON)),
  };
}

