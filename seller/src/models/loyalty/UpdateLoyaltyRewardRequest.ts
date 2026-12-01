import { exists, mapValues } from '../../runtime.ts';
export interface UpdateLoyaltyRewardRequest {
  rewards: Array<any>;
}

export function UpdateLoyaltyRewardRequestFromJSON(json: any): UpdateLoyaltyRewardRequest {
  return UpdateLoyaltyRewardRequestFromJSONTyped(json, false);
}

export function UpdateLoyaltyRewardRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateLoyaltyRewardRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'rewards': json['rewards'],
  };
}

export function UpdateLoyaltyRewardRequestToJSON(value?: UpdateLoyaltyRewardRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'rewards': value.rewards,
  };
}

