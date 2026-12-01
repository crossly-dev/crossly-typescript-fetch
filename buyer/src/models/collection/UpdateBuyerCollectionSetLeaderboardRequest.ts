import { exists, mapValues } from '../../runtime.ts';
export interface UpdateBuyerCollectionSetLeaderboardRequest {
  optIn: boolean;
}

export function UpdateBuyerCollectionSetLeaderboardRequestFromJSON(json: any): UpdateBuyerCollectionSetLeaderboardRequest {
  return UpdateBuyerCollectionSetLeaderboardRequestFromJSONTyped(json, false);
}

export function UpdateBuyerCollectionSetLeaderboardRequestFromJSONTyped(json: any, ignoreDiscriminator: boolean): UpdateBuyerCollectionSetLeaderboardRequest {
  if ((json === undefined) || (json === null)) {
    return json;
  }
  return {
    
    'optIn': json['optIn'],
  };
}

export function UpdateBuyerCollectionSetLeaderboardRequestToJSON(value?: UpdateBuyerCollectionSetLeaderboardRequest | null): any {
  if (value === undefined) {
    return undefined;
  }
  if (value === null) {
    return null;
  }
  return {
    
    'optIn': value.optIn,
  };
}

