import { exists, mapValues } from '../../runtime.ts';
import {
  ListLoyaltyRewardsItem,
  ListLoyaltyRewardsItemFromJSON,
  ListLoyaltyRewardsItemFromJSONTyped,
  ListLoyaltyRewardsItemToJSON,
} from './ListLoyaltyRewardsItem.ts';

export interface UpdateLoyaltyRewardByRewardIdResponse {
  data: ListLoyaltyRewardsItem;
}

export function UpdateLoyaltyRewardByRewardIdResponseFromJSON(json: any): UpdateLoyaltyRewardByRewardIdResponse {
  return UpdateLoyaltyRewardByRewardIdResponseFromJSONTyped(json, false);
}

export function UpdateLoyaltyRewardByRewardIdResponseFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLoyaltyRewardByRewardIdResponse {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'data': ListLoyaltyRewardsItemFromJSON(json['data']),
  };
}

export function UpdateLoyaltyRewardByRewardIdResponseToJSON(value?: UpdateLoyaltyRewardByRewardIdResponse | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'data': ListLoyaltyRewardsItemToJSON(value.data),
  };
}

