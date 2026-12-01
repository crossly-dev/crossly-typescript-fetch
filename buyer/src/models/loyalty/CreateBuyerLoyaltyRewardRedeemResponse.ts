import { exists, mapValues } from '../../runtime.ts';
import {
  CreateBuyerLoyaltyRewardRedeemResponseData,
  CreateBuyerLoyaltyRewardRedeemResponseDataFromJSON,
  CreateBuyerLoyaltyRewardRedeemResponseDataFromJSONTyped,
  CreateBuyerLoyaltyRewardRedeemResponseDataToJSON,
} from './CreateBuyerLoyaltyRewardRedeemResponseData.ts';

export interface CreateBuyerLoyaltyRewardRedeemResponse {
  data: CreateBuyerLoyaltyRewardRedeemResponseData;
}

export function CreateBuyerLoyaltyRewardRedeemResponseFromJSON(json: any): CreateBuyerLoyaltyRewardRedeemResponse {
  return CreateBuyerLoyaltyRewardRedeemResponseFromJSONTyped(json, false);
}

export function CreateBuyerLoyaltyRewardRedeemResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): CreateBuyerLoyaltyRewardRedeemResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': CreateBuyerLoyaltyRewardRedeemResponseDataFromJSON(json['data']),
  };
}

export function CreateBuyerLoyaltyRewardRedeemResponseToJSON(value?: CreateBuyerLoyaltyRewardRedeemResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': CreateBuyerLoyaltyRewardRedeemResponseDataToJSON(value.data),
  };
}

