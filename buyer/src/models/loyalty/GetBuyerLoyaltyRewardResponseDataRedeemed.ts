import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerLoyaltyRewardResponseDataRedeemed {
  grantId: string;
}

export function GetBuyerLoyaltyRewardResponseDataRedeemedFromJSON(json: any): GetBuyerLoyaltyRewardResponseDataRedeemed {
  return GetBuyerLoyaltyRewardResponseDataRedeemedFromJSONTyped(json, false);
}

export function GetBuyerLoyaltyRewardResponseDataRedeemedFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerLoyaltyRewardResponseDataRedeemed {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'grantId': json['grantId'],
  };
}

export function GetBuyerLoyaltyRewardResponseDataRedeemedToJSON(value?: GetBuyerLoyaltyRewardResponseDataRedeemed | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'grantId': value.grantId,
  };
}

