import { exists, mapValues } from '../../runtime.ts';
import {
  GetBuyerLoyaltyRewardResponseData,
  GetBuyerLoyaltyRewardResponseDataFromJSON,
  GetBuyerLoyaltyRewardResponseDataFromJSONTyped,
  GetBuyerLoyaltyRewardResponseDataToJSON,
} from './GetBuyerLoyaltyRewardResponseData.ts';

export interface GetBuyerLoyaltyRewardResponse {
  data: GetBuyerLoyaltyRewardResponseData;
}

export function GetBuyerLoyaltyRewardResponseFromJSON(json: any): GetBuyerLoyaltyRewardResponse {
  return GetBuyerLoyaltyRewardResponseFromJSONTyped(json, false);
}

export function GetBuyerLoyaltyRewardResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): GetBuyerLoyaltyRewardResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': GetBuyerLoyaltyRewardResponseDataFromJSON(json['data']),
  };
}

export function GetBuyerLoyaltyRewardResponseToJSON(value?: GetBuyerLoyaltyRewardResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': GetBuyerLoyaltyRewardResponseDataToJSON(value.data),
  };
}

