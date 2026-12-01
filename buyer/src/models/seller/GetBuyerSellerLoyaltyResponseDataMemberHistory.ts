import { exists, mapValues } from '../../runtime.ts';
export interface GetBuyerSellerLoyaltyResponseDataMemberHistory {
  kind: string;
  data: { [key: string]: any; };
  at: string;
}

export function GetBuyerSellerLoyaltyResponseDataMemberHistoryFromJSON(json: any): GetBuyerSellerLoyaltyResponseDataMemberHistory {
  return GetBuyerSellerLoyaltyResponseDataMemberHistoryFromJSONTyped(json, false);
}

export function GetBuyerSellerLoyaltyResponseDataMemberHistoryFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerSellerLoyaltyResponseDataMemberHistory {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'kind': json['kind'],
    'data': json['data'],
    'at': json['at'],
  };
}

export function GetBuyerSellerLoyaltyResponseDataMemberHistoryToJSON(value?: GetBuyerSellerLoyaltyResponseDataMemberHistory | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'kind': value.kind,
    'data': value.data,
    'at': value.at,
  };
}

